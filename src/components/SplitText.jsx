import "./SplitText.css";

export default function SplitText({ text, className = "", delay = 0 }) {
  return (
    <span className={`split-text ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="split-text__char"
          style={{ animationDelay: `${delay + i * 0.04}s` }}
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
