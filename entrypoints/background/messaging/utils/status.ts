import { saveToSession } from "./persistence";

export const OFFSCREEN_INITIALIZATION_FAILED =
  "OFFSCREEN_INITIALIZATION_FAILED";
export const OK = "OK";
export type ExtensionStatus =
  | typeof OK
  | typeof OFFSCREEN_INITIALIZATION_FAILED;

export function updateStatus(status: ExtensionStatus) {
  return saveToSession("status", status);
}
