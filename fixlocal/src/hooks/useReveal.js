import { useEffect } from "react";

let observer = null;

function getObserver() {
  if (typeof window === "undefined") return null;
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  return observer;
}

// Observe all elements with the .reveal class once on mount.
export default function useReveal() {
  useEffect(() => {
    const obs = getObserver();
    if (!obs) return;
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    els.forEach((el) => obs.observe(el));
    return () => {
      els.forEach((el) => {
        try {
          obs.unobserve(el);
        } catch {
          /* noop */
        }
      });
    };
  }, []);
}
