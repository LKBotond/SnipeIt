interface Point {
  x: number;
  y: number;
}
export interface SelectionRectangle {
  x: number;
  y: number;
  width: number;
  height: number;
  dpr: number;
}
export function handleDrawing(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
): Promise<SelectionRectangle | null> {
  return new Promise((resolve) => {
    let isDragging = false;
    let start: Point | null = null;
    let current: Point | null = null;

    const onMouseDown = (event: MouseEvent) => {
      if (event.button !== 0) return; 

      isDragging = true;
      start = {
        x: event.clientX,
        y: event.clientY,
      };
      current = start;
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!isDragging || !start) return;

      current = {
        x: event.clientX,
        y: event.clientY,
      };

      drawSelection(canvas, start, current, ctx);
    };

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        listenerCleanup();
        resolve(null);
      }
    };

    const onMouseUp = (event: MouseEvent) => {
      if (event.button !== 0 || !isDragging || !start || !current) return;

      isDragging = false;
      const rectangle = getSelectionRectangle(start, current);
      listenerCleanup();
      resolve(rectangle);
    };

    const listenerCleanup = () => {
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("keydown", onEscape);
    };

    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("keydown", onEscape);
  });
}
function getSelectionRectangle(start: Point, end: Point): SelectionRectangle {
  return {
    x: Math.min(start.x, end.x),
    y: Math.min(start.y, end.y),
    width: Math.abs(end.x - start.x),
    height: Math.abs(end.y - start.y),
    dpr: window.devicePixelRatio,
  };
}

function drawSelection(
  canvas: HTMLCanvasElement,
  start: Point,
  current: Point,
  ctx: CanvasRenderingContext2D,
) {
  if (!start || !current) return;
  const rectangle = getSelectionRectangle(start, current);

  const width = window.innerWidth;
  const height = window.innerHeight;

  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, width, height);

  ctx.clearRect(rectangle.x, rectangle.y, rectangle.width, rectangle.height);

  ctx.strokeStyle = "#4da3ff";
  ctx.lineWidth = 2;
  ctx.strokeRect(rectangle.x, rectangle.y, rectangle.width, rectangle.height);
}
