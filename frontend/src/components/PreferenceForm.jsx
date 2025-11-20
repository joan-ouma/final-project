import { useState } from "react";
import { GOAL_OPTIONS } from "../constants/goals";

const defaultPayload = {
  householdSize: 2,
  budgetPerDay: 12,
  cuisineBias: "Mediterranean, Latin",
  allergies: "",
  healthGoals: ["maintain"],
  pantryHighlights: "lentils, oats",
  preferredMealCount: 3
};

const PreferenceForm = ({ onSubmit, loading }) => {
  const [form, setForm] = useState(defaultPayload);

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = event => {
    event.preventDefault();
    onSubmit({
      householdSize: Number(form.householdSize),
      budgetPerDay: Number(form.budgetPerDay),
      cuisineBias: form.cuisineBias
        .split(",")
        .map(item => item.trim())
        .filter(Boolean),
      allergies: form.allergies
        .split(",")
        .map(item => item.trim())
        .filter(Boolean),
      healthGoals: form.healthGoals,
      pantryHighlights: form.pantryHighlights
        .split(",")
        .map(item => item.trim())
        .filter(Boolean),
      preferredMealCount: Number(form.preferredMealCount)
    });
  };

  return (
    <form className="glass-panel stack" onSubmit={handleSubmit}>
      <h2 style={{ margin: 0 }}>Signal your constraints</h2>
      <p style={{ color: "#475569", marginTop: "-0.4rem" }}>We translate them into a living nutrition brief.</p>
      <div className="grid-2">
        <label>
          Household size
          <input
            type="number"
            min="1"
            max="10"
            value={form.householdSize}
            onChange={event => updateField("householdSize", event.target.value)}
          />
        </label>
        <label>
          Budget per day (${form.budgetPerDay})
          <input
            type="range"
            min="3"
            max="40"
            value={form.budgetPerDay}
            onChange={event => updateField("budgetPerDay", event.target.value)}
          />
        </label>
        <label>
          Cuisine bias (comma separated)
          <input
            type="text"
            value={form.cuisineBias}
            onChange={event => updateField("cuisineBias", event.target.value)}
          />
        </label>
        <label>
          Allergies / avoid list
          <input
            type="text"
            placeholder="gluten, dairy"
            value={form.allergies}
            onChange={event => updateField("allergies", event.target.value)}
          />
        </label>
        <label>
          Health focus
          <select
            multiple
            value={form.healthGoals}
            onChange={event =>
              updateField(
                "healthGoals",
                Array.from(event.target.selectedOptions, option => option.value)
              )
            }
          >
            {GOAL_OPTIONS.map(goal => (
              <option key={goal.value} value={goal.value}>
                {goal.label}
              </option>
            ))}
          </select>
          <small style={{ color: "#94a3b8" }}>Hold Cmd/Ctrl to multi-select.</small>
        </label>
        <label>
          Pantry highlights
          <input
            type="text"
            value={form.pantryHighlights}
            onChange={event => updateField("pantryHighlights", event.target.value)}
          />
        </label>
      </div>
      <label>
        Meals per day
        <input
          type="number"
          min="1"
          max="6"
          value={form.preferredMealCount}
          onChange={event => updateField("preferredMealCount", event.target.value)}
        />
      </label>
      <button type="submit" className="button-primary" disabled={loading}>
        {loading ? "Synthesizing your nutrition brief…" : "Generate plan"}
      </button>
    </form>
  );
};

export default PreferenceForm;
