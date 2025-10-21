
import { generateTestKey } from "./testKey";
import type { Storage } from "./Storage";

export class SessionStorage implements Storage {
  public static canUse(): boolean {
    if (
      typeof window === "undefined" ||
      typeof window.sessionStorage === "undefined"
    ) {
      return false;
    }

    const TEST_KEY = generateTestKey();

    // when sessionStorage is not available, it throws an error.
    try {
      window.sessionStorage.setItem(TEST_KEY, "test");
      window.sessionStorage.removeItem(TEST_KEY);
      return true;
    } catch {
      return false;
    }
  }

  public get(key: string) {
    return window.sessionStorage.getItem(key);
  }

  public set(key: string, value: string) {
    window.sessionStorage.setItem(key, value);
  }

  public remove(key: string) {
    window.sessionStorage.removeItem(key);
  }

  public clear() {
    window.sessionStorage.clear();
  }
}
