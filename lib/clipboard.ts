/**
 * Copy a string to the clipboard.
 * Uses Async Clipboard API if available, falls back to a hidden <textarea>.
 * @param text The text to copy
 * @returns Promise<boolean> true if copied successfully
 */
export async function clipboard(text: string): Promise<boolean> {
  try {
    // Prefer secure-context navigator.clipboard
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy path
  }

  try {
    // Legacy fallback: create a temporary <textarea> and execCommand('copy')
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
