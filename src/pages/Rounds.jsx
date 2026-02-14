export default function Reports() {
  const proctoringEvents = [
    { time: "02:15", event: "Tab Switched", status: "Critical", icon: "🚫" },
    { time: "05:40", event: "Multiple Faces Detected", status: "Warning", icon: "👥" },
    { time: "10:20", event: "Mobile Phone Detected", status: "Critical", icon: "📱" }
  ];

  return (
    <div className="container">
      <div className="header-flex">
        <h1>AI Evaluation Insights</h1>
        <button className="export-btn">Download PDF Report</button>
      </div>

      <div className="grid-3">
        <div className="stat-card">
          <h3>Psychometric Score</h3>
          <div className="progress-bar"><div className="fill" style={{width: '75%'}}></div></div>
          <p>Confidence: High [cite: 111]</p>
        </div>
        <div className="stat-card">
          <h3>Technical Proficiency</h3>
          <div className="progress-bar"><div className="fill" style={{width: '92%', backgroundColor: '#10b981'}}></div></div>
          <p>Expert in React/Node [cite: 106]</p>
        </div>
        <div className="stat-card">
          <h3>Integrity Score</h3>
          <div className="progress-bar"><div className="fill" style={{width: '40%', backgroundColor: '#ef4444'}}></div></div>
          <p>3 Violations Detected [cite: 108]</p>
        </div>
      </div>

      <div className="section-card">
        <h3>Proctoring Log (Anti-Cheating System)</h3>
        <div className="log-timeline">
          {proctoringEvents.map((e, i) => (
            <div key={i} className={`log-item ${e.status.toLowerCase()}`}>
              <span>{e.icon} <strong>{e.time}</strong> - {e.event}</span>
              <span className="badge">{e.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}