const fs = require("fs");
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Stripe = require("stripe");
const dotenv = require("dotenv");

const {
  createUser,
  getUserById,
  getUserByEmail,
  getUserAuthRowByEmail,
  getUserByStripeCustomerId,
  setUserStripeCustomerId,
  markUserTrialConsumed,
  upsertSubscription,
  getSubscriptionForUser,
  getSubscriptionByProviderSubscriptionId,
  markSubscriptionStatusByProviderId,
  getLearnerProfile,
  upsertLearnerProfile,
  hasWebhookEvent,
  storeWebhookEvent
} = require("./db");
const { publicPlans, findPlan, stripePriceIdForPlan, planIdForStripePrice } = require("./plans");
const { entitlementFor, isActiveSubscription } = require("./entitlements");

dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

const app = express();
const PORT = Number(process.env.PORT || 8787);
const APP_URL = String(process.env.APP_URL || `http://localhost:${PORT}`);
const JWT_SECRET = String(process.env.JWT_SECRET || "replace-this-with-a-secure-random-secret");
const JWT_COOKIE = "numera_session";
const JWT_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 30;
const isProduction = process.env.NODE_ENV === "production";
const TERMS_VERSION = String(process.env.TERMS_VERSION || "2026-02-16");
const PRIVACY_VERSION = String(process.env.PRIVACY_VERSION || "2026-02-16");
const FREE_TRIAL_DAYS = Math.max(0, Math.min(30, Math.round(Number(process.env.FREE_TRIAL_DAYS || 7))));
const ENFORCE_TRIAL_PAYWALL = String(process.env.ENFORCE_TRIAL_PAYWALL || "false").toLowerCase() === "true";

const stripeSecretKey = String(process.env.STRIPE_SECRET_KEY || "");
const stripeWebhookSecret = String(process.env.STRIPE_WEBHOOK_SECRET || "");
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

function nowIso() {
  return new Date().toISOString();
}

function toIsoFromUnix(value) {
  const numeric = Number(value || 0);
  if (!Number.isFinite(numeric) || numeric <= 0) return "";
  return new Date(numeric * 1000).toISOString();
}

function sanitizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ""));
}

function sanitizeLearnerName(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 80);
}

function parseGrade(value, fallback = 0) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return fallback;
  return Math.max(0, Math.min(12, Math.round(numeric)));
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isoToMs(value) {
  if (!value) return 0;
  const parsed = Date.parse(String(value));
  return Number.isFinite(parsed) ? parsed : 0;
}

function profileLastActiveAt(profile, fallback = "") {
  if (profile && typeof profile.lastActiveAt === "string" && profile.lastActiveAt.trim()) {
    return profile.lastActiveAt.trim();
  }
  return String(fallback || "").trim();
}

function authCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction,
    maxAge: JWT_MAX_AGE_MS
  };
}

function signSessionToken(user) {
  return jwt.sign(
    {
      sub: Number(user.id),
      email: String(user.email || ""),
      role: String(user.role || "guardian")
    },
    JWT_SECRET,
    { expiresIn: "30d" }
  );
}

function clearSessionCookie(res) {
  res.clearCookie(JWT_COOKIE, authCookieOptions());
}

function setSessionCookie(res, user) {
  const token = signSessionToken(user);
  res.cookie(JWT_COOKIE, token, authCookieOptions());
}

function readSessionUser(req) {
  const token = req.cookies ? req.cookies[JWT_COOKIE] : "";
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (!payload || !payload.sub) return null;
    return getUserById(payload.sub);
  } catch (_) {
    return null;
  }
}

function userResponse(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    displayName: user.display_name || "",
    trialConsumed: Boolean(user.trial_consumed),
    acceptedTermsAt: user.accepted_terms_at || "",
    acceptedPrivacyAt: user.accepted_privacy_at || "",
    acceptedGuardianAttestation: Boolean(user.accepted_guardian_attestation)
  };
}

