const profileSchema = require("../validators/profileSchema");
const ProfileSnapshot = require("../models/ProfileSnapshot");
const { recommend } = require("../services/recommendationEngine");

const generateRecommendations = async (req, res) => {
  const { error, value } = profileSchema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(422).json({
      message: "Validation failed",
      details: error.details.map(detail => detail.message)
    });
  }

  try {
    const result = recommend(value);

    await ProfileSnapshot.create({
      householdSize: value.householdSize,
      budgetPerDay: value.budgetPerDay,
      cuisineBias: value.cuisineBias,
      allergies: value.allergies,
      healthGoals: value.healthGoals,
      personalizedInsights: result.insights
    });

    return res.json({
      recommendations: result.items,
      insights: result.insights,
      cadence: result.cadence
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Unable to build personalized recommendations right now." });
  }
};

module.exports = { generateRecommendations };
