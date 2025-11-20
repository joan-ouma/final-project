const mongoose = require("mongoose");

const profileSnapshotSchema = new mongoose.Schema(
  {
    householdSize: { type: Number, required: true },
    budgetPerDay: { type: Number, required: true },
    cuisineBias: [{ type: String }],
    allergies: [{ type: String }],
    healthGoals: [{ type: String }],
    personalizedInsights: { type: Object, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ProfileSnapshot", profileSnapshotSchema);