function subscriptionResponse(subscription) {
  if (!subscription) return null;
  return {
    planId: subscription.planId,
    status: subscription.status,
    currentPeriodEnd: subscription.currentPeriodEnd || "",
    cancelAtPeriodEnd: Boolean(subscription.cancelAtPeriodEnd),
    provider: subscription.provider
  };
}

function sessionResponsePayload(user) {
  if (!user) {
    return {
      authenticated: false,
      user: null,
      subscription: null,
      entitlement: "demo",
      features: entitlementFor(null),
      billingPolicy: {
        trialDays: FREE_TRIAL_DAYS,
        cardRequiredForTrial: true,
        requireActiveSubscription: ENFORCE_TRIAL_PAYWALL
      },
      policyVersions: {
        terms: TERMS_VERSION,
        privacy: PRIVACY_VERSION
      },
      plans: publicPlans(),
      serverTime: nowIso()
    };
  }
  const subscription = getSubscriptionForUser(user.id);
  const features = entitlementFor(subscription);
  return {
    authenticated: true,
    user: userResponse(user),
    subscription: subscriptionResponse(subscription),
    entitlement: features.tier,
    features,
    billingPolicy: {
      trialDays: FREE_TRIAL_DAYS,
      cardRequiredForTrial: true,
      requireActiveSubscription: ENFORCE_TRIAL_PAYWALL
    },
    policyVersions: {
      terms: TERMS_VERSION,
      privacy: PRIVACY_VERSION
    },
    plans: publicPlans(),
    serverTime: nowIso()
  };
}

function requireAuth(req, res, next) {
  const user = readSessionUser(req);
  if (!user) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  req.user = user;
  next();
}

function requirePaidAccess(req, res, next) {
  if (!ENFORCE_TRIAL_PAYWALL) {
    next();
    return;
  }
  const subscription = getSubscriptionForUser(req.user.id);
  if (!subscription || !isActiveSubscription(subscription)) {
    res.status(403).json({ error: "Start your free trial or activate a subscription to access learning data." });
    return;
  }
  req.subscription = subscription;
  next();
}

function safeAbsoluteUrl(value, fallbackPath = "/") {
  const fallback = new URL(fallbackPath, APP_URL).toString();
  if (!value) return fallback;
  try {
    const url = new URL(String(value), APP_URL);
    if (!/^https?:$/i.test(url.protocol)) return fallback;
    return url.toString();
  } catch (_) {
    return fallback;
  }
}

async function syncSubscriptionFromStripeObject(subscriptionObj) {
  if (!subscriptionObj) return;

  const customerId =
    typeof subscriptionObj.customer === "string"
      ? subscriptionObj.customer
      : subscriptionObj.customer && subscriptionObj.customer.id
        ? subscriptionObj.customer.id
        : "";
  const providerSubscriptionId = String(subscriptionObj.id || "");
  const status = String(subscriptionObj.status || "incomplete");
  const currentPeriodEnd = toIsoFromUnix(subscriptionObj.current_period_end);
  const cancelAtPeriodEnd = Boolean(subscriptionObj.cancel_at_period_end);

  let planId = "";
  if (subscriptionObj.items && Array.isArray(subscriptionObj.items.data) && subscriptionObj.items.data.length) {
    const priceId = subscriptionObj.items.data[0] && subscriptionObj.items.data[0].price
      ? subscriptionObj.items.data[0].price.id
      : "";
    planId = planIdForStripePrice(priceId);
  }
  if (!planId && subscriptionObj.metadata && subscriptionObj.metadata.planId) {
    planId = String(subscriptionObj.metadata.planId);
  }
  if (!planId) {
    const existingByProviderId = getSubscriptionByProviderSubscriptionId(providerSubscriptionId);
    if (existingByProviderId) planId = existingByProviderId.planId;
  }
  if (!planId) {
    planId = "starter_monthly";
  }

  let user = customerId ? getUserByStripeCustomerId(customerId) : null;
  if (!user && subscriptionObj.metadata && subscriptionObj.metadata.userId) {
    user = getUserById(Number(subscriptionObj.metadata.userId));
    if (user && customerId) {
      setUserStripeCustomerId(user.id, customerId);
    }
  }
  if (!user) return;

  upsertSubscription({
    userId: user.id,
    provider: "stripe",
    planId,
    status,
    providerCustomerId: customerId,
    providerSubscriptionId,
    currentPeriodEnd,
    cancelAtPeriodEnd
  });

  if (status === "trialing" && !user.trial_consumed) {
    markUserTrialConsumed(user.id);
  }
}

