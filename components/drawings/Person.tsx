// A solid figure standing at (x, y), about 66 units tall.
export function Person({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="currentColor" stroke="none">
      <circle cy="-58" r="8" />
      <path d="M-11-22V-38a10 9 0 0 1 10-9h2a10 9 0 0 1 10 9V-22H8V0H1V-20H-1V0H-8V-22Z" />
    </g>
  );
}
