import { useState } from "react";

export default function Contacto() {
  const [formData, setFormData] = useState({ nombre: "", email: "", mensaje: "" });
  const [copiado, setCopiado] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState("");

  const emailDestino = "juanitobautistaalmanzar@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailDestino);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.email || !formData.mensaje) {
      setMensajeEstado("[!] Por favor completa todos los campos requeridos.");
      return;
    }

    setMensajeEstado("[*] Procesando mensaje y abriendo cliente de correo...");

    const subject = encodeURIComponent(`Contacto Portafolio - ${formData.nombre}`);
    const body = encodeURIComponent(
      `Hola Juan,\n\nSoy ${formData.nombre} (${formData.email}).\n\nMensaje:\n${formData.mensaje}\n`
    );

    window.location.href = `mailto:${emailDestino}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setMensajeEstado("[✓] ¡Solicitud generada con éxito! Revisa tu gestor de correo.");
      setFormData({ nombre: "", email: "", mensaje: "" });
    }, 1000);
  };

  return (
    <section id="contacto" className="portfolio-section contact-section" style={{ padding: "30px 20px 60px" }}>
      <div
        className="section-card"
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "44px 40px",
        }}
      >
        {/* Encabezado limpio y espacioso */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2
            className="section-title"
            style={{
              justifyContent: "center",
              fontSize: "1.45rem",
              marginBottom: "12px",
            }}
          >
            Iniciemos una Conversación
          </h2>
          <p
            style={{
              color: "#9ca3af",
              fontSize: "15px",
              lineHeight: "1.7",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            ¿Tienes una propuesta, un proyecto en mente o buscas un perfil enfocado en 
            ciberseguridad y desarrollo web? Puedes contactarme directamente o enviarme un mensaje.
          </p>
        </div>

        {/* Canales de acceso rápido (Pills/Badges sin cajas pesadas) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "36px",
          }}
        >
          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn-cyber-primary"
            style={{ padding: "10px 18px", fontSize: "13px" }}
          >
            <span>{copiado ? "✓ ¡Copiado al portapapeles!" : `✉ ${emailDestino}`}</span>
            {!copiado && (
              <span style={{ fontSize: "11px", opacity: 0.75, fontFamily: "monospace" }}>
                [Copiar]
              </span>
            )}
          </button>

          <a
            href="https://github.com/juanitobautistaalmanzar-creator"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber-secondary"
            style={{ padding: "10px 18px", fontSize: "13px" }}
          >
            <span>🐙 GitHub</span>
            <span style={{ fontSize: "11px", opacity: 0.7 }}>↗</span>
          </a>

          <a
            href="https://linkedin.com/in/juanalmanzar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber-secondary"
            style={{ padding: "10px 18px", fontSize: "13px" }}
          >
            <span>💼 LinkedIn</span>
            <span style={{ fontSize: "11px", opacity: 0.7 }}>↗</span>
          </a>
        </div>

        {/* Separador sutil */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--borde)" }} />
          <span
            style={{
              color: "#6b7280",
              fontSize: "12px",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            o escribe un mensaje directo
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "var(--borde)" }} />
        </div>

        {/* Formulario integrado y espacioso */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            className="contact-form-row"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            <div>
              <label
                htmlFor="nombre"
                style={{
                  display: "block",
                  color: "#d1d5db",
                  fontSize: "13px",
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                Tu Nombre *
              </label>
              <input
                id="nombre"
                type="text"
                required
                placeholder="Ej. Alex Rivera"
                className="cyber-input"
                style={{ padding: "12px 16px" }}
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                style={{
                  display: "block",
                  color: "#d1d5db",
                  fontSize: "13px",
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                Tu Correo Electrónico *
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="alex@ejemplo.com"
                className="cyber-input"
                style={{ padding: "12px 16px" }}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="mensaje"
              style={{
                display: "block",
                color: "#d1d5db",
                fontSize: "13px",
                marginBottom: "8px",
                fontWeight: "500",
              }}
            >
              Mensaje o Consulta *
            </label>
            <textarea
              id="mensaje"
              rows={5}
              required
              placeholder="Cuéntame sobre tu proyecto, propuesta o consulta técnica..."
              className="cyber-input"
              style={{
                padding: "14px 16px",
                resize: "vertical",
                minHeight: "120px",
              }}
              value={formData.mensaje}
              onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "8px" }}>
            <button
              type="submit"
              className="btn-cyber-primary"
              style={{
                padding: "13px 36px",
                fontSize: "15px",
                minWidth: "240px",
              }}
            >
              <span>Enviar Mensaje</span>
              <span>→</span>
            </button>
          </div>

          {mensajeEstado && (
            <div
              style={{
                marginTop: "10px",
                padding: "12px 18px",
                borderRadius: "6px",
                backgroundColor: "rgba(22, 101, 52, 0.25)",
                border: "1px solid var(--borde)",
                color: "var(--verde)",
                fontSize: "13px",
                fontFamily: "monospace",
                textAlign: "center",
              }}
            >
              {mensajeEstado}
            </div>
          )}
        </form>
      </div>

      {/* Terminal Footer */}
      <footer
        style={{
          maxWidth: "760px",
          margin: "40px auto 0",
          textAlign: "center",
          paddingTop: "24px",
          borderTop: "1px solid rgba(26, 58, 26, 0.4)",
          color: "#6b7280",
          fontSize: "12px",
          fontFamily: "monospace",
        }}
      >
        <span>[🔒] Juan Almanzar • Seguridad Ofensiva &amp; Desarrollo Web Seguro • {new Date().getFullYear()}</span>
      </footer>

      {/* Responsive layout helper */}
      <style>{`
        @media (max-width: 640px) {
          .contact-form-row {
            grid-template-columns: 1fr !important;
          }
          .section-card {
            padding: 30px 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
