const proyectos = [
  "Sistema de vulnerabilidades web",
  "Dashboard de seguridad"
];

export default function EnDesarrollo() {
  return (
    <section className="portfolio-section" style={{ padding: "20px 60px" }}>
      <div style={{
        border: "1px solid var(--borde)",
        borderRadius: "8px",
        padding: "28px 32px",
        backgroundColor: "rgba(13, 26, 13, 0.7)",
        backdropFilter: "blur(4px)"
      }}>
        <h2 style={{
          color: "var(--verde)",
          fontSize: "18px",
          marginBottom: "20px",
          fontWeight: "600"
        }}>
          Proyectos en Desarrollo
        </h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {proyectos.map((p) => (
            <li key={p} style={{
              color: "#c0c0c0",
              fontSize: "15px",
              marginBottom: "12px",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}>
              <span style={{ color: "#555" }}>–</span>
              {p}
              <span style={{
                color: "var(--verde)",
                fontSize: "12px",
                marginLeft: "6px"
              }}>
                (En progreso)
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
