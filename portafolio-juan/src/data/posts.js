export const posts = [
  {
    slug: "sql-injection",
    titulo: "¿Qué es SQL Injection y cómo prevenirlo?",
    fecha: "Marzo 2026",
    tiempoLectura: "3 min",
    icono: "💉",
    categoria: "Seguridad Web",
    descripcion: "Comprende la vulnerabilidad más crítica en bases de datos y cómo mitigarla mediante sentencias preparadas y ORMs.",
    contenido: [
      {
        subtitulo: "¿Qué es?",
        texto: "SQL Injection (SQLi) es uno de los vectores de ataque más comunes y peligrosos en aplicaciones web. Ocurre cuando un atacante inserta código SQL malicioso en un campo de entrada o parámetro de consulta, engañando al motor de base de datos para que ejecute instrucciones arbitrarias no autorizadas."
      },
      {
        subtitulo: "Ejemplo de explotación clásica",
        texto: "Imagina un formulario de autenticación cuya consulta es: SELECT * FROM usuarios WHERE usuario = 'admin' AND password = '123'. Si el atacante escribe en el campo de usuario: admin' --, la consulta resultante comenta el resto de la cláusula WHERE, logrando acceso sin conocer la contraseña."
      },
      {
        subtitulo: "¿Cómo prevenirlo con garantías?",
        texto: "1. Usa siempre Consultas Preparadas (Prepared Statements / Bind Parameters).\n2. Utiliza ORMs seguros (como Sequelize, Prisma o SQLAlchemy) que escapan variables de forma nativa.\n3. Aplica el principio de mínimo privilegio en los permisos del usuario de base de datos.\n4. Valida y sanitiza las entradas del usuario tanto en frontend como obligatoriamente en backend."
      }
    ]
  },
  {
    slug: "proteger-login",
    titulo: "Cómo proteger tu sistema de login y autenticación",
    fecha: "Marzo 2026",
    tiempoLectura: "4 min",
    icono: "🔐",
    categoria: "Autenticación",
    descripcion: "Estrategias esenciales para blindar endpoints de autenticación contra ataques de fuerza bruta y fuga de credenciales.",
    contenido: [
      {
        subtitulo: "El vector de ataque principal",
        texto: "La mayoría de los ciberataques contra aplicaciones web apuntan directamente al flujo de autenticación. Un endpoint de login sin límites de tasa ni cifrado robusto permite a bots automatizados comprometer cuentas mediante credential stuffing o fuerza bruta en cuestión de minutos."
      },
      {
        subtitulo: "1. Hashing robusto con bcrypt o Argon2",
        texto: "Nunca almacenes contraseñas en texto plano ni uses algoritmos obsoletos como MD5 o SHA-1. Emplea bcrypt con un coste adecuado (salt rounds >= 10) o Argon2id para ralentizar significativamente ataques offline en caso de fuga de datos."
      },
      {
        subtitulo: "2. Rate Limiting y protección contra fuerza bruta",
        texto: "Implementa límites de peticiones por IP y por cuenta (por ejemplo, con express-rate-limit). Bloquea temporalmente o agrega retos Captcha tras 5 intentos fallidos consecutivos en una ventana de 15 minutos."
      },
      {
        subtitulo: "3. Autenticación de Doble Factor (2FA)",
        texto: "Implementar TOTP (Time-based One-Time Password) compatible con apps como Google Authenticator garantiza que una contraseña filtrada no sea suficiente para vulnerar una cuenta."
      }
    ]
  },
  {
    slug: "consejos-ciberseguridad",
    titulo: "Consejos esenciales de ciberseguridad para desarrolladores",
    fecha: "Marzo 2026",
    tiempoLectura: "4 min",
    icono: "🛡️",
    categoria: "Buenas Prácticas",
    descripcion: "Recomendaciones fundamentales para crear software resiliente ante amenazas y alineado con los estándares de OWASP.",
    contenido: [
      {
        subtitulo: "1. Mantén librerías y dependencias al día",
        texto: "Una gran cantidad de brechas se producen explotando vulnerabilidades conocidas (CVEs) en dependencias de terceros. Ejecuta periódicamente 'npm audit', usa herramientas de análisis como Snyk o Dependabot y actualiza dependencias con regularidad."
      },
      {
        subtitulo: "2. Cifrado en tránsito y cabeceras HTTP seguras",
        texto: "Exige HTTPS en todas las rutas y configura cabeceras de seguridad HTTP: Content Security Policy (CSP), X-Frame-Options (anti-clickjacking), Strict-Transport-Security (HSTS) y X-Content-Type-Options."
      },
      {
        subtitulo: "3. Principio de mínimo privilegio",
        texto: "Cada servicio, API key y usuario debe disponer exclusivamente de los permisos necesarios para su tarea. El usuario de base de datos de tu app nunca debe tener privilegios de DROP TABLE o alteración de esquemas en entornos productivos."
      },
      {
        subtitulo: "4. Regla de Oro: Validación en Servidor (Zero Trust)",
        texto: "La validación en el cliente es solo para comodidad del usuario. Cualquier atacante puede saltarse las comprobaciones del navegador usando curl, Postman o Burp Suite. Valida, sanitiza y comprueba permisos siempre en el backend."
      }
    ]
  }
];

export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug);
