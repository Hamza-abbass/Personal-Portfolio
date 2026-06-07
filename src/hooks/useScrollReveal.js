import { useEffect } from "react";

export default function useScrollReveal() {
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -50px 0px" }
    );

    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section__heading--visible");
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    document.querySelectorAll(".section__heading").forEach((el) => lineObserver.observe(el));

    return () => {
      revealObserver.disconnect();
      lineObserver.disconnect();
    };
  }, []);
}
