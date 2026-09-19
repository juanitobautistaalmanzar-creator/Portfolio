import { Link } from "react-router-dom";

const posts = [
  { titulo: "Qué es SQL Injection?", slug: "sql-injection", icono: "💉" },
  { titulo: "Cómo proteger tu login", slug: "proteger-login", icono: "🔐" },
  { titulo: "Consejos de ciberseguridad", slug: "consejos-ciberseguridad", icono: "🛡️" }
];

export default function Blog() {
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
          Blog de Seguridad
        </h2>

        <div className="card-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}>
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              aria-label={`Leer: ${post.titulo}`}
              style={{
                border: "1px solid var(--borde)",
                borderRadius: "6px",
                overflow: "hidden",
                backgroundColor: "rgba(0,0,0,0.3)",
                cursor: "pointer",
                textDecoration: "none",
                transition: "border-color 0.2s, transform 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--verde)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--borde)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{
                height: "120px",
                backgroundColor: "#0d1f0d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "40px",
                borderBottom: "1px solid var(--borde)"
              }}>
                {post.icono}
              </div>
              <div style={{ padding: "14px" }}>
                <p style={{
                  color: "#e0e0e0",
                  fontSize: "14px",
                  fontWeight: "bold",
                  fontStyle: "italic"
                }}>
                  {post.titulo}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
