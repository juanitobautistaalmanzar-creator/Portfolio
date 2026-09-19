export default function SobreMi() {
  return (
    <section id="sobre-mi" className="portfolio-section" style={{
      padding: "20px 60px"
    }}>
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
          marginBottom: "16px",
          fontWeight: "600"
        }}>
          Sobre Mi
        </h2>

        <p style={{ color: "#c0c0c0", lineHeight: "1.7", fontSize: "15px" }}>
          Soy estudiante de ingeniería informática enfocado en ciberseguridad y desarrollo web.
        </p>
        <p style={{ color: "#c0c0c0", lineHeight: "1.7", fontSize: "15px", marginTop: "8px" }}>
          Apasionado por el análisis de vulnerabilidades y el desarrollo seguro de aplicaciones.
        </p>
      </div>
    </section>
  );
}
