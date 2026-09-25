import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MatrixBackground from "./MatrixBackground";
import Navbar from "./Navbar";
import { getPostBySlug } from "../data/posts";

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [copiado, setCopiado] = useState(false);

  const post = getPostBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) {
      document.title = `${post.titulo} | Juan Almanzar`;
    }
    return () => {
      document.title = "Juan Almanzar | Ciberseguridad y Desarrollo Web";
    };
  }, [post]);

  const handleCopiarEnlace = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  if (!post) {
    return (
      <div>
        <MatrixBackground />
        <Navbar />
        <div className="not-found" style={{ padding: "80px 20px", textAlign: "center" }}>
          <p style={{ color: "var(--verde)", fontSize: "18px", marginBottom: "16px" }}>
            [!] Error 404: Artículo no encontrado.
          </p>
          <button
            onClick={() => navigate("/")}
            className="btn-cyber-primary"
          >
            ← Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <MatrixBackground />
      <Navbar />

      <article
        className="blog-post"
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "48px 40px 80px",
        }}
      >
        {/* Barra superior de navegación del artículo */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "36px",
          }}
        >
          <button
            onClick={() => navigate("/")}
            className="btn-cyber-secondary"
            style={{ padding: "8px 16px", fontSize: "13px" }}
          >
            ← Volver al portafolio
          </button>

          <button
            onClick={handleCopiarEnlace}
            className="btn-cyber-secondary"
            style={{ padding: "8px 16px", fontSize: "13px" }}
          >
            {copiado ? "✓ Enlace copiado" : "🔗 Compartir"}
          </button>
        </div>

        {/* Metadatos del post */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
          <span className="tag-pill">{post.categoria}</span>
          <span style={{ color: "#6b7280", fontSize: "13px" }}>•</span>
          <span style={{ color: "var(--verde)", fontSize: "13px", fontFamily: "monospace" }}>
            {post.fecha}
          </span>
          <span style={{ color: "#6b7280", fontSize: "13px" }}>•</span>
          <span style={{ color: "#9ca3af", fontSize: "13px", fontFamily: "monospace" }}>
            ⏱ {post.tiempoLectura} de lectura
          </span>
        </div>

        {/* Título Principal */}
        <h1
          style={{
            color: "#ffffff",
            fontSize: "36px",
            fontWeight: "bold",
            marginBottom: "28px",
            lineHeight: "1.3",
            letterSpacing: "-0.5px",
          }}
        >
          {post.titulo}
        </h1>

        {/* Resumen */}
        <p
          style={{
            color: "#d1d5db",
            fontSize: "16px",
            lineHeight: "1.8",
            marginBottom: "36px",
            borderLeft: "3px solid var(--verde)",
            paddingLeft: "16px",
            fontStyle: "italic",
            backgroundColor: "rgba(74, 222, 128, 0.03)",
            padding: "14px 18px",
            borderRadius: "0 6px 6px 0",
          }}
        >
          {post.descripcion}
        </p>

        {/* Contenido */}
        <div
          style={{
            borderTop: "1px solid var(--borde)",
            paddingTop: "32px",
          }}
        >
          {post.contenido.map((seccion) => (
            <div key={seccion.subtitulo} style={{ marginBottom: "36px" }}>
              <h2
                style={{
                  color: "var(--verde)",
                  fontSize: "19px",
                  marginBottom: "14px",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>&gt;</span> {seccion.subtitulo}
              </h2>
              <p
                style={{
                  color: "#d1d5db",
                  fontSize: "15px",
                  lineHeight: "1.9",
                  whiteSpace: "pre-line",
                }}
              >
                {seccion.texto}
              </p>
            </div>
          ))}
        </div>

        {/* Footer del Post */}
        <div
          style={{
            marginTop: "48px",
            padding: "24px",
            border: "1px solid var(--borde)",
            borderRadius: "8px",
            backgroundColor: "rgba(13, 26, 13, 0.5)",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#9ca3af", fontSize: "14px", marginBottom: "16px" }}>
            ¿Tienes dudas o te interesa colaborar en un proyecto de seguridad?
          </p>
          <button
            onClick={() => {
              navigate("/");
              setTimeout(() => {
                const el = document.getElementById("contacto");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="btn-cyber-primary"
          >
            Hablemos por Contacto →
          </button>
        </div>
      </article>
    </div>
  );
}
