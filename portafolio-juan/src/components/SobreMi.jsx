export default function SobreMi() {
  const pilares = [
    {
      titulo: "Seguridad Ofensiva",
      desc: "Análisis de vulnerabilidades, escaneo de puertos, pruebas de penetración y explotación ética de fallos en entornos controlados.",
      icono: "🎯",
    },
    {
      titulo: "Desarrollo Web Seguro",
      desc: "Construcción de aplicaciones web modernas aplicando estándares OWASP Top 10, autenticación robusta y sanitización de datos.",
      icono: "🛡️",
    },
    {
      titulo: "Redes y Sistemas Linux",
      desc: "Manejo fluido de entornos Unix/Linux, inspección de protocolos de red, scripting en Bash y automatización en Python.",
      icono: "🐧",
    },
  ];

  return (
    <section id="sobre-mi" className="portfolio-section" style={{ padding: "20px 60px" }}>
      <div className="section-card">
        <h2 className="section-title">Sobre Mí</h2>

        <p style={{ color: "#d1d5db", lineHeight: "1.8", fontSize: "15px", marginBottom: "16px" }}>
          Soy estudiante de <strong>Ingeniería Informática</strong> con una fuerte inclinación hacia la 
          ciberseguridad, la seguridad ofensiva y la ingeniería de software defensiva. Me motiva 
          comprender en profundidad cómo funcionan los sistemas para identificar vulnerabilidades antes de que puedan ser explotadas.
        </p>

        <p style={{ color: "#9ca3af", lineHeight: "1.8", fontSize: "15px", marginBottom: "28px" }}>
          En continuo aprendizaje a través de plataformas como TryHackMe, laboratorios locales y proyectos personales orientados a herramientas CLI y desarrollo Full Stack.
        </p>

        {/* Pilares / Áreas de Enfoque */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginTop: "16px",
          }}
        >
          {pilares.map((p) => (
            <div
              key={p.titulo}
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                border: "1px solid var(--borde)",
                borderRadius: "6px",
                padding: "16px",
                transition: "border-color 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--verde)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--borde)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>{p.icono}</div>
              <h3 style={{ color: "#ffffff", fontSize: "15px", fontWeight: "600", marginBottom: "6px" }}>
                {p.titulo}
              </h3>
              <p style={{ color: "#9ca3af", fontSize: "13px", lineHeight: "1.6" }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