async function handleStripeWebhookEvent(event) {
  if (!event || !event.type) return;

  if (event.id && hasWebhookEvent("stripe", event.id)) {
    return;
  }
  if (event.id) {
    storeWebhookEvent("stripe", event.id, event.type, event);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const userId = Number(session && session.metadata && session.metadata.userId);
    const customerId = session && session.customer ? String(session.customer) : "";
    if (Number.isFinite(userId) && userId > 0 && customerId) {
      setUserStripeCustomerId(userId, customerId);
    }
    if (stripe && session && session.subscription) {
      const subscription = await stripe.subscriptions.retrieve(String(session.subscription));
      await syncSubscriptionFromStripeObject(subscription);
    }
    return;
  }

  if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated") {
    await syncSubscriptionFromStripeObject(event.data.object);
    return;
  }

  if (event.type === "customer.subscription.deleted") {
    const subscriptionObj = event.data.object;
    const providerSubscriptionId = String(subscriptionObj.id || "");
    markSubscriptionStatusByProviderId(
      providerSubscriptionId,
      "canceled",
      toIsoFromUnix(subscriptionObj.current_period_end),
      Boolean(subscriptionObj.cancel_at_period_end)
    );
    return;
  }

  if (event.type === "invoice.payment_failed") {
    const invoice = event.data.object;
    if (invoice && invoice.subscription) {
      markSubscriptionStatusByProviderId(String(invoice.subscription), "past_due", "", false);
    }
    return;
  }

  if (event.type === "invoice.paid") {
    const invoice = event.data.object;
    if (invoice && invoice.subscription) {
      const existing = getSubscriptionByProviderSubscriptionId(String(invoice.subscription));
      if (existing) {
        markSubscriptionStatusByProviderId(
          String(invoice.subscription),
          "active",
          existing.currentPeriodEnd || "",
          existing.cancelAtPeriodEnd
        );
      }
    }
  }
}

app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  if (!stripe) {
    res.status(503).json({ error: "Stripe is not configured." });
    return;
  }

  let event;
  try {
    if (stripeWebhookSecret) {
      const signature = req.headers["stripe-signature"];
      event = stripe.webhooks.constructEvent(req.body, signature, stripeWebhookSecret);
    } else {
      event = JSON.parse(req.body.toString("utf8"));
    }
  } catch (error) {
    res.status(400).json({ error: `Webhook error: ${error.message}` });
    return;
  }

  try {
    await handleStripeWebhookEvent(event);
    res.json({ received: true });
  } catch (error) {
    res.status(500).json({ error: "Webhook handler failed." });
  }
});

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    billingConfigured: Boolean(stripe),
    time: nowIso()
  });
});

app.get("/api/billing/plans", (_req, res) => {
  res.json({ plans: publicPlans() });
});

