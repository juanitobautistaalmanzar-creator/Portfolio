import { useParams, useNavigate } from "react-router-dom";
import MatrixBackground from "./MatrixBackground";
import Navbar from "./Navbar";

const posts = {
  "sql-injection": {
    titulo: "Qué es SQL Injection?",
    fecha: "Marzo 2026",
    contenido: [
      {
        subtitulo: "¿Qué es?",
        texto: "SQL Injection es uno de los ataques más comunes en aplicaciones web. Ocurre cuando un atacante inserta código SQL malicioso en un campo de entrada, engañando a la base de datos para que ejecute comandos no autorizados."
      },
      {
        subtitulo: "Ejemplo básico",
        texto: "Imagina un login que hace esta consulta: SELECT * FROM usuarios WHERE usuario='admin' AND password='1234'. Un atacante puede escribir en el campo de usuario: admin' -- y la consulta se convierte en: SELECT * FROM usuarios WHERE usuario='admin' -- AND password='...' ignorando la contraseña."
      },
      {
        subtitulo: "¿Cómo prevenirlo?",
        texto: "Usa consultas preparadas (prepared statements), valida y escapa los datos del usuario, y nunca construyas consultas SQL concatenando strings directamente. Frameworks como Sequelize o Prisma en Node.js te ayudan a evitar esto automáticamente."
      }
    ]
  },
  "proteger-login": {
    titulo: "Cómo proteger tu login",
    fecha: "Marzo 2026",
    contenido: [
      {
        subtitulo: "El problema",
        texto: "La mayoría de los ataques a aplicaciones web apuntan al sistema de autenticación. Un login mal implementado puede dar acceso total a un atacante en segundos."
      },
      {
        subtitulo: "Usa bcrypt para las contraseñas",
        texto: "Nunca guardes contraseñas en texto plano. Usa bcrypt para hashearlas antes de guardarlas en la base de datos. En Node.js: const hash = await bcrypt.hash(password, 10). Así aunque roben la base de datos, no podrán ver las contraseñas reales."
      },
      {
        subtitulo: "Agrega rate limiting",
        texto: "Limita los intentos de login fallidos. Con la librería express-rate-limit puedes bloquear una IP después de 5 intentos fallidos en 15 minutos. Esto previene ataques de fuerza bruta."
      },
      {
        subtitulo: "Implementa 2FA",
        texto: "La autenticación de dos factores añade una capa extra de seguridad. Aunque el atacante tenga la contraseña, necesita también acceso al teléfono del usuario para entrar."
      }
    ]
  },
  "consejos-ciberseguridad": {
    titulo: "Consejos de ciberseguridad",
    fecha: "Marzo 2026",
    contenido: [
      {
        subtitulo: "1. Mantén todo actualizado",
        texto: "La mayoría de los ataques exitosos explotan vulnerabilidades conocidas en software desactualizado. Actualiza tu sistema operativo, dependencias de Node.js y librerías regularmente."
      },
      {
        subtitulo: "2. Usa HTTPS siempre",
        texto: "Nunca envíes datos sensibles por HTTP. HTTPS cifra la comunicación entre el navegador y el servidor, protegiendo contraseñas y datos personales de ataques man-in-the-middle."
      },
      {
        subtitulo: "3. Principio de mínimo privilegio",
        texto: "Cada componente de tu aplicación debe tener solo los permisos que necesita. El usuario de base de datos de tu app no debería poder borrar tablas si solo necesita leer y escribir datos."
      },
      {
        subtitulo: "4. Valida en el servidor",
        texto: "Nunca confíes solo en la validación del frontend. Un atacante puede saltarse cualquier validación de JavaScript. Siempre valida y sanitiza los datos en el servidor."
      }
    ]
  }
};

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = posts[slug];

  if (!post) {
    return (
      <div className="not-found" style={{ padding: "60px", textAlign: "center" }}>
        <MatrixBackground />
        <Navbar />
        <p style={{ color: "var(--verde)", marginTop: "100px" }}>Post no encontrado.</p>
        <button onClick={() => navigate("/")} style={{
          marginTop: "20px",
          padding: "10px 24px",
          border: "1px solid var(--verde)",
          color: "var(--verde)",
          background: "transparent",
          cursor: "pointer",
          fontSize: "15px"
        }}>
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div>
      <MatrixBackground />
      <Navbar />

      <div className="blog-post" style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 60px 80px" }}>

        <button onClick={() => navigate("/")} style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 18px",
          border: "1px solid var(--borde)",
          color: "#888",
          background: "transparent",
          cursor: "pointer",
          fontSize: "14px",
          borderRadius: "4px",
          marginBottom: "40px"
        }}>
          ← Volver
        </button>

        <p style={{ color: "var(--verde)", fontSize: "13px", marginBottom: "10px" }}>
          {post.fecha}
        </p>

        <h1 style={{
          color: "#ffffff",
          fontSize: "36px",
          fontWeight: "bold",
          marginBottom: "40px",
          lineHeight: "1.3"
        }}>
          {post.titulo}
        </h1>

        <div style={{
          borderTop: "1px solid var(--borde)",
          paddingTop: "32px"
        }}>
          {post.contenido.map((seccion) => (
            <div key={seccion.subtitulo} style={{ marginBottom: "32px" }}>
              <h2 style={{
                color: "var(--verde)",
                fontSize: "18px",
                marginBottom: "12px",
                fontWeight: "600"
              }}>
                {seccion.subtitulo}
              </h2>
              <p style={{
                color: "#c0c0c0",
                fontSize: "15px",
                lineHeight: "1.8"
              }}>
                {seccion.texto}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
