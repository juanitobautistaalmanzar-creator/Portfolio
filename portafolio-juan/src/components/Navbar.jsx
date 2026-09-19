export default function Navbar() {
  const links = ["Inicio", "Proyectos", "CV", "Contacto"];

  return (
    <nav className="navbar" aria-label="Navegación principal" style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 40px",
      borderBottom: "1px solid var(--borde)",
      position: "sticky",
      top: 0,
      backgroundColor: "rgba(10, 15, 10, 0.9)",
      backdropFilter: "blur(8px)",
      zIndex: 100
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ color: "var(--verde)", fontSize: "20px" }}>Menu</span>
        <span style={{ fontWeight: "bold", fontSize: "18px" }}>Juan Almanzar</span>
      </div>

      <div className="navbar-links" style={{ display: "flex", gap: "32px" }}>
        {links.map((item) => (
          <a
            key={item}
            href={"#" + item.toLowerCase()}
            style={{
              color: item === "Inicio" ? "var(--verde)" : "#e0e0e0",
              textDecoration: "none",
              fontSize: "15px",
              borderBottom: item === "Inicio" ? "2px solid var(--verde)" : "none",
              paddingBottom: "2px"
            }}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}
