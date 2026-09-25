export default function HojaDeVida() {
  const puntosClave = [
    { label: "Educación", valor: "Estudiante de Ingeniería Informática" },
    { label: "Especialización", valor: "Ciberseguridad Ofensiva & Desarrollo Web" },
    { label: "Idiomas", valor: "Español (Nativo) | Inglés (Técnico)" },
    { label: "Disponibilidad", valor: "Prácticas, Pasantías & Proyectos" },
  ];

  return (
    <section id="cv" className="portfolio-section" style={{ padding: "20px 60px" }}>
      <div className="section-card">
        <h2 className="section-title">Currículum Vitae (CV)</h2>

        {/* Resumen rápido */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "14px",
            marginBottom: "28px",
          }}
        >
          {puntosClave.map((item) => (
            <div
              key={item.label}
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.3)",
                border: "1px solid var(--borde)",
                borderRadius: "6px",
                padding: "14px 16px",
              }}
            >
              <div style={{ color: "var(--verde)", fontSize: "12px", fontFamily: "monospace", marginBottom: "4px" }}>
                {item.label}
              </div>
              <div style={{ color: "#f3f4f6", fontSize: "14px", fontWeight: "500" }}>
                {item.valor}
              </div>
            </div>
          ))}
        </div>

        {/* Botones de acción */}
        <div
          className="cv-actions"
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            paddingTop: "8px",
          }}
        >
          <a href="/cv.pdf" download className="btn-cyber-primary" style={{ padding: "12px 28px" }}>
            <span>📄 Descargar CV en PDF</span>
          </a>

          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber-secondary"
            style={{ padding: "12px 28px" }}
          >
            <span>👁️ Visualizar en el Navegador</span>
          </a>
        </div>
      </div>
    </section>
  );
}
