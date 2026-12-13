import { browser } from "wxt/browser";
import { loadUsersLanguagePacks } from "./storage";
import { initializeWorker } from "./messaging/messaging";
import {
  LOADING,
  OFFSCREEN_INITIALIZATION_FAILED,
  OK,
  updateStatus,
} from "./messaging/utils/status";
async function checkOrCreateOffscreen() {
  if (await browser.offscreen.hasDocument()) {
    return;
  }

  await browser.offscreen.createDocument({
    url: "offscreen.html",
    reasons: ["WORKERS"],
    justification:
      "Need an offscreen document to process screenshots into TXT, and to convert images between formats",
  });
}
async function initializeOCR() {
  let languagepacks = await loadUsersLanguagePacks();
  if (!languagepacks) {
    languagepacks = ["eng"];
  }
  const success = await initializeWorker(languagepacks);
  if (!success) {
    updateStatus(OFFSCREEN_INITIALIZATION_FAILED);
    throw new Error("Language packs failed to load");
  }
}

export async function initializeOffscreen() {
  try {
    await updateStatus(LOADING);
    await checkOrCreateOffscreen();
    await initializeOCR();
    await updateStatus(OK);
  } catch (error) {
    await updateStatus(OFFSCREEN_INITIALIZATION_FAILED);
    throw error;
  }
}
