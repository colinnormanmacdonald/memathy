const plans = [
  {
    id: "starter_monthly",
    name: "Starter Monthly",
    interval: "month",
    seats: 1,
    priceLabel: "C$8.99 / month",
    description: "Single learner access with personalized practice and progress dashboard.",
    stripePriceEnvKey: "STRIPE_PRICE_STARTER_MONTHLY"
  },
  {
    id: "starter_annual",
    name: "Starter Annual",
    interval: "year",
    seats: 1,
    priceLabel: "C$99 / year",
    description: "Single learner annual plan at a lower yearly rate.",
    stripePriceEnvKey: "STRIPE_PRICE_STARTER_ANNUAL"
  },
  {
    id: "family_monthly",
    name: "Family Monthly",
    interval: "month",
    seats: 4,
    priceLabel: "C$24.99 / month",
    description: "Up to 4 learners, shared progress reporting, and home support tools.",
    stripePriceEnvKey: "STRIPE_PRICE_FAMILY_MONTHLY"
  },
  {
    id: "family_annual",
    name: "Family Annual",
    interval: "year",
    seats: 4,
    priceLabel: "C$199 / year",
    description: "Up to 4 learners on a lower annual family plan.",
    stripePriceEnvKey: "STRIPE_PRICE_FAMILY_ANNUAL"
  },
  {
    id: "school_monthly",
    name: "School Monthly",
    interval: "month",
    seats: 60,
    priceLabel: "C$199 / month",
    description: "Classroom and school rollout with teacher/admin controls.",
    stripePriceEnvKey: "STRIPE_PRICE_SCHOOL_MONTHLY"
  },
  {
    id: "school_annual",
    name: "School Annual",
    interval: "year",
    seats: 60,
    priceLabel: "C$1,999 / year",
    description: "School-wide annual plan with premium support and reporting.",
    stripePriceEnvKey: "STRIPE_PRICE_SCHOOL_ANNUAL"
  }
];

function publicPlans() {
  return plans.map((plan) => ({
    id: plan.id,
    name: plan.name,
    interval: plan.interval,
    seats: Number(plan.seats || 1),
    priceLabel: plan.priceLabel,
    description: plan.description,
    checkoutEnabled: Boolean(process.env[plan.stripePriceEnvKey])
  }));
}

function findPlan(planId) {
  return plans.find((plan) => plan.id === String(planId || ""));
}

function stripePriceIdForPlan(planId) {
  const plan = findPlan(planId);
  if (!plan) return "";
  return String(process.env[plan.stripePriceEnvKey] || "");
}

function planIdForStripePrice(stripePriceId) {
  const value = String(stripePriceId || "");
  if (!value) return "";
  const match = plans.find((plan) => String(process.env[plan.stripePriceEnvKey] || "") === value);
  return match ? match.id : "";
}

module.exports = {
  publicPlans,
  findPlan,
  stripePriceIdForPlan,
  planIdForStripePrice
};
