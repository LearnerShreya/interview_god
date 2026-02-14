export default function Reports() {
  return (
    <div className="container">
      <h1>AI Generated Evaluation [cite: 103]</h1>
      
      <div className="report-header">
        <div className="score-circle">84%</div>
        <div>
          <h2>Candidate: John Doe</h2>
          <p>Status: <span className="pass">Highly Recommended</span></p>
        </div>
      </div>

      <div className="grid">
        <div className="section-card">
          <h3>Psychometric Indicators [cite: 111]</h3>
          <ul>
            <li>Confidence: 🟢 High</li>
            <li>Stress: 🟡 Moderate</li>
            <li>Enthusiasm: 🟢 High</li>
          </ul>
        </div>

        <div className="section-card">
          <h3>Anti-Cheating Proctoring [cite: 98, 108]</h3>
          <ul className="proctor-logs">
            <li>✅ Face Detected [cite: 100]</li>
            <li>⚠️ Tab Switch Detected (1 time) [cite: 99]</li>
            <li>✅ Audio Track: Consistent [cite: 101]</li>
          </ul>
        </div>
      </div>
      
      <div className="section-card">
        <h3>Interview Transcript & Audio [cite: 109, 110]</h3>
        <div className="transcript-box">
          <p><strong>AI:</strong> "Tell me about your experience with APIs."</p>
          <p><strong>Candidate:</strong> "I have worked with REST and GraphQL extensively..."</p>
        </div>
      </div>
    </div>
  );
}