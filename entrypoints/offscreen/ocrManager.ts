import Tesseract from "tesseract.js";
import { browser } from "wxt/browser";

let worker: Tesseract.Worker | null = null;

let languages: string[] = [];

export function setLanguagePacks(langugePacks: string[]) {
  languages = langugePacks;
}

export async function initializeWorker(): Promise<boolean> {
  try {

  if (worker) {
    await worker.terminate();
    worker = null;
  }

    worker = await Tesseract.createWorker(languages, 1, {
      workerPath: browser.runtime.getURL("/tesseract/worker.min.js"),
      corePath: browser.runtime.getURL(
        "/tesseract/tesseract-core-simd.wasm.js",
      ),
      workerBlobURL: false,
    });
      return  Boolean(worker);
      
  } catch (err) {
    console.error("Failed to initialize Tesseract worker:", err);
    worker = null;
    return false;
  }
}
export async function updateLangPreferences(languagePacks: string[]) {
  setLanguagePacks(languagePacks);
  return initializeWorker();
}
export async function extractText(image: string) {
  if (!worker) {
    throw new Error("No worker detected");
  }
  const {
    data: { text },
  } = await worker.recognize(image);
  return text;
}
