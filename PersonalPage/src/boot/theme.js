import { boot } from "quasar/wrappers";
import { Dark } from "quasar";

// Theme preference: follows the operating system ("auto") until the visitor
// picks a theme with the toggle; that choice is then remembered.
const STORAGE_KEY = "theme";

export function getStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function setTheme(isDark) {
  Dark.set(isDark);
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // storage unavailable (private mode): the choice lasts for this visit only
  }
}

export default boot(() => {
  const stored = getStoredTheme();
  Dark.set(stored === null ? "auto" : stored === "dark");
});
