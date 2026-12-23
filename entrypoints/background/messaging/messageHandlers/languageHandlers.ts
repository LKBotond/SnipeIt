import {
  loadCached,
  loadUsersLanguagePacks,
  saveAsCached,
  saveUserLanguagePacks,
} from "../../storage";
import { updateCache } from "../utils/cahce";
import type { LanguagePacks } from "../utils/commonInterfaces";

export async function handleLanguageUpdate(languagePacks: string[]) {
  if (!languagePacks || languagePacks.length === 0) languagePacks = ["eng"];
  await updateCache(languagePacks);
  return saveUserLanguagePacks(languagePacks);
}

export async function handleLanguageLoading(): Promise<LanguagePacks> {
  let available = await loadUsersLanguagePacks();
  let cached: string[];

  if (!available) {
    available = ["eng"];
    cached = ["eng"];
    await Promise.all([saveUserLanguagePacks(available), saveAsCached(cached)]);
  } else {
    cached = await loadCached()
  }
  console.debug("loaded packs: ", available);
  console.debug("loaded cache: ", cached);
  return {
    available,
    cached,
  };
}