app.post("/api/auth/register", (req, res) => {
  const email = sanitizeEmail(req.body && req.body.email);
  const password = String((req.body && req.body.password) || "");
  const role = String((req.body && req.body.role) || "guardian");
  const displayName = String((req.body && req.body.displayName) || "");
  const acceptedTerms = Boolean(req.body && req.body.acceptedTerms);
  const acceptedPrivacy = Boolean(req.body && req.body.acceptedPrivacy);
  const acceptedGuardianAttestation = Boolean(req.body && req.body.acceptedGuardianAttestation);

  if (!isValidEmail(email)) {
    res.status(400).json({ error: "Enter a valid email address." });
    return;
  }
  if (password.length < 8) {
    res.status(400).json({ error: "Password must have at least 8 characters." });
    return;
  }
  if (getUserByEmail(email)) {
    res.status(409).json({ error: "An account with this email already exists." });
    return;
  }
  if (!acceptedTerms || !acceptedPrivacy) {
    res.status(400).json({ error: "Please accept the Terms and Privacy Policy to create an account." });
    return;
  }
  if (!acceptedGuardianAttestation) {
    res.status(400).json({ error: "Please confirm you are a parent/guardian or authorized adult." });
    return;
  }

  const passwordHash = bcrypt.hashSync(password, 12);
  const acceptedAt = nowIso();
  const user = createUser({
    email,
    passwordHash,
    role,
    displayName,
    acceptedTermsVersion: TERMS_VERSION,
    acceptedTermsAt: acceptedAt,
    acceptedPrivacyVersion: PRIVACY_VERSION,
    acceptedPrivacyAt: acceptedAt,
    acceptedGuardianAttestation
  });
  setSessionCookie(res, user);
  res.status(201).json(sessionResponsePayload(user));
});

app.post("/api/auth/login", (req, res) => {
  const email = sanitizeEmail(req.body && req.body.email);
  const password = String((req.body && req.body.password) || "");

  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required." });
    return;
  }

  const row = getUserAuthRowByEmail(email);
  if (!row || !bcrypt.compareSync(password, row.password_hash)) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const user = getUserById(row.id);
  setSessionCookie(res, user);
  res.json(sessionResponsePayload(user));
});

