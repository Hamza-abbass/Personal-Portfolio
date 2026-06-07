import { useEffect, useRef } from "react";
import "./MouseEffects.css";

function createParticles(width, height, count) {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    size: Math.random() * 1.2 + 0.6,
  }));
}

export default function MouseEffects() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -200, y: -200, active: false });
  const ring = useRef({ x: -200, y: -200 });
  const trail = useRef([]);
  const particles = useRef([]);
  const frame = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (prefersReduced || isTouch) return;

    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      const count = Math.min(70, Math.floor((width * height) / 18000));
      particles.current = createParticles(width, height, count);
    };

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY, active: true };
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);

      trail.current.unshift({ x: e.clientX, y: e.clientY });
      if (trail.current.length > 14) trail.current.pop();
    };

    const onLeave = () => {
      mouse.current.active = false;
      trail.current = [];
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const mx = mouse.current.x;
      const my = mouse.current.y;
      const isHover = document.body.classList.contains("cursor-hover");
      const connectDist = 130;
      const mouseDist = 160;

      ring.current.x += (mx - ring.current.x) * 0.12;
      ring.current.y += (my - ring.current.y) * 0.12;

      const pts = particles.current;

      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.current.active) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouseDist) {
            const force = (1 - dist / mouseDist) * 0.6;
            p.x += dx * force * 0.03;
            p.y += dy * force * 0.03;
          }
        }
      }

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < connectDist) {
            const alpha = (1 - dist / connectDist) * 0.18;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(100, 255, 218, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      if (mouse.current.active) {
        for (const p of pts) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouseDist) {
            const alpha = (1 - dist / mouseDist) * 0.35;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(100, 255, 218, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }

        trail.current.forEach((point, i) => {
          const alpha = (1 - i / trail.current.length) * 0.45;
          const size = (1 - i / trail.current.length) * 3.5;
          ctx.beginPath();
          ctx.fillStyle = `rgba(100, 255, 218, ${alpha})`;
          ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
          ctx.fill();
        });

        const ringRadius = isHover ? 28 : 18;
        ctx.beginPath();
        ctx.strokeStyle = isHover ? "rgba(100, 255, 218, 0.55)" : "rgba(100, 255, 218, 0.3)";
        ctx.lineWidth = 1;
        ctx.arc(ring.current.x, ring.current.y, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        if (isHover) {
          ctx.beginPath();
          ctx.fillStyle = "rgba(100, 255, 218, 0.06)";
          ctx.arc(ring.current.x, ring.current.y, ringRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.fillStyle = "#64ffda";
        ctx.shadowColor = "rgba(100, 255, 218, 0.8)";
        ctx.shadowBlur = 10;
        ctx.arc(mx, my, isHover ? 0 : 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (const p of pts) {
        ctx.beginPath();
        ctx.fillStyle = "rgba(100, 255, 218, 0.35)";
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      frame.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    document.body.addEventListener("mouseleave", onLeave);
    frame.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="mouse-canvas" aria-hidden="true" />;
}
