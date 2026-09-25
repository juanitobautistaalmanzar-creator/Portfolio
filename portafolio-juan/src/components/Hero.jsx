export default function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      style={{
        minHeight: "88vh",
        display: "flex",
        alignItems: "center",
        padding: "0 60px",
      }}
    >
      <div style={{ maxWidth: "750px" }}>
        {/* Terminal Header Prompt */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "4px 12px",
            borderRadius: "4px",
            backgroundColor: "rgba(22, 101, 52, 0.25)",
            border: "1px solid var(--borde)",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "var(--verde)",
              boxShadow: "0 0 8px var(--verde)",
            }}
          />
          <span style={{ color: "var(--verde)", fontSize: "13px", fontFamily: "monospace" }}>
            juan@security-node:~$ ./whoami.sh
          </span>
        </div>

        <h1
          style={{
            fontSize: "58px",
            fontWeight: "bold",
            color: "#ffffff",
            marginBottom: "14px",
            letterSpacing: "-1.5px",
            lineHeight: 1.1,
          }}
        >
          Juan Almanzar
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "var(--verde)",
            marginBottom: "18px",
            fontWeight: "600",
          }}
        >
          Estudiante de Ingeniería Informática | Ciberseguridad &amp; Desarrollo Web
        </p>

        <p
          style={{
            fontSize: "16px",
            color: "#a0a0a0",
            marginBottom: "32px",
            maxWidth: "580px",
            lineHeight: "1.7",
          }}
        >
          Enfocado en la seguridad ofensiva, análisis de vulnerabilidades y desarrollo de soluciones web resilientes y seguras.
        </p>

        {/* Action buttons */}
        <div className="hero-actions" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a href="#proyectos" className="btn-cyber-primary">
            <span>Explorar Proyectos</span>
            <span>→</span>
          </a>

          <a href="/cv.pdf" download className="btn-cyber-secondary">
            <span>📄 Descargar CV</span>
          </a>

          <a href="#contacto" className="btn-cyber-secondary">
            <span>✉ Contactar</span>
          </a>
        </div>
      </div>
    </section>
  );
}
