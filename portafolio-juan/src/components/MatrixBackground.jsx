import { useEffect, useRef } from 'react'

export default function MatrixBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let lastTime = 0;
    const fpsInterval = 1000 / 25; // 25 FPS para fluidez cinematográfica estilo Matrix sin saturar CPU

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネハヒフヘホマミムメモヤユヨラリルレロワヲン10ABCDEF<>/{}:;!@#$%&*';
    const fontSize = 14;
    let drops = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const columns = Math.ceil(canvas.width / fontSize);

      // Reutiliza posiciones existentes o inicializa aleatoriamente
      const nextDrops = new Array(columns);
      for (let i = 0; i < columns; i++) {
        nextDrops[i] = drops[i] !== undefined ? drops[i] : Math.floor(Math.random() * -50);
      }
      drops = nextDrops;
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (currentTime) => {
      animationFrameId = requestAnimationFrame(draw);

      if (currentTime - lastTime < fpsInterval) return;
      lastTime = currentTime;

      // Fondo semitransparente para estela de desvanecimiento
      ctx.fillStyle = 'rgba(10, 15, 10, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Brillo especial en el carácter líder (verde claro/blanco neón)
        if (Math.random() > 0.88) {
          ctx.fillStyle = '#86efac';
        } else {
          ctx.fillStyle = '#22c55e';
        }

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        opacity: 0.35,
        pointerEvents: 'none'
      }}
    />
  );
}