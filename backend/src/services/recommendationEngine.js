const recipes = require("../data/recipes.json");
const { scoreRecipeAgainstGoal } = require("./nutritionProfiler");
const { evaluateCostFit } = require("./affordabilityService");

const rankRecipes = ({ healthGoals, budgetPerDay, householdSize, cuisineBias, allergies }) => {
  const goals = healthGoals.length ? healthGoals : ["maintain"];
  const biasSet = new Set(cuisineBias.map(item => item.toLowerCase()));
  const allergySet = new Set(allergies.map(item => item.toLowerCase()));

  const scored = recipes
    .filter(recipe =>
      recipe.allergens.every(allergen => !allergySet.has(allergen.toLowerCase()))
    )
    .map(recipe => {
      const goalScore =
        goals.reduce((score, goal) => score + scoreRecipeAgainstGoal(recipe, goal), 0) / goals.length;

      const affordability = evaluateCostFit(recipe, budgetPerDay, householdSize);
      const cuisineScore = biasSet.size
        ? biasSet.has(recipe.cuisine.toLowerCase()) ? 1 : 0.6
        : 0.75;

      const experienceBoost = recipe.tags.includes("meal-prep") ? 0.05 : 0;

      const composite = goalScore * 0.55 + affordability.score * 0.25 + cuisineScore * 0.15 + experienceBoost;

      return {
        recipe,
        composite,
        affordability,
        goalScore,
        cuisineScore
      };
    })
    .sort((a, b) => b.composite - a.composite)
    .slice(0, 3);

  return scored;
};

const buildAIInsights = (scoredItems, profile) => {
  return scoredItems.map(item => {
    const { recipe, affordability, goalScore } = item;
    const highlight = [];

    if (goalScore > 0.75) {
      highlight.push("dialed for your health target");
    }

    if (affordability.lane === "under budget") {
      highlight.push("frees budget for smart snacks");
    } else if (affordability.lane === "splurge") {
      highlight.push("save for a milestone dinner");
    }

    if (recipe.tags.includes("meal-prep") && profile.householdSize > 2) {
      highlight.push("scales cleanly for batch prep");
    }

    return {
      id: recipe.id,
      narrative:
        `Opt for ${recipe.name} when you need a ${affordability.lane} option that stays ${highlight.join(" & ") || "balanced"}.`,
      microSwaps: [
        profile.budgetPerDay < 10 ? "Swap quinoa with pearled barley to cut 14% cost." : null,
        profile.healthGoals.includes("glucose-control")
          ? "Add cinnamon dusting to stabilize post-meal glucose."
          : null
      ].filter(Boolean)
    };
  });
};

const generateRhythmPlan = profile => {
  const anchors = ["Kickoff", "Midweek Reset", "Weekend Flex"];
  const suggestions = ["hydration-first breakfast", "fermented sides", "batch-cooked base"];
  return anchors.map((anchor, index) => ({
    anchor,
    reminder: `Pair with a ${suggestions[index]} to stay consistent with your ${profile.healthGoals[0] || "balance"} goal.`
  }));
};

const recommend = profile => {
  const scored = rankRecipes(profile);

  return {
    items: scored.map(item => ({
      id: item.recipe.id,
      name: item.recipe.name,
      cuisine: item.recipe.cuisine,
      tags: item.recipe.tags,
      costPerServing: item.recipe.costPerServing,
      macros: item.recipe.macros,
      scorecard: {
        goal: Number(item.goalScore.toFixed(2)),
        affordability: Number(item.affordability.score.toFixed(2)),
        culturalFit: Number(item.cuisineScore.toFixed(2)),
        composite: Number(item.composite.toFixed(2))
      },
      affordability: item.affordability
    })),
    insights: buildAIInsights(scored, profile),
    cadence: generateRhythmPlan(profile)
  };
};

module.exports = { recommend };
