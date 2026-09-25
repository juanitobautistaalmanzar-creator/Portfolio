const techCategories = [
  {
    categoria: "Ciberseguridad & Redes",
    icono: "🛡️",
    skills: ["OWASP Top 10", "Linux (Debian/Kali)", "Nmap", "Wireshark", "Burp Suite", "Redes TCP/IP", "Seguridad Ofensiva"],
  },
  {
    categoria: "Desarrollo & Backend",
    icono: "⚙️",
    skills: ["Python", "JavaScript (Node.js)", "Express", "REST APIs", "SQL / PostgreSQL", "Autenticación JWT / bcrypt"],
  },
  {
    categoria: "Frontend & Herramientas",
    icono: "💻",
    skills: ["React 19", "Vite", "Git & GitHub", "Docker básico", "Bash Scripting", "HTML5 & CSS3"],
  },
];

export default function Tecnologias() {
  return (
    <section id="tecnologias" className="portfolio-section" style={{ padding: "20px 60px" }}>
      <div className="section-card">
        <h2 className="section-title">Habilidades y Tecnologías</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {techCategories.map((cat) => (
            <div
              key={cat.categoria}
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                border: "1px solid var(--borde)",
                borderRadius: "8px",
                padding: "20px",
                transition: "border-color 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--verde)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--borde)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <span style={{ fontSize: "20px" }}>{cat.icono}</span>
                <h3 style={{ color: "#ffffff", fontSize: "15px", fontWeight: "600" }}>
                  {cat.categoria}
                </h3>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      backgroundColor: "rgba(26, 58, 26, 0.4)",
                      border: "1px solid rgba(74, 222, 128, 0.2)",
                      color: "#e0e0e0",
                      fontFamily: "monospace",
                    }}
                  >
                    {skill}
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
