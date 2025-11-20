import ScoreDial from "./ScoreDial";

const RecommendationGrid = ({ recommendations }) => {
  if (!recommendations?.length) {
    return (
      <section className="glass-panel">
        <p style={{ color: "#94a3b8" }}>Awaiting your first brief.</p>
      </section>
    );
  }

  return (
    <section className="glass-panel stack">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ margin: 0 }}>Meal blueprint</h2>
        <p className="pill">AI ranked</p>
      </div>
      <div className="grid-2">
        {recommendations.map(recipe => (
          <article key={recipe.id} className="recommendation-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h3 style={{ margin: 0 }}>{recipe.name}</h3>
                <p style={{ margin: 0, color: "#64748b" }}>{recipe.cuisine}</p>
              </div>
              <span className="pill">${recipe.costPerServing.toFixed(2)}/serving</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {recipe.tags.map(tag => (
                <span key={tag} className="pill" style={{ borderStyle: "dashed", fontSize: "0.75rem" }}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="score-dials">
              <ScoreDial label="Composite" value={recipe.scorecard.composite} />
              <ScoreDial label="Goal fit" value={recipe.scorecard.goal} />
              <ScoreDial label="Budget lane" value={recipe.scorecard.affordability} />
            </div>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {Object.entries(recipe.macros).map(([macro, value]) => (
                <div key={macro} style={{ flex: "1 1 80px" }}>
                  <p style={{ margin: 0, fontSize: "0.8rem", color: "#94a3b8" }}>{macro}</p>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default RecommendationGrid;
