import { useRef } from "react";
import "./TiltCard.css";

export default function TiltCard({ children, className = "" }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty("--tilt-x", `${y * -12}deg`);
    el.style.setProperty("--tilt-y", `${x * 12}deg`);
    el.style.setProperty("--tilt-scale", "1.04");
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;

    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-scale", "1");
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="tilt-card__shine" />
      <div className="tilt-card__inner">{children}</div>
    </div>
  );
}
