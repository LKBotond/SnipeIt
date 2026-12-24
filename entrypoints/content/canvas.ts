import { createShadowRoot } from "./shadowRoot";

const CANVAS_ID = "SnipeIt-Canvas";
const CANVAS_SHADOW_ID = "SnipeIt-Canvas-Shadow";

export function insertCanvas() {
  removeCanvas();
  const dpr = window.devicePixelRatio;
  const shadowRootForCanvas = createShadowRoot(CANVAS_SHADOW_ID);
  const resetStyle = document.createElement("style");
  resetStyle.textContent = `:host { all: initial; }`;
  shadowRootForCanvas.appendChild(resetStyle);

  const canvas = document.createElement("canvas");
  canvas.id = CANVAS_ID;

  setupCanvasStyling(canvas);
  setupCanvasDimensions(canvas, dpr);
  shadowRootForCanvas.appendChild(canvas);

  const ctx = setupContext(canvas, dpr);
  return { canvas, ctx };
}
export function removeCanvas() {
  document.querySelector(CANVAS_SHADOW_ID)?.remove();
}
function setupContext(canvas: HTMLCanvasElement, dpr: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("2D canvas not supported");
  }
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);
  return ctx;
}

function setupCanvasDimensions(canvas: HTMLCanvasElement, dpr: number) {
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
}

function setupCanvasStyling(canvas: HTMLCanvasElement) {
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.zIndex = "2147483647";
  canvas.style.cursor = "crosshair";
}
