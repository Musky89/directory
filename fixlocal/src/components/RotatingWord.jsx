import { useEffect, useState } from "react";

export default function RotatingWord({
  words = [],
  interval = 2400,
  className = "",
}) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!words.length) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % words.length);
    }, interval);
    return () => clearInterval(t);
  }, [words, interval]);

  // Reserve width based on longest word to prevent layout shift
  const longest = words.reduce(
    (a, b) => (b.length > a.length ? b : a),
    ""
  );

  return (
    <span className={`relative inline-block align-baseline ${className}`}>
      <span aria-hidden="true" className="invisible">
        {longest}
      </span>
      {words.map((w, i) => (
        <span
          key={w}
          className={`absolute inset-0 transition-all duration-500 ${
            i === idx
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
