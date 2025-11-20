const householdMultiplier = size => 1 + (size - 1) * 0.65;

const evaluateCostFit = (recipe, budgetPerDay, householdSize) => {
  const scaledBudget = budgetPerDay / 3; // assume 3 meals per day baseline
  const adjustedBudget = scaledBudget * householdMultiplier(householdSize);
  const ratio = adjustedBudget / recipe.costPerServing;

  if (ratio >= 1.2) return { score: 1, lane: "under budget" };
  if (ratio >= 0.95) return { score: 0.8, lane: "on track" };
  if (ratio >= 0.7) return { score: 0.5, lane: "stretch" };
  return { score: 0.2, lane: "splurge" };
};

module.exports = { evaluateCostFit };
