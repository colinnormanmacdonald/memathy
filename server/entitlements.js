const { findPlan } = require("./plans");

const activeStatuses = new Set(["active", "trialing"]);

function normalizeStatus(value) {
  return String(value || "").trim().toLowerCase();
}

function isActiveSubscription(subscription) {
  if (!subscription) return false;
  return activeStatuses.has(normalizeStatus(subscription.status));
}

function entitlementFor(subscription) {
  if (!subscription) {
    return {
      tier: "demo",
      premiumGenerators: false,
      maxLearners: 1
    };
  }

  const plan = findPlan(subscription.planId);
  const maxLearners = plan ? Number(plan.seats || 1) : 1;
  if (isActiveSubscription(subscription)) {
    return {
      tier: "premium",
      premiumGenerators: true,
      maxLearners
    };
  }

  return {
    tier: "grace",
    premiumGenerators: false,
    maxLearners
  };
}

module.exports = {
  isActiveSubscription,
  entitlementFor
};
