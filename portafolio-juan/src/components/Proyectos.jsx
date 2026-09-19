const proyectos = [
  {
    titulo: "Escáner de Puertos",
    descripcion: "Herramienta para explorar puertos abiertos en hosts y rangos de red.",
    github: "https://github.com/juanitobautistaalmanzar-creator/CYBERSAFE"
  },
  {
    titulo: "Web Vulnerable App",
    descripcion: "Aplicación de práctica para entender y prevenir vulnerabilidades web comunes.",
    github: "https://github.com/juanitobautistaalmanzar-creator"
  },
  {
    titulo: "Password Cracker",
    descripcion: "Proyecto de línea de comandos para estudiar la seguridad de contraseñas.",
    github: "https://github.com/juanitobautistaalmanzar-creator"
  }
];

export default function Proyectos() {
  return (
    <section id="proyectos" className="portfolio-section" style={{ padding: "20px 60px" }}>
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
          Proyectos Terminados
        </h2>

        <div className="card-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}>
          {proyectos.map((p) => (
            <div key={p.titulo} style={{
              border: "1px solid var(--borde)",
              borderRadius: "6px",
              padding: "20px",
              backgroundColor: "rgba(0,0,0,0.3)"
            }}>
              <h3 style={{
                color: "#ffffff",
                fontSize: "16px",
                marginBottom: "10px",
                fontWeight: "bold"
              }}>
                {p.titulo}
              </h3>

              <p style={{
                color: "#888",
                fontSize: "13px",
                marginBottom: "16px",
                lineHeight: "1.6"
              }}>
                {p.descripcion}
              </p>

              <div style={{ display: "flex", gap: "10px" }}>
              <a href={p.github} target="_blank" rel="noopener noreferrer" style={{
                  padding: "7px 16px",
                  border: "1px solid var(--verde)",
                  color: "var(--verde)",
                  textDecoration: "none",
                  fontSize: "13px",
                  borderRadius: "4px"
                }}>
                  Ver en Github
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" style={{
                    padding: "7px 16px",
                    border: "1px solid #555",
                    color: "#e0e0e0",
                    textDecoration: "none",
                    fontSize: "13px",
                    borderRadius: "4px"
                  }}>
                    Demo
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
