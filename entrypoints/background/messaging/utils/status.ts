import { loadFromSession, saveToSession } from "./persistence";

const STATUS_KEY = "STATUS";

export const OFFSCREEN_INITIALIZATION_FAILED =
  "OFFSCREEN_INITIALIZATION_FAILED";
export const OK = "OK";
export const LOADING = "LOADING";
export type ExtensionStatus =
  | typeof OK
  | typeof OFFSCREEN_INITIALIZATION_FAILED
  | typeof LOADING;

export function updateStatus(status: ExtensionStatus) {
  return saveToSession(STATUS_KEY, status);
}

export async function loadStatus(): Promise<ExtensionStatus> {
  const result = await browser.storage.session.get(STATUS_KEY);
  return (result[STATUS_KEY] as ExtensionStatus) ?? LOADING;
}
