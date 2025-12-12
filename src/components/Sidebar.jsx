function Sidebar({ selected, onSelect }) {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#1e293b",
      color: "white",
      padding: "1.5rem",
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      boxShadow: "2px 0 8px rgba(0,0,0,0.15)"
    }}>
      <h2 style={{ marginBottom: "1rem" }}>Menu</h2>

      <button
        onClick={() => onSelect("post")}
        style={{
          padding: "0.8rem",
          background: selected === "post" ? "#6366f1" : "#334155",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "500"
        }}
      >
        Post Job
      </button>

      <button
        onClick={() => onSelect("list")}
        style={{
          padding: "0.8rem",
          background: selected === "list" ? "#6366f1" : "#334155",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "500"
        }}
      >
        View Job List
      </button>
    </div>
  );
}

export default Sidebar;
