const proyectos = [
  {
    titulo: "Escáner de Puertos (Port Scanner)",
    categoria: "Seguridad en Redes",
    descripcion:
      "Herramienta CLI multihilo para escanear y auditar puertos abiertos, detección de banners y análisis de conectividad en redes locales y remotas.",
    tags: ["Python", "Sockets", "Networking", "Multithreading"],
    github: "https://github.com/juanitobautistaalmanzar-creator/CYBERSAFE",
    demo: null,
  },
  {
    titulo: "Web Vulnerable Practice App",
    categoria: "Seguridad Web",
    descripcion:
      "Laboratorio de pruebas con fallos intencionales (SQLi, XSS, CSRF, IDOR) diseñado para practicar auditorías de seguridad y aprender técnicas de mitigación.",
    tags: ["Node.js", "Express", "OWASP Top 10", "Seguridad Web"],
    github: "https://github.com/juanitobautistaalmanzar-creator",
    demo: null,
  },
  {
    titulo: "Password Security & Cracker",
    categoria: "Criptografía & Auth",
    descripcion:
      "Script en línea de comandos para el análisis de robustez de hashes (MD5, SHA256), simulación de ataques por diccionario y verificación de entropía de credenciales.",
    tags: ["Python", "Hashing", "Criptografía", "CLI"],
    github: "https://github.com/juanitobautistaalmanzar-creator",
    demo: null,
  },
];

export default function Proyectos() {
  return (
    <section id="proyectos" className="portfolio-section" style={{ padding: "20px 60px" }}>
      <div className="section-card">
        <h2 className="section-title">Proyectos Destacados</h2>

        <div
          className="card-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {proyectos.map((p) => (
            <div
              key={p.titulo}
              style={{
                border: "1px solid var(--borde)",
                borderRadius: "8px",
                padding: "20px",
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--verde)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.6), 0 0 12px var(--verde-glow)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--borde)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div>
                {/* Terminal Card Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                    borderBottom: "1px solid rgba(26, 58, 26, 0.4)",
                    paddingBottom: "8px",
                  }}
                >
                  <div style={{ display: "flex", gap: "6px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#ef4444" }} />
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#eab308" }} />
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#22c55e" }} />
                  </div>
                  <span style={{ fontSize: "11px", color: "var(--verde)", fontFamily: "monospace" }}>
                    {p.categoria}
                  </span>
                </div>

                <h3
                  style={{
                    color: "#ffffff",
                    fontSize: "16px",
                    marginBottom: "10px",
                    fontWeight: "bold",
                  }}
                >
                  {p.titulo}
                </h3>

                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "13px",
                    marginBottom: "16px",
                    lineHeight: "1.6",
                  }}
                >
                  {p.descripcion}
                </p>

                {/* Tags */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginBottom: "20px",
                  }}
                >
                  {p.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "auto" }}>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-primary"
                  style={{ padding: "6px 14px", fontSize: "12px" }}
                >
                  <span>⌥ Ver en GitHub</span>
                </a>
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyber-secondary"
                    style={{ padding: "6px 14px", fontSize: "12px" }}
                  >
                    <span>Demo ↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
