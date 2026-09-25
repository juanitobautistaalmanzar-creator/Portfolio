import { Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function Blog() {
  return (
    <section id="blog" className="portfolio-section" style={{ padding: "20px 60px" }}>
      <div className="section-card">
        <h2 className="section-title">Blog y Artículos de Seguridad</h2>

        <div
          className="card-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              aria-label={`Leer artículo: ${post.titulo}`}
              style={{
                border: "1px solid var(--borde)",
                borderRadius: "8px",
                overflow: "hidden",
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                cursor: "pointer",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--verde)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(0, 0, 0, 0.6), 0 0 12px var(--verde-glow)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--borde)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div>
                <div
                  style={{
                    height: "110px",
                    backgroundColor: "rgba(13, 31, 13, 0.6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "38px",
                    borderBottom: "1px solid var(--borde)",
                  }}
                >
                  {post.icono}
                </div>

                <div style={{ padding: "16px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "8px",
                    }}
                  >
                    <span className="tag-pill" style={{ fontSize: "10px" }}>
                      {post.categoria}
                    </span>
                    <span style={{ color: "#6b7280", fontSize: "11px", fontFamily: "monospace" }}>
                      ⏱ {post.tiempoLectura}
                    </span>
                  </div>

                  <h3
                    style={{
                      color: "#f3f4f6",
                      fontSize: "15px",
                      fontWeight: "bold",
                      marginBottom: "8px",
                      lineHeight: "1.4",
                    }}
                  >
                    {post.titulo}
                  </h3>

                  <p
                    style={{
                      color: "#9ca3af",
                      fontSize: "12px",
                      lineHeight: "1.6",
                    }}
                  >
                    {post.descripcion}
                  </p>
                </div>
              </div>

              <div
                style={{
                  padding: "12px 16px",
                  borderTop: "1px solid rgba(26, 58, 26, 0.4)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ color: "var(--verde)", fontSize: "12px", fontWeight: "600" }}>
                  Leer artículo →
                </span>
                <span style={{ color: "#6b7280", fontSize: "11px" }}>{post.fecha}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
