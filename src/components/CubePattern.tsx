"use client";

// Isometric cube grid — recreates the Thrive brand pattern with a gradient
// stroke (cobalt → violet → cyan) and a slow drift animation.

type Props = {
  className?: string;
  opacity?: number;
};

function Cube({ x, y, size }: { x: number; y: number; size: number }) {
  const h = size * 0.866; // sin(60deg) for isometric
  const points = {
    top: `${x},${y - h}`,
    topRight: `${x + size * 0.5},${y - h * 0.5}`,
    right: `${x + size * 0.5},${y + h * 0.5}`,
    bottom: `${x},${y + h}`,
    left: `${x - size * 0.5},${y + h * 0.5}`,
    topLeft: `${x - size * 0.5},${y - h * 0.5}`,
    center: `${x},${y}`,
  };
  return (
    <g>
      <polygon
        points={`${points.top} ${points.topRight} ${points.right} ${points.bottom} ${points.left} ${points.topLeft}`}
        fill="none"
        stroke="url(#cubeStroke)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <line x1={x} y1={y - h} x2={x} y2={y} stroke="url(#cubeStroke)" strokeWidth="1" />
      <line
        x1={x}
        y1={y}
        x2={x + size * 0.5}
        y2={y + h * 0.5}
        stroke="url(#cubeStroke)"
        strokeWidth="1"
      />
      <line
        x1={x}
        y1={y}
        x2={x - size * 0.5}
        y2={y + h * 0.5}
        stroke="url(#cubeStroke)"
        strokeWidth="1"
      />
    </g>
  );
}

export default function CubePattern({ className = "", opacity = 0.55 }: Props) {
  const cubes: { x: number; y: number; size: number }[] = [];
  const size = 38;
  const h = size * 0.866;
  const cols = 14;
  const rows = 12;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const offsetX = r % 2 === 0 ? 0 : size * 0.5;
      const x = c * size + offsetX;
      const y = r * h;
      cubes.push({ x, y, size });
    }
  }

  return (
    <div className={`pointer-events-none absolute ${className}`} style={{ opacity }}>
      <svg
        className="drift"
        width="780"
        height="600"
        viewBox="0 0 780 600"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <linearGradient id="cubeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b388f9" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#4740ed" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00c9ff" stopOpacity="0.9" />
          </linearGradient>
          <mask id="cubeFade">
            <rect width="780" height="600" fill="white" />
            <radialGradient id="fadeGrad" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="black" stopOpacity="1" />
            </radialGradient>
            <rect width="780" height="600" fill="url(#fadeGrad)" />
          </mask>
        </defs>
        <g mask="url(#cubeFade)">
          {cubes.map((cube, i) => (
            <Cube key={i} {...cube} />
          ))}
        </g>
      </svg>
    </div>
  );
}
