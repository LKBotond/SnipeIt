import { browser } from "wxt/browser";
export function saveToLocal<T>(key: string, value: T): Promise<void> {
  return browser.storage.local.set({ [key]: value });
}

export function saveToSession<T>(key: string, value: T): Promise<void> {
  return browser.storage.session.set({ [key]: value });
}

export function loadFromSession(key: string) {
  return browser.storage.session.get(key);
}

export async function loadFromLocal<T>(key: string): Promise<T | undefined> {
  const result = await browser.storage.local.get(key);
  return result[key] as Promise<T | undefined>;
}

export function deleteFromLocal(key: string) {
  return browser.storage.local.remove(key);
}
