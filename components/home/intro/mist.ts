export type Point = { x: number; y: number };

const BLUR_WIDTH = 36; // the photo is shrunk to this many pixels, then stretched back
const MIST = "rgb(255 255 255 / 0.42)";

// Doubling the size a step at a time keeps the blur smooth. One big stretch shows blocks.
function stretch(source: HTMLCanvasElement, targetWidth: number): HTMLCanvasElement {
  if (source.width >= targetWidth) return source;

  const larger = document.createElement("canvas");
  larger.width = source.width * 2;
  larger.height = source.height * 2;
  larger.getContext("2d")?.drawImage(source, 0, 0, larger.width, larger.height);
  return stretch(larger, targetWidth);
}

// Covers the canvas with a blurred, whitened copy of the photo behind it.
export function paintMist(canvas: HTMLCanvasElement, photo: HTMLImageElement) {
  const context = canvas.getContext("2d");
  const small = document.createElement("canvas");
  const smallContext = small.getContext("2d");
  if (!context || !smallContext) return;

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  small.width = BLUR_WIDTH;
  small.height = Math.round((BLUR_WIDTH * canvas.height) / canvas.width);

  // Same crop as CSS object-fit: cover
  const scale = Math.max(small.width / photo.naturalWidth, small.height / photo.naturalHeight);
  const width = photo.naturalWidth * scale;
  const height = photo.naturalHeight * scale;
  smallContext.drawImage(
    photo,
    (small.width - width) / 2,
    (small.height - height) / 2,
    width,
    height,
  );

  context.drawImage(stretch(small, canvas.width), 0, 0, canvas.width, canvas.height);
  context.fillStyle = MIST;
  context.fillRect(0, 0, canvas.width, canvas.height);
}

// Wipes a soft-edged stroke of mist away.
export function clearAlong(canvas: HTMLCanvasElement, from: Point, to: Point, width: number) {
  const context = canvas.getContext("2d");
  if (!context) return;

  context.globalCompositeOperation = "destination-out";
  context.lineCap = "round";
  context.lineWidth = width;
  context.shadowBlur = 16;
  context.shadowColor = "black";
  context.beginPath();
  context.moveTo(from.x, from.y);
  context.lineTo(to.x, to.y);
  context.stroke();
  context.globalCompositeOperation = "source-over";
}

// The squeegee's route: left to right along the top, round, and part of the way back.
export function squeegeePoint(canvas: HTMLCanvasElement, progress: number): Point {
  const eased = (1 - Math.cos(Math.max(progress, 0) * Math.PI)) / 2;
  const angle = eased * Math.PI * 1.5;
  return {
    x: canvas.width * (0.5 - 0.56 * Math.cos(angle)),
    y: canvas.height * (0.14 + 0.46 * eased),
  };
}
