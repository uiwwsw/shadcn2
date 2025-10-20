
import { LocalStorage } from "./LocalStorage";
import { MemoStorage } from "./MemoStorage";
import { SessionStorage } from "./SessionStorage";
import type { Storage } from "./Storage";

export function generateStorage(): Storage {
  if (LocalStorage.canUse()) {
    return new LocalStorage();
  }
  return new MemoStorage();
}

export function generateSessionStorage(): Storage {
  if (SessionStorage.canUse()) {
    return new SessionStorage();
  }
  return new MemoStorage();
}

export const safeLocalStorage = generateStorage();

export const safeSessionStorage = generateSessionStorage();
