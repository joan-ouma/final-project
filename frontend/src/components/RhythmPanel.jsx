const RhythmPanel = ({ cadence }) => {
  if (!cadence?.length) return null;

  return (
    <section className="glass-panel stack">
      <h2 style={{ margin: 0 }}>Consistency rhythm</h2>
      <div className="grid-2">
        {cadence.map(block => (
          <div key={block.anchor} className="rhythm-card">
            <p style={{ margin: 0, fontWeight: 600 }}>{block.anchor}</p>
            <p style={{ margin: 0, color: "#475569" }}>{block.reminder}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RhythmPanel;
