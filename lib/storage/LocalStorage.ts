
import { generateTestKey } from "./testKey";
import type { Storage } from "./Storage";

export class LocalStorage implements Storage {
  public static canUse(): boolean {
    if (
      typeof window === "undefined" ||
      typeof window.localStorage === "undefined"
    ) {
      return false;
    }

    const TEST_KEY = generateTestKey();

    // when user blocks cookies, LocalStorage throws an error.
    try {
      window.localStorage.setItem(TEST_KEY, "test");
      window.localStorage.removeItem(TEST_KEY);
      return true;
    } catch {
      return false;
    }
  }

  public get(key: string) {
    return window.localStorage.getItem(key);
  }

  public set(key: string, value: string) {
    window.localStorage.setItem(key, value);
  }

  public remove(key: string) {
    window.localStorage.removeItem(key);
  }

  public clear() {
    window.localStorage.clear();
  }
}
