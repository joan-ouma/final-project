const ScoreDial = ({ label, value }) => {
  const percentage = Math.round(value * 100);
  const gradient = `conic-gradient(#10b981 ${percentage * 3.6}deg, #e2e8f0 0deg)`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
      <div
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          background: gradient,
          display: "grid",
          placeItems: "center",
          fontWeight: 600,
          color: "#0f172a"
        }}
        aria-label={`${label} score ${percentage}%`}
      >
        {percentage}%
      </div>
      <span style={{ fontSize: "0.9rem", color: "#475569" }}>{label}</span>
    </div>
  );
};

export default ScoreDial;
