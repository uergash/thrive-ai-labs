"use client";

// Fixed full-viewport brand cube grid. Each cube drifts vertically with a
// phase offset based on its x-position, producing a rolling-wave effect
// that travels horizontally across the screen.

const SIZE = 90;
const H = SIZE * 0.866; // sin(60deg)
const COLS = 22;
const ROWS = 16;
const WAVE_PERIOD = 6;
const WAVE_WAVELENGTH = 1400;

function Cube({ x, y, delay }: { x: number; y: number; delay: number }) {
  const s = SIZE;
  const h = H;
  const pts = [
    `${x},${y - h}`,
    `${x + s * 0.5},${y - h * 0.5}`,
    `${x + s * 0.5},${y + h * 0.5}`,
    `${x},${y + h}`,
    `${x - s * 0.5},${y + h * 0.5}`,
    `${x - s * 0.5},${y - h * 0.5}`,
  ].join(" ");

  return (
    <g className="hex-wave" style={{ animationDelay: `${delay}s` }}>
      <polygon
        points={pts}
        fill="none"
        stroke="url(#hexStroke)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <line x1={x} y1={y - h} x2={x} y2={y} stroke="url(#hexStroke)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <line x1={x} y1={y} x2={x + s * 0.5} y2={y + h * 0.5} stroke="url(#hexStroke)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <line x1={x} y1={y} x2={x - s * 0.5} y2={y + h * 0.5} stroke="url(#hexStroke)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </g>
  );
}

export default function HexBackground() {
  const cubes: { x: number; y: number; delay: number }[] = [];

  for (let r = -2; r < ROWS; r++) {
    for (let c = -2; c < COLS; c++) {
      const offsetX = r % 2 === 0 ? 0 : SIZE * 0.5;
      const x = c * SIZE + offsetX;
      const y = r * H;
      const phase = ((x + y * 0.3) / WAVE_WAVELENGTH) * WAVE_PERIOD;
      const delay = -phase;
      cubes.push({ x, y, delay });
    }
  }

  const vbW = COLS * SIZE;
  const vbH = ROWS * H;

  return (
    <div className="hex-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${vbW} ${vbH}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hexStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b388f9" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#4740ed" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00c9ff" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="hexFade" cx="50%" cy="50%" r="110%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="55%" stopColor="white" stopOpacity="0.9" />
            <stop offset="100%" stopColor="white" stopOpacity="0.55" />
          </radialGradient>
          <mask id="hexMask">
            <rect width={vbW} height={vbH} fill="url(#hexFade)" />
          </mask>
        </defs>
        <g mask="url(#hexMask)">
          {cubes.map((cube, i) => (
            <Cube key={i} {...cube} />
          ))}
        </g>
      </svg>
    </div>
  );
}
