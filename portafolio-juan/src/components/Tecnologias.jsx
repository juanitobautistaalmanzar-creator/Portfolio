const techs = [
  {
    icono: "JS",
    nombre: "JavaScript | Python",
    color: "#f7df1e"
  },
  {
    icono: "⚛",
    nombre: "React | Node.js",
    color: "#61dafb"
  },
  {
    icono: "🐧",
    nombre: "Linux | OWASP | Redes",
    color: "#ffffff"
  }
];

export default function Tecnologias() {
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
          marginBottom: "24px",
          fontWeight: "600"
        }}>
          Tecnologias
        </h2>

        <div style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap"
        }}>
          {techs.map((t) => (
            <div key={t.nombre} style={{
              display: "flex",
              alignItems: "center",
              gap: "12px"
            }}>
              <span style={{
                fontSize: "28px",
                color: t.color,
                fontWeight: "bold",
                minWidth: "36px",
                textAlign: "center"
              }}>
                {t.icono}
              </span>
              <span style={{
                color: "#c0c0c0",
                fontSize: "15px"
              }}>
                {t.nombre}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
