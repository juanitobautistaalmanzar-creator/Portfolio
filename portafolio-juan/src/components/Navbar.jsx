import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const links = [
  { label: "Inicio", id: "inicio" },
  { label: "Sobre Mí", id: "sobre-mi" },
  { label: "Proyectos", id: "proyectos" },
  { label: "Tecnologías", id: "tecnologias" },
  { label: "CV", id: "cv" },
  { label: "Blog", id: "blog" },
  { label: "Contacto", id: "contacto" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    if (!isHomePage) return;

    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-20% 0px -70% 0px", // Trigger when top 30% enters viewport
        threshold: 0,
      }
    );

    sections.forEach((s) => observer.observe(s));

    return () => {
      sections.forEach((s) => observer.unobserve(s));
    };
  }, [isHomePage]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (isHomePage) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setActiveSection(id);
      }
    } else {
      navigate(`/#${id}`);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <nav
      className="navbar"
      aria-label="Navegación principal"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 36px",
        borderBottom: "1px solid var(--borde)",
        position: "sticky",
        top: 0,
        backgroundColor: "rgba(10, 15, 10, 0.92)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        zIndex: 1000,
      }}
    >
      <div
        onClick={() => {
          if (isHomePage) {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            navigate("/");
          }
        }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <span style={{ color: "var(--verde)", fontSize: "18px", fontWeight: "bold" }}>
          &gt;_
        </span>
        <span style={{ fontWeight: "bold", fontSize: "16px", letterSpacing: "0.5px" }}>
          Juan Almanzar
        </span>
      </div>

      {/* Desktop Links */}
      <div
        className="navbar-desktop-links"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
        }}
      >
        {links.map((item) => {
          const isActive = isHomePage && activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              style={{
                color: isActive ? "var(--verde)" : "#a0a0a0",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: isActive ? "600" : "400",
                borderBottom: isActive ? "2px solid var(--verde)" : "2px solid transparent",
                paddingBottom: "4px",
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.color = "#a0a0a0";
              }}
            >
              {item.label}
            </a>
          );
        })}
      </div>

      {/* Mobile Hamburger Button */}
      <button
        type="button"
        aria-label="Abrir menú"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="mobile-menu-btn"
        style={{
          display: "none",
          background: "transparent",
          border: "1px solid var(--borde)",
          color: "var(--verde)",
          padding: "6px 12px",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        {mobileMenuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            backgroundColor: "rgba(10, 15, 10, 0.98)",
            borderBottom: "1px solid var(--borde)",
            display: "flex",
            flexDirection: "column",
            padding: "20px",
            gap: "16px",
            backdropFilter: "blur(12px)",
          }}
        >
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              style={{
                color: activeSection === item.id ? "var(--verde)" : "#d1d5db",
                textDecoration: "none",
                fontSize: "16px",
                padding: "8px 0",
                borderBottom: "1px solid rgba(26, 58, 26, 0.4)",
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      {/* Mobile view responsive toggle style */}
      <style>{`
        @media (max-width: 768px) {
          .navbar-desktop-links {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
