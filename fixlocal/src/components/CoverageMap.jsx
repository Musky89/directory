/* Stylised map of South Africa with FixLocal coverage cities.
 * Pure SVG — no external deps. Used in hero and coverage sections. */

const CITIES = [
  { x: 320, y: 250, name: "Johannesburg", count: 1240, big: true },
  { x: 310, y: 270, name: "Pretoria", count: 580 },
  { x: 420, y: 360, name: "Durban", count: 1480, big: true, hero: true },
  { x: 410, y: 340, name: "Ballito", count: 210 },
  { x: 405, y: 370, name: "Pinetown", count: 320 },
  { x: 395, y: 405, name: "PMB", count: 240 },
  { x: 145, y: 470, name: "Cape Town", count: 980, big: true },
  { x: 200, y: 470, name: "Stellenbosch", count: 120 },
  { x: 130, y: 320, name: "Springbok", count: 28 },
  { x: 360, y: 200, name: "Polokwane", count: 84 },
  { x: 410, y: 220, name: "Nelspruit", count: 96 },
  { x: 290, y: 440, name: "Bloemfontein", count: 140 },
  { x: 360, y: 460, name: "East London", count: 110 },
  { x: 290, y: 470, name: "Port Elizabeth", count: 210 },
];

export default function CoverageMap({ variant = "light", className = "" }) {
  const isDark = variant === "dark";
  const landFill = isDark ? "rgba(255,255,255,0.05)" : "rgba(17,24,39,0.04)";
  const landStroke = isDark ? "rgba(255,255,255,0.12)" : "rgba(17,24,39,0.10)";
  const labelColor = isDark ? "rgba(255,255,255,0.65)" : "rgba(17,24,39,0.55)";

  return (
    <div className={`relative w-full ${className}`}>
      <svg
        viewBox="0 0 520 560"
        className="w-full h-auto"
        role="img"
        aria-label="FixLocal coverage map of South Africa"
      >
        <defs>
          <radialGradient id="cityHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#127C56" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#127C56" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#127C56" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cityHaloAmber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6A623" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F6A623" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Country silhouette - a stylised, smoothed South Africa outline */}
        <path
          d="M 100 280
             C 110 240, 150 200, 200 195
             C 240 192, 280 180, 320 175
             C 360 170, 395 180, 425 200
             C 455 220, 470 250, 470 290
             C 470 330, 460 365, 445 395
             C 430 425, 420 450, 400 470
             C 380 490, 350 500, 320 505
             C 290 510, 260 505, 230 500
             C 200 495, 170 485, 145 470
             C 120 455, 105 430, 95 400
             C 85 370, 90 330, 100 280 Z"
          fill={landFill}
          stroke={landStroke}
          strokeWidth="1.2"
        />
        {/* Lesotho hole */}
        <ellipse
          cx="335"
          cy="385"
          rx="22"
          ry="16"
          fill={isDark ? "#0A0F1A" : "#F8F5EF"}
          stroke={landStroke}
          strokeWidth="1"
        />

        {/* Subtle latitude lines */}
        {[260, 320, 380, 440].map((y) => (
          <line
            key={y}
            x1="80"
            x2="490"
            y1={y}
            y2={y}
            stroke={isDark ? "rgba(255,255,255,0.04)" : "rgba(17,24,39,0.04)"}
            strokeDasharray="2 6"
          />
        ))}

        {/* Cities */}
        {CITIES.map((c, i) => {
          const r = c.big ? 6 : 3.5;
          const haloR = c.big ? 80 : 50;
          const fill = c.hero ? "#F6A623" : "#127C56";
          return (
            <g key={c.name}>
              <circle
                cx={c.x}
                cy={c.y}
                r={haloR}
                fill={c.hero ? "url(#cityHaloAmber)" : "url(#cityHalo)"}
              />
              {c.big && (
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={r + 4}
                  fill="none"
                  stroke={fill}
                  strokeWidth="1"
                  opacity="0.4"
                  style={{
                    transformOrigin: `${c.x}px ${c.y}px`,
                    animation: `pulseRing ${2 + (i % 3) * 0.4}s ease-out infinite`,
                  }}
                />
              )}
              <circle cx={c.x} cy={c.y} r={r} fill={fill} />
              <circle cx={c.x} cy={c.y} r={r * 0.4} fill="white" opacity="0.9" />
              <text
                x={c.x + r + 6}
                y={c.y + 3}
                fontSize={c.big ? 11 : 9}
                fontWeight={c.big ? 700 : 600}
                fill={labelColor}
                style={{ fontFamily: "Inter, system-ui, sans-serif" }}
              >
                {c.name}
                {c.big && (
                  <tspan
                    fontSize="8.5"
                    fontWeight="600"
                    fill={isDark ? "rgba(255,255,255,0.45)" : "rgba(17,24,39,0.4)"}
                  >
                    {"  "}
                    {c.count.toLocaleString()} pros
                  </tspan>
                )}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
