function hashHue(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h % 360;
}

export default function Avatar({ name = "", color, size = 40, className = "" }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");
  const hue = hashHue(name);
  const bg = color || `hsl(${hue} 35% 28%)`;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-white font-semibold ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${bg} 0%, hsl(${hue} 45% 18%) 100%)`,
        fontSize: size * 0.36,
        letterSpacing: "-0.02em",
      }}
      aria-hidden="true"
    >
      {initials || "?"}
    </span>
  );
}
