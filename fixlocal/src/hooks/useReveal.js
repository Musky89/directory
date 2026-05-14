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
    { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
  );
  return observer;
}

// Observe all elements with the .reveal class on mount.
// Also: respect reduced motion, and force-reveal as a safety net so content
// can never get stuck invisible (e.g. observer never fires, JS errors elsewhere).
export default function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const els = Array.from(document.querySelectorAll(".reveal:not(.is-visible)"));

    if (reduce) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const obs = getObserver();
    if (!obs) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    els.forEach((el) => obs.observe(el));

    // Safety net: force-reveal anything still hidden after 1.5s.
    const t = setTimeout(() => {
      document
        .querySelectorAll(".reveal:not(.is-visible)")
        .forEach((el) => el.classList.add("is-visible"));
    }, 1500);

    return () => {
      clearTimeout(t);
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
