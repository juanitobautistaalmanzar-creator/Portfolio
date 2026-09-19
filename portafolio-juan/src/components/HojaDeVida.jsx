export default function HojaDeVida() {
  return (
    <section id="cv" className="portfolio-section" style={{ padding: "20px 60px" }}>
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
          marginBottom: "24px",
          fontWeight: "600"
        }}>
          Hoja de Vida
        </h2>

        <div className="cv-actions" style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
          <a href="/cv.pdf" download style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px 32px",
            border: "1px solid var(--verde)",
            borderRadius: "6px",
            color: "var(--verde)",
            textDecoration: "none",
            fontSize: "15px",
            backgroundColor: "rgba(74, 222, 128, 0.05)"
          }}>
            📄 Descargar CV
          </a>

          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px 32px",
            border: "1px solid var(--verde)",
            borderRadius: "6px",
            color: "var(--verde)",
            textDecoration: "none",
            fontSize: "15px",
            backgroundColor: "rgba(74, 222, 128, 0.05)"
          }}>
            📋 Ver CV
          </a>
        </div>
      </div>
    </section>
  );
}
