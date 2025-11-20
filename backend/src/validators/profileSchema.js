const Joi = require("joi");

const profileSchema = Joi.object({
  householdSize: Joi.number().integer().min(1).max(10).required(),
  budgetPerDay: Joi.number().min(3).max(60).required(),
  cuisineBias: Joi.array().items(Joi.string().trim()).default([]),
  allergies: Joi.array().items(Joi.string().trim()).default([]),
  healthGoals: Joi.array()
    .items(Joi.string().valid("lean-muscle", "glucose-control", "heart-health", "micronutrient-reboot", "maintain"))
    .default([]),
  pantryHighlights: Joi.array().items(Joi.string()).default([]),
  preferredMealCount: Joi.number().integer().min(1).max(6).default(3)
});

module.exports = profileSchema;
