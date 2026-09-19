const contactos = [
  {
    icono: "✉",
    label: "Email:",
    valor: "juanitobautistaalmanzar@gmail.com",
    href: "mailto:juanitobautistaalmanzar@gmail.com"
  },
  {
    icono: "🐙",
    label: "Github:",
    valor: "/juanalmanzar",
    href: "https://github.com/juanitobautistaalmanzar-creator"
  },
  {
    icono: "💼",
    label: "Linkedin:",
    valor: "/in/juanalmanzar",
    href: "https://linkedin.com/in/juanalmanzar"
  }
];

export default function Contacto() {
  return (
    <section id="contacto" className="portfolio-section contact-section" style={{ padding: "20px 60px 60px 60px" }}>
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
          Contacto
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {contactos.map((c) => (
            <div key={c.label} style={{
              display: "flex",
              alignItems: "center",
              gap: "14px"
            }}>
              <span style={{
                fontSize: "20px",
                width: "28px",
                textAlign: "center"
              }}>
                {c.icono}
              </span>
              <span style={{ color: "#888", fontSize: "15px" }}>
                {c.label}
              </span>
              <a href={c.href} style={{
                color: "#e0e0e0",
                textDecoration: "none",
                fontSize: "15px"
              }}>
                {c.valor}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
