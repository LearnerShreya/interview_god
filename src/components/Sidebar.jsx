export default function Sidebar({ active, setActive }) {
  const menu = ["Dashboard", "Rounds", "Reports"];

  return (
    <div style={{
      width: "240px",
      background: "#0f172a",
      color: "white",
      padding: "20px",
      height: "100vh"
    }}>
      <h2 style={{ marginBottom: "30px" }}>InterviewGod</h2>

      {menu.map(item => (
        <div
          key={item}
          onClick={() => setActive(item)}
          style={{
            padding: "12px",
            marginBottom: "10px",
            cursor: "pointer",
            borderRadius: "8px",
            background: active === item ? "#1e293b" : "transparent"
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}
