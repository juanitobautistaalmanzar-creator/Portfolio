export default function Hero() {
  return (
    <section id="inicio" className="hero" style={{
      minHeight: "90vh",
      display: "flex",
      alignItems: "center",
      padding: "0 60px"
    }}>
      <div>
        <h1 style={{
          fontSize: "64px",
          fontWeight: "bold",
          color: "#ffffff",
          marginBottom: "12px",
          letterSpacing: "-1px"
        }}>
          Juan Almanzar
        </h1>

        <p style={{
          fontSize: "20px",
          color: "var(--verde)",
          marginBottom: "16px",
          fontWeight: "600"
        }}>
          Estudiante de Ingeniería Informatica | Ciberseguridad y Desarrollo web
        </p>

        <p style={{
          fontSize: "16px",
          color: "#a0a0a0",
          marginBottom: "36px",
          maxWidth: "500px"
        }}>
          Apasionado por la seguridad ofensiva y el desarrollo seguro de aplicaciones.
        </p>

        <div className="hero-actions" style={{ display: "flex", gap: "16px" }}>
          <a href="#proyectos" style={{
            padding: "12px 24px",
            border: "1px solid var(--verde)",
            color: "var(--verde)",
            textDecoration: "none",
            fontSize: "15px",
            backgroundColor: "transparent",
            cursor: "pointer"
          }}>
            Ver Proyectos
          </a>

          <a href="/cv.pdf" download style={{
            padding: "12px 24px",
            border: "1px solid #555",
            color: "#e0e0e0",
            textDecoration: "none",
            fontSize: "15px",
            backgroundColor: "transparent",
            cursor: "pointer"
          }}>
            Descargar CV
          </a>
        </div>
      </div>
    </section>
  );
}
