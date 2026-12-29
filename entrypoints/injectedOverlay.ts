import { handleDrawing } from "./content/drawings";
import { captureScreen, getShortcut } from "./background/messaging/messaging";
import { insertCanvas, removeCanvas } from "./content/canvas";
import {
  insertLoadingScreen,
  removeLoadingScreen,
} from "./content/loadingScreen";
import {
  addScrollListeners,
  removeScrollListeners,
} from "./content/scrollPrevention";

export default defineUnlistedScript(() => {

  let capturing = false;
  const captureScreenshot = async () => {
    if (capturing) return;
    capturing = true;
    addScrollListeners();

    try {
      const { canvas, ctx } = insertCanvas();
      const selectionRectangle = await handleDrawing(canvas, ctx);
      removeCanvas();

      if (!selectionRectangle) return;

      await new Promise((r) => requestAnimationFrame(() => r(null)));

      const capturePromise = captureScreen(selectionRectangle);
      insertLoadingScreen();
      await capturePromise;
    } catch (error) {
      console.error("failed to capture the screenshot: ", error);
    } finally {
      removeCanvas();
      removeLoadingScreen();
      removeScrollListeners();
      capturing = false;
    }
  };

  browser.runtime.onMessage.addListener((msg) => {
    if (msg.type === "START_OCR_SELECTION") {
      captureScreenshot();
    }
  });
});