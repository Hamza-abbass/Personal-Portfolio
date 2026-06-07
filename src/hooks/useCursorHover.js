import { useEffect } from "react";

const HOVER_SELECTOR = "a, button, .hover-lift, .contact__card";

export default function useCursorHover() {
  useEffect(() => {
    const onOver = (e) => {
      if (e.target.closest(HOVER_SELECTOR)) {
        document.body.classList.add("cursor-hover");
      }
    };

    const onOut = (e) => {
      if (e.target.closest(HOVER_SELECTOR)) {
        document.body.classList.remove("cursor-hover");
      }
    };

    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);
}
