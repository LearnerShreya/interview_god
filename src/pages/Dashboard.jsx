import { useState } from "react";

export default function Dashboard() {
  const [jd, setJd] = useState("");
  const [skills, setSkills] = useState(["React", "Node.js", "SQL"]);
  const [candidates, setCandidates] = useState([]);

  const handleBulkImport = () => {
    // Simulating Excel Import
    const mockData = [
      { name: "John Doe", email: "john@example.com", source: "LinkedIn" },
      { name: "Jane Smith", email: "jane@example.com", source: "Naukri" }
    ];
    setCandidates(mockData);
  };

  return (
    <div className="container">
      <h1>Hiring Dashboard</h1>
      <div className="section-card">
        <h3>1. Create Hiring Group & Paste JD</h3>
        <textarea 
          className="jd-input"
          placeholder="Paste JD to auto-extract skills..."
          onChange={(e) => setJd(e.target.value)}
        />
        <div className="tag-container">
          {skills.map(s => <span key={s} className="skill-tag">{s} ×</span>)}
        </div>
      </div>

      <div className="section-card">
        <h3>2. Candidate Management</h3>
        <div className="button-group">
          <button onClick={() => alert('Manual Entry')}>Add Candidate</button>
          <button className="secondary" onClick={handleBulkImport}>Excel Bulk Import</button>
        </div>
        <table className="candidate-table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Source</th><th>Status</th></tr>
          </thead>
          <tbody>
            {candidates.map((c, i) => (
              <tr key={i}><td>{c.name}</td><td>{c.email}</td><td>{c.source}</td><td>Ready</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}