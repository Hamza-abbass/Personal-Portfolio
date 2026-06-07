import { useState, useEffect } from "react";
import "./Typewriter.css";

export default function Typewriter({ text, speed = 35, startDelay = 600 }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let index = 0;
    let interval;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        if (index < text.length) {
          setDisplayed(text.slice(0, index + 1));
          index++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return (
    <span className="typewriter">
      {displayed}
      <span className={`typewriter__cursor ${done ? "typewriter__cursor--done" : ""}`} />
    </span>
  );
}
