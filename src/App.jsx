import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Rounds from "./pages/Rounds";
import Reports from "./pages/Reports";

export default function App() {
  const [active, setActive] = useState("Dashboard");
  // Shared state to make the app "Functional"
  const [hiringGroup, setHiringGroup] = useState({ name: "", skills: [] });
  const [candidates, setCandidates] = useState([]);

  const renderPage = () => {
    switch(active) {
      case "Dashboard": 
        return <Dashboard setGlobalGroup={setHiringGroup} setGlobalCandidates={setCandidates} />;
      case "Rounds": 
        return <Rounds skills={hiringGroup.skills} />;
      case "Reports": 
        return <Reports candidates={candidates} />;
      default: 
        return <Dashboard />;
    }
  };

  return (
    <div style={{ display: "flex", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      <Sidebar active={active} setActive={setActive} />
      <div style={{ flex: 1, padding: "40px", overflowY: "auto" }}>
        {renderPage()}
      </div>
    </div>
  );
}