import { loadCached, saveAsCached } from "../../storage";

export async function updateCache(languagePacks: string[]) {
  let oldCache = await loadCached();
  const cache = filterDuplicates(languagePacks, oldCache);
  await saveAsCached(cache);
  return cache;
}

export function filterDuplicates(newPacks: string[], oldPacks: string[]) {
  return [...new Set([...oldPacks, ...newPacks])];
}
