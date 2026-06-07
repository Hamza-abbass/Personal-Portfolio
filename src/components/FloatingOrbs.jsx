import "./FloatingOrbs.css";

const orbs = [
  { size: 320, top: "8%", left: "60%", delay: "0s", duration: "18s" },
  { size: 240, top: "55%", left: "75%", delay: "-4s", duration: "22s" },
  { size: 180, top: "70%", left: "15%", delay: "-8s", duration: "16s" },
  { size: 140, top: "25%", left: "85%", delay: "-2s", duration: "20s" },
];

export default function FloatingOrbs() {
  return (
    <div className="floating-orbs" aria-hidden="true">
      {orbs.map((orb, i) => (
        <span
          key={i}
          className="floating-orbs__orb"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            animationDelay: orb.delay,
            animationDuration: orb.duration,
          }}
        />
      ))}
    </div>
  );
}
