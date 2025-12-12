function Navbar({ employerName }) {
  return (
    <nav style={{
      background: "#0f172a",
      color: "white",
      padding: "1rem 2rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
    }}>
      <h2 style={{ margin: 0 }}>{employerName}</h2>
      <p style={{ opacity: 0.9 }}><button style={{ backgroundColor: "red", color: "white" }}>
  LogOut
</button>
</p>
    </nav>
  );
}

export default Navbar;