app.post("/api/auth/logout", (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.get("/api/auth/session", (req, res) => {
  const user = readSessionUser(req);
  res.json(sessionResponsePayload(user));
});

app.get("/api/billing/subscription", requireAuth, (req, res) => {
  const subscription = getSubscriptionForUser(req.user.id);
  const features = entitlementFor(subscription);
  res.json({
    subscription: subscriptionResponse(subscription),
    entitlement: features.tier,
    features
  });
});

app.get("/api/learners/profile", requireAuth, requirePaidAccess, (req, res) => {
  const learnerName = sanitizeLearnerName(
    (req.query && (req.query.learnerName || req.query.studentName)) || ""
  );
  const grade = parseGrade(req.query && req.query.grade, 0);
  if (!learnerName) {
    res.status(400).json({ error: "Learner name is required." });
    return;
  }

  const profileRecord = getLearnerProfile(req.user.id, learnerName, grade);
  if (!profileRecord) {
    res.json({
      learnerName,
      grade,
      profile: null,
      updatedAt: "",
      lastActiveAt: ""
    });
    return;
  }

  res.json({
    learnerName: profileRecord.learnerName,
    grade: profileRecord.grade,
    profile: profileRecord.profile,
    updatedAt: profileRecord.updatedAt,
    lastActiveAt: profileLastActiveAt(profileRecord.profile, profileRecord.lastActiveAt)
  });
});

app.put("/api/learners/profile", requireAuth, requirePaidAccess, (req, res) => {
  const learnerName = sanitizeLearnerName(
    (req.body && (req.body.learnerName || req.body.studentName)) || ""
  );
  const grade = parseGrade(req.body && req.body.grade, 0);
  const profile = req.body && req.body.profile;
  const profileVersion = Number(req.body && req.body.profileVersion);
  const incomingLastActiveAt = profileLastActiveAt(profile, req.body && req.body.lastActiveAt);

  if (!learnerName) {
    res.status(400).json({ error: "Learner name is required." });
    return;
  }
  if (!isPlainObject(profile)) {
    res.status(400).json({ error: "A valid profile object is required." });
    return;
  }

  let profileJson = "";
  try {
    profileJson = JSON.stringify(profile);
  } catch (_) {
    res.status(400).json({ error: "Profile payload could not be processed." });
    return;
  }
  if (profileJson.length > 450000) {
    res.status(413).json({ error: "Profile payload is too large." });
    return;
  }

  const existing = getLearnerProfile(req.user.id, learnerName, grade);
  if (existing) {
    const existingLastActiveAt = profileLastActiveAt(existing.profile, existing.lastActiveAt);
    const incomingMs = isoToMs(incomingLastActiveAt);
    const existingMs = isoToMs(existingLastActiveAt);
    if (existingMs > 0 && incomingMs > 0 && incomingMs + 1000 < existingMs) {
      res.json({
        accepted: false,
        stale: true,
        learnerName: existing.learnerName,
        grade: existing.grade,
        profile: existing.profile,
        updatedAt: existing.updatedAt,
        lastActiveAt: existingLastActiveAt
      });
      return;
    }
  }

  const stored = upsertLearnerProfile({
    userId: req.user.id,
    learnerName,
    grade,
    profile,
    profileVersion: Number.isFinite(profileVersion)
      ? profileVersion
      : Number(profile && profile.version) || 1,
    lastActiveAt: incomingLastActiveAt
  });

  res.json({
    accepted: true,
    stale: false,
    learnerName: stored.learnerName,
    grade: stored.grade,
    profile: stored.profile,
    updatedAt: stored.updatedAt,
    lastActiveAt: profileLastActiveAt(stored.profile, stored.lastActiveAt)
  });
});

app.post("/api/billing/checkout-session", requireAuth, async (req, res) => {
  if (!stripe) {
    res.status(503).json({ error: "Stripe billing is not configured." });
    return;
  }

  const planId = String((req.body && req.body.planId) || "");
  const plan = findPlan(planId);
  if (!plan) {
    res.status(400).json({ error: "Plan not found." });
    return;
  }

  const priceId = stripePriceIdForPlan(planId);
  if (!priceId) {
    res.status(400).json({ error: "Stripe Price ID is missing for this plan." });
    return;
  }
  const existingSubscription = getSubscriptionForUser(req.user.id);
  if (existingSubscription && isActiveSubscription(existingSubscription)) {
    res.status(409).json({ error: "You already have an active plan. Use Manage Subscription to make changes." });
    return;
  }

  let user = req.user;
  let customerId = String(user.stripe_customer_id || "");
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      name: user.display_name || undefined,
      metadata: { userId: String(user.id) }
    });
    customerId = customer.id;
    user = setUserStripeCustomerId(user.id, customerId);
  }

  const successUrl = safeAbsoluteUrl(req.body && req.body.successUrl, "/index.html?billing=success");
  const cancelUrl = safeAbsoluteUrl(req.body && req.body.cancelUrl, "/index.html?billing=cancel");
  const shouldApplyTrial = FREE_TRIAL_DAYS > 0 && !Boolean(user.trial_consumed);
  const subscriptionData = {
    metadata: {
      userId: String(user.id),
      planId
    }
  };
  if (shouldApplyTrial) {
    subscriptionData.trial_period_days = FREE_TRIAL_DAYS;
  }
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    payment_method_collection: "always",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: true,
    metadata: {
      userId: String(user.id),
      planId
    },
    subscription_data: subscriptionData
  });

  res.json({ url: checkoutSession.url });
});

app.post("/api/billing/portal-session", requireAuth, async (req, res) => {
  if (!stripe) {
    res.status(503).json({ error: "Stripe billing is not configured." });
    return;
  }
  const customerId = String(req.user.stripe_customer_id || "");
  if (!customerId) {
    res.status(400).json({ error: "No Stripe customer exists for this account yet." });
    return;
  }

  const returnUrl = safeAbsoluteUrl(req.body && req.body.returnUrl, "/index.html?billing=portal");
  const portalSession = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl
  });
  res.json({ url: portalSession.url });
});

const staticRoot = path.resolve(__dirname, "..");
app.use(express.static(staticRoot));
app.get("*", (_req, res) => {
  const indexPath = path.join(staticRoot, "index.html");
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
    return;
  }
  res.status(404).send("Numera app not found.");
});

app.listen(PORT, () => {
  const modeLabel = stripe ? "Stripe connected" : "Stripe not configured";
  console.log(`Numera SaaS API running on ${APP_URL} (${modeLabel})`);
});
