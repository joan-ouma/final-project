const InsightDeck = ({ insights }) => {
  if (!insights?.length) return null;

  return (
    <section className="glass-panel stack">
      <h2 style={{ margin: 0 }}>Actionable insights</h2>
      <div className="grid-2">
        {insights.map(insight => (
          <article key={insight.id} className="insight-card">
            <strong style={{ letterSpacing: "0.05em", color: "#a5b4fc" }}>Micro coaching</strong>
            <p style={{ margin: 0 }}>{insight.narrative}</p>
            <ul style={{ paddingLeft: "1rem", margin: 0, color: "#cbd5f5", fontSize: "0.9rem" }}>
              {insight.microSwaps.map(swap => (
                <li key={swap}>{swap}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default InsightDeck;
