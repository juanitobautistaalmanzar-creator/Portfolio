const proyectosEnProgreso = [
  {
    nombre: "Plataforma de Auditoría & Análisis de Vulnerabilidades Web",
    descripcion: "Dashboard automatizado para pruebas de seguridad pasivas, escaneo de cabeceras HTTP inseguras y detección de librerías vulnerables.",
    progreso: "70%",
    stack: ["Node.js", "Express", "Cheerio", "Docker"],
  },
  {
    nombre: "Security Operations Dashboard",
    descripcion: "Panel de monitorización para visualizar alertas de red, logs de intentos de intrusión y métricas de seguridad en tiempo real.",
    progreso: "45%",
    stack: ["React", "TailwindCSS", "WebSockets", "Python API"],
  },
];

export default function EnDesarrollo() {
  return (
    <section className="portfolio-section" style={{ padding: "20px 60px" }}>
      <div className="section-card">
        <h2 className="section-title">En Desarrollo Activo</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {proyectosEnProgreso.map((p) => (
            <div
              key={p.nombre}
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                border: "1px solid var(--borde)",
                borderRadius: "6px",
                padding: "18px 22px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ color: "var(--verde)", fontSize: "16px" }}>⚡</span>
                  <h3 style={{ color: "#ffffff", fontSize: "15px", fontWeight: "600" }}>
                    {p.nombre}
                  </h3>
                </div>
                <span
                  style={{
                    color: "var(--verde)",
                    fontSize: "12px",
                    fontWeight: "bold",
                    fontFamily: "monospace",
                    border: "1px solid rgba(74, 222, 128, 0.3)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    backgroundColor: "rgba(74, 222, 128, 0.08)",
                  }}
                >
                  {p.progreso} completado
                </span>
              </div>

              <p style={{ color: "#9ca3af", fontSize: "13px", lineHeight: "1.6", marginBottom: "12px" }}>
                {p.descripcion}
              </p>

              {/* Progress bar */}
              <div
                style={{
                  height: "6px",
                  width: "100%",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "3px",
                  overflow: "hidden",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: p.progreso,
                    backgroundColor: "var(--verde)",
                    borderRadius: "3px",
                    boxShadow: "0 0 8px var(--verde)",
                  }}
                />
              </div>

              {/* Stack */}
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {p.stack.map((s) => (
                  <span key={s} className="tag-pill" style={{ fontSize: "10px" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
