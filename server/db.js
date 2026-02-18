const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");

const defaultDbPath = path.join(__dirname, "data", "numera.db");
const dbPath = process.env.DB_PATH ? path.resolve(process.env.DB_PATH) : defaultDbPath;
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

function nowIso() {
  return new Date().toISOString();
}

function ensureColumn(tableName, columnName, definitionSql) {
  const columns = db.prepare(`PRAGMA table_info(${tableName})`).all();
  const exists = columns.some((column) => column && column.name === columnName);
  if (!exists) {
    db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definitionSql}`);
  }
}

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'guardian',
    display_name TEXT DEFAULT '',
    stripe_customer_id TEXT UNIQUE,
    accepted_terms_version TEXT DEFAULT '',
    accepted_terms_at TEXT DEFAULT '',
    accepted_privacy_version TEXT DEFAULT '',
    accepted_privacy_at TEXT DEFAULT '',
    accepted_guardian_attestation INTEGER NOT NULL DEFAULT 0,
    trial_consumed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS subscriptions (
    user_id INTEGER PRIMARY KEY,
    provider TEXT NOT NULL DEFAULT 'stripe',
    plan_id TEXT NOT NULL,
    status TEXT NOT NULL,
    provider_customer_id TEXT,
    provider_subscription_id TEXT,
    current_period_start TEXT,
    current_period_end TEXT,
    trial_end TEXT,
    cancel_at_period_end INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS learners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    learner_name TEXT NOT NULL,
    normalized_name TEXT NOT NULL,
    grade INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(user_id, normalized_name),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS learner_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    learner_name TEXT NOT NULL,
    normalized_name TEXT NOT NULL,
    grade INTEGER NOT NULL DEFAULT 0,
    profile_json TEXT NOT NULL DEFAULT '{}',
    profile_version INTEGER NOT NULL DEFAULT 1,
    last_active_at TEXT DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(user_id, normalized_name, grade),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS webhook_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    provider TEXT NOT NULL,
    event_id TEXT NOT NULL UNIQUE,
    event_type TEXT NOT NULL,
    payload_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS trial_reminders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    email TEXT NOT NULL,
    provider_subscription_id TEXT NOT NULL,
    reminder_key TEXT NOT NULL,
    send_at TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    attempts INTEGER NOT NULL DEFAULT 0,
    last_error TEXT DEFAULT '',
    payload_json TEXT DEFAULT '{}',
    sent_at TEXT DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(provider_subscription_id, reminder_key),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

ensureColumn("users", "trial_consumed", "INTEGER NOT NULL DEFAULT 0");
ensureColumn("users", "accepted_terms_version", "TEXT DEFAULT ''");
ensureColumn("users", "accepted_terms_at", "TEXT DEFAULT ''");
ensureColumn("users", "accepted_privacy_version", "TEXT DEFAULT ''");
ensureColumn("users", "accepted_privacy_at", "TEXT DEFAULT ''");
ensureColumn("users", "accepted_guardian_attestation", "INTEGER NOT NULL DEFAULT 0");
ensureColumn("subscriptions", "current_period_start", "TEXT");
ensureColumn("subscriptions", "trial_end", "TEXT");

function normalizeUserRow(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    email: row.email,
    role: row.role || "guardian",
    display_name: row.display_name || "",
    stripe_customer_id: row.stripe_customer_id || "",
    accepted_terms_version: row.accepted_terms_version || "",
    accepted_terms_at: row.accepted_terms_at || "",
    accepted_privacy_version: row.accepted_privacy_version || "",
    accepted_privacy_at: row.accepted_privacy_at || "",
    accepted_guardian_attestation: Boolean(row.accepted_guardian_attestation),
    trial_consumed: Boolean(row.trial_consumed),
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

function normalizeSubscriptionRow(row) {
  if (!row) return null;
  return {
    userId: Number(row.user_id),
    provider: row.provider,
    planId: row.plan_id,
    status: row.status,
    providerCustomerId: row.provider_customer_id || "",
    providerSubscriptionId: row.provider_subscription_id || "",
    currentPeriodStart: row.current_period_start || "",
    currentPeriodEnd: row.current_period_end || "",
    trialEnd: row.trial_end || "",
    cancelAtPeriodEnd: Boolean(row.cancel_at_period_end),
    updatedAt: row.updated_at
  };
}

function normalizeLearnerName(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .slice(0, 80);
}

function normalizeLearnerRow(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    userId: Number(row.user_id),
    learnerName: row.learner_name,
    normalizedName: row.normalized_name,
    grade: Number(row.grade || 0),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function normalizeLearnerProfileRow(row) {
  if (!row) return null;
  let profile = {};
  try {
    const parsed = JSON.parse(row.profile_json || "{}");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      profile = parsed;
    }
  } catch (_) {}
  return {
    id: Number(row.id),
    userId: Number(row.user_id),
    learnerName: row.learner_name,
    normalizedName: row.normalized_name,
    grade: Number(row.grade || 0),
    profile,
    profileVersion: Number(row.profile_version || 1),
    lastActiveAt: row.last_active_at || "",
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function normalizeTrialReminderRow(row) {
  if (!row) return null;
  let payload = {};
  try {
    payload = JSON.parse(row.payload_json || "{}");
  } catch (_) {}
  return {
    id: Number(row.id),
    userId: Number(row.user_id),
    email: row.email,
    providerSubscriptionId: row.provider_subscription_id,
    reminderKey: row.reminder_key,
    sendAt: row.send_at,
    status: row.status,
    attempts: Number(row.attempts || 0),
    lastError: row.last_error || "",
    payload,
    sentAt: row.sent_at || "",
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function normalizeLearnerGrade(value) {
  const grade = Number(value);
  if (!Number.isFinite(grade)) return 0;
  return Math.max(0, Math.min(12, Math.round(grade)));
}

function createUser({
  email,
  passwordHash,
  role = "guardian",
  displayName = "",
  acceptedTermsVersion = "",
  acceptedTermsAt = "",
  acceptedPrivacyVersion = "",
  acceptedPrivacyAt = "",
  acceptedGuardianAttestation = false
}) {
  const stamp = nowIso();
  const stmt = db.prepare(`
    INSERT INTO users (
      email,
      password_hash,
      role,
      display_name,
      accepted_terms_version,
      accepted_terms_at,
      accepted_privacy_version,
      accepted_privacy_at,
      accepted_guardian_attestation,
      trial_consumed,
      created_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
  `);
  const result = stmt.run(
    String(email),
    String(passwordHash),
    String(role),
    String(displayName),
    String(acceptedTermsVersion || ""),
    String(acceptedTermsAt || ""),
    String(acceptedPrivacyVersion || ""),
    String(acceptedPrivacyAt || ""),
    acceptedGuardianAttestation ? 1 : 0,
    stamp,
    stamp
  );
  return getUserById(result.lastInsertRowid);
}

function getUserById(id) {
  const row = db.prepare(`SELECT * FROM users WHERE id = ?`).get(Number(id));
  return normalizeUserRow(row);
}

function getUserByEmail(email) {
  const row = db.prepare(`SELECT * FROM users WHERE email = ?`).get(String(email));
  return normalizeUserRow(row);
}

function getUserAuthRowByEmail(email) {
  const row = db.prepare(`SELECT * FROM users WHERE email = ?`).get(String(email));
  if (!row) return null;
  return {
    ...normalizeUserRow(row),
    password_hash: row.password_hash
  };
}

function getUserByStripeCustomerId(customerId) {
  const row = db.prepare(`SELECT * FROM users WHERE stripe_customer_id = ?`).get(String(customerId || ""));
  return normalizeUserRow(row);
}

function setUserStripeCustomerId(userId, stripeCustomerId) {
  const stamp = nowIso();
  db.prepare(`UPDATE users SET stripe_customer_id = ?, updated_at = ? WHERE id = ?`).run(
    String(stripeCustomerId || ""),
    stamp,
    Number(userId)
  );
  return getUserById(userId);
}

function markUserTrialConsumed(userId) {
  const stamp = nowIso();
  db.prepare(`UPDATE users SET trial_consumed = 1, updated_at = ? WHERE id = ?`).run(stamp, Number(userId));
  return getUserById(userId);
}

function upsertSubscription({
  userId,
  provider = "stripe",
  planId,
  status,
  providerCustomerId = "",
  providerSubscriptionId = "",
  currentPeriodStart = "",
  currentPeriodEnd = "",
  trialEnd = "",
  cancelAtPeriodEnd = false
}) {
  const stamp = nowIso();
  db.prepare(`
    INSERT INTO subscriptions (
      user_id,
      provider,
      plan_id,
      status,
      provider_customer_id,
      provider_subscription_id,
      current_period_start,
      current_period_end,
      trial_end,
      cancel_at_period_end,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      provider = excluded.provider,
      plan_id = excluded.plan_id,
      status = excluded.status,
      provider_customer_id = excluded.provider_customer_id,
      provider_subscription_id = excluded.provider_subscription_id,
      current_period_start = excluded.current_period_start,
      current_period_end = excluded.current_period_end,
      trial_end = excluded.trial_end,
      cancel_at_period_end = excluded.cancel_at_period_end,
      updated_at = excluded.updated_at
  `).run(
    Number(userId),
    String(provider),
    String(planId),
    String(status),
    String(providerCustomerId || ""),
    String(providerSubscriptionId || ""),
    String(currentPeriodStart || ""),
    String(currentPeriodEnd || ""),
    String(trialEnd || ""),
    cancelAtPeriodEnd ? 1 : 0,
    stamp
  );
  return getSubscriptionForUser(userId);
}

function getSubscriptionForUser(userId) {
  const row = db.prepare(`SELECT * FROM subscriptions WHERE user_id = ?`).get(Number(userId));
  return normalizeSubscriptionRow(row);
}

function getSubscriptionByProviderSubscriptionId(providerSubscriptionId) {
  const row = db
    .prepare(`SELECT * FROM subscriptions WHERE provider_subscription_id = ?`)
    .get(String(providerSubscriptionId || ""));
  return normalizeSubscriptionRow(row);
}

function markSubscriptionStatusByProviderId(providerSubscriptionId, status, currentPeriodEnd = "", cancelAtPeriodEnd = false) {
  const stamp = nowIso();
  db.prepare(`
    UPDATE subscriptions
    SET status = ?, current_period_end = ?, cancel_at_period_end = ?, updated_at = ?
    WHERE provider_subscription_id = ?
  `).run(String(status), String(currentPeriodEnd || ""), cancelAtPeriodEnd ? 1 : 0, stamp, String(providerSubscriptionId || ""));
}

function upsertLearner(userId, learnerName, grade = 0) {
  const stamp = nowIso();
  const normalizedName = normalizeLearnerName(learnerName);
  const safeName = String(learnerName || "").trim().slice(0, 80);
  const safeGrade = Number.isFinite(Number(grade)) ? Number(grade) : 0;
  const existing = db
    .prepare(`SELECT * FROM learners WHERE user_id = ? AND normalized_name = ?`)
    .get(Number(userId), normalizedName);
  if (existing) {
    db.prepare(`
      UPDATE learners SET learner_name = ?, grade = ?, updated_at = ? WHERE id = ?
    `).run(safeName || existing.learner_name, safeGrade, stamp, Number(existing.id));
    const refreshed = db.prepare(`SELECT * FROM learners WHERE id = ?`).get(Number(existing.id));
    return normalizeLearnerRow(refreshed);
  }

  const result = db.prepare(`
    INSERT INTO learners (user_id, learner_name, normalized_name, grade, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(Number(userId), safeName || "Learner", normalizedName || "learner", safeGrade, stamp, stamp);
  const inserted = db.prepare(`SELECT * FROM learners WHERE id = ?`).get(result.lastInsertRowid);
  return normalizeLearnerRow(inserted);
}

function listLearnersForUser(userId) {
  const rows = db
    .prepare(`SELECT * FROM learners WHERE user_id = ? ORDER BY updated_at DESC, id DESC`)
    .all(Number(userId));
  return rows.map(normalizeLearnerRow);
}

function countLearnersForUser(userId) {
  const row = db.prepare(`SELECT COUNT(1) AS total FROM learners WHERE user_id = ?`).get(Number(userId));
  return Number((row && row.total) || 0);
}

function getLearnerByName(userId, learnerName) {
  const normalizedName = normalizeLearnerName(learnerName);
  const row = db
    .prepare(`SELECT * FROM learners WHERE user_id = ? AND normalized_name = ?`)
    .get(Number(userId), normalizedName);
  return normalizeLearnerRow(row);
}

function getLearnerProfile(userId, learnerName, grade = 0) {
  const normalizedName = normalizeLearnerName(learnerName);
  const safeGrade = normalizeLearnerGrade(grade);
  const row = db
    .prepare(`SELECT * FROM learner_profiles WHERE user_id = ? AND normalized_name = ? AND grade = ?`)
    .get(Number(userId), normalizedName, safeGrade);
  return normalizeLearnerProfileRow(row);
}

function upsertLearnerProfile({ userId, learnerName, grade = 0, profile = {}, profileVersion = 1, lastActiveAt = "" }) {
  const stamp = nowIso();
  const normalizedName = normalizeLearnerName(learnerName);
  const safeName = String(learnerName || "").trim().slice(0, 80) || "Learner";
  const safeGrade = normalizeLearnerGrade(grade);
  const safeVersion = Number.isFinite(Number(profileVersion)) ? Math.max(1, Math.round(Number(profileVersion))) : 1;
  const safeLastActiveAt = String(lastActiveAt || (profile && profile.lastActiveAt) || "").slice(0, 40);
  const safeProfile =
    profile && typeof profile === "object" && !Array.isArray(profile)
      ? profile
      : {};

  let profileJson = "{}";
  try {
    profileJson = JSON.stringify(safeProfile);
  } catch (_) {}

  upsertLearner(Number(userId), safeName, safeGrade);

  db.prepare(`
    INSERT INTO learner_profiles (
      user_id,
      learner_name,
      normalized_name,
      grade,
      profile_json,
      profile_version,
      last_active_at,
      created_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, normalized_name, grade) DO UPDATE SET
      learner_name = excluded.learner_name,
      profile_json = excluded.profile_json,
      profile_version = excluded.profile_version,
      last_active_at = excluded.last_active_at,
      updated_at = excluded.updated_at
  `).run(
    Number(userId),
    safeName,
    normalizedName || "learner",
    safeGrade,
    profileJson,
    safeVersion,
    safeLastActiveAt,
    stamp,
    stamp
  );

  return getLearnerProfile(userId, safeName, safeGrade);
}

function deleteLearnerForUser(userId, learnerId) {
  db.prepare(`DELETE FROM learners WHERE user_id = ? AND id = ?`).run(Number(userId), Number(learnerId));
}

function hasWebhookEvent(provider, eventId) {
  const row = db
    .prepare(`SELECT id FROM webhook_events WHERE provider = ? AND event_id = ?`)
    .get(String(provider), String(eventId || ""));
  return Boolean(row);
}

function storeWebhookEvent(provider, eventId, eventType, payload) {
  const stamp = nowIso();
  db.prepare(`
    INSERT INTO webhook_events (provider, event_id, event_type, payload_json, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(String(provider), String(eventId || ""), String(eventType || ""), JSON.stringify(payload || {}), stamp);
}

function upsertTrialReminder({
  userId,
  email,
  providerSubscriptionId,
  reminderKey,
  sendAt,
  payload = {}
}) {
  const stamp = nowIso();
  db.prepare(`
    INSERT INTO trial_reminders (
      user_id,
      email,
      provider_subscription_id,
      reminder_key,
      send_at,
      status,
      attempts,
      last_error,
      payload_json,
      sent_at,
      created_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, 'pending', 0, '', ?, '', ?, ?)
    ON CONFLICT(provider_subscription_id, reminder_key) DO UPDATE SET
      user_id = excluded.user_id,
      email = excluded.email,
      send_at = excluded.send_at,
      status = 'pending',
      attempts = 0,
      last_error = '',
      payload_json = excluded.payload_json,
      sent_at = '',
      updated_at = excluded.updated_at
  `).run(
    Number(userId),
    String(email || ""),
    String(providerSubscriptionId || ""),
    String(reminderKey || ""),
    String(sendAt || ""),
    JSON.stringify(payload || {}),
    stamp,
    stamp
  );
}

function listDueTrialReminders(limit = 25) {
  const rows = db
    .prepare(`
      SELECT * FROM trial_reminders
      WHERE status = 'pending' AND send_at <= ?
      ORDER BY send_at ASC, id ASC
      LIMIT ?
    `)
    .all(nowIso(), Number(limit));
  return rows.map(normalizeTrialReminderRow);
}

function markTrialReminderSent(reminderId) {
  const stamp = nowIso();
  db.prepare(`
    UPDATE trial_reminders
    SET status = 'sent', sent_at = ?, updated_at = ?, attempts = attempts + 1
    WHERE id = ?
  `).run(stamp, stamp, Number(reminderId));
}

function markTrialReminderFailed(reminderId, errorMessage) {
  const stamp = nowIso();
  db.prepare(`
    UPDATE trial_reminders
    SET status = CASE WHEN attempts + 1 >= 4 THEN 'failed' ELSE 'pending' END,
        last_error = ?,
        updated_at = ?,
        attempts = attempts + 1
    WHERE id = ?
  `).run(String(errorMessage || "").slice(0, 350), stamp, Number(reminderId));
}

function clearPendingTrialRemindersForSubscription(providerSubscriptionId) {
  db.prepare(`
    UPDATE trial_reminders
    SET status = 'cancelled', updated_at = ?
    WHERE provider_subscription_id = ? AND status = 'pending'
  `).run(nowIso(), String(providerSubscriptionId || ""));
}

module.exports = {
  dbPath,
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
  upsertLearner,
  listLearnersForUser,
  countLearnersForUser,
  getLearnerByName,
  deleteLearnerForUser,
  getLearnerProfile,
  upsertLearnerProfile,
  hasWebhookEvent,
  storeWebhookEvent,
  upsertTrialReminder,
  listDueTrialReminders,
  markTrialReminderSent,
  markTrialReminderFailed,
  clearPendingTrialRemindersForSubscription
};
