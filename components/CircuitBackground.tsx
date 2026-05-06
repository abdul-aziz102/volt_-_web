export default function CircuitBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <radialGradient id="cbGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#8B6914" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
          </radialGradient>
          <pattern
            id="cbGrid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#1a1400"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="1200" height="800" fill="url(#cbGrid)" />
        <rect width="1200" height="800" fill="url(#cbGlow)" />

        {/* Circuit traces */}
        <g
          stroke="#C9A84C"
          strokeWidth="1.2"
          fill="none"
          className="circuit-line"
        >
          <path d="M0 120 H300 L340 160 H600 L640 120 H1200" />
          <path d="M0 320 H180 L220 360 H520 L560 320 H900 L940 360 H1200" />
          <path d="M0 520 H260 L300 480 H700 L740 520 H1200" />
          <path d="M0 700 H400 L440 660 H820 L860 700 H1200" />
          <path d="M120 0 V200 L160 240 V440 L120 480 V800" />
          <path d="M460 0 V160 L500 200 V520 L460 560 V800" />
          <path d="M820 0 V220 L860 260 V540 L820 580 V800" />
          <path d="M1080 0 V200 L1040 240 V500 L1080 540 V800" />
        </g>

        {/* Nodes / pads */}
        <g fill="#FFD700">
          {[
            [120, 120],
            [340, 160],
            [640, 120],
            [220, 360],
            [560, 320],
            [940, 360],
            [300, 480],
            [740, 520],
            [440, 660],
            [860, 700],
            [160, 240],
            [500, 200],
            [860, 260],
            [1040, 240],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3" opacity="0.7" />
          ))}
        </g>
      </svg>
    </div>
  );
}
