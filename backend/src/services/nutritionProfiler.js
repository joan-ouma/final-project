const macroTargets = {
  maintain: { protein: 25, carbs: 50, fat: 25 },
  "lean-muscle": { protein: 35, carbs: 40, fat: 25 },
  "glucose-control": { protein: 30, carbs: 35, fat: 35 },
  "heart-health": { protein: 30, carbs: 45, fat: 25 },
  "micronutrient-reboot": { protein: 25, carbs: 45, fat: 30 }
};

const normalize = (value, target) => {
  const difference = Math.abs(value - target);
  return Math.max(0, 1 - difference / target);
};

const scoreRecipeAgainstGoal = (recipe, goal) => {
  const target = macroTargets[goal] || macroTargets.maintain;
  const macros = recipe.macros;

  const macroScore =
    normalize((macros.protein / macros.calories) * 100, target.protein) * 0.4 +
    normalize((macros.carbs / macros.calories) * 100, target.carbs) * 0.35 +
    normalize((macros.fat / macros.calories) * 100, target.fat) * 0.25;

  const fiberScore = Math.min(1, macros.fiber / 12);
  const microScore = recipe.micros ? Math.min(1, Object.keys(recipe.micros).length / 3) : 0.4;

  return (macroScore + 0.3 * fiberScore + 0.3 * microScore) / 1.6;
};

module.exports = { scoreRecipeAgainstGoal };
