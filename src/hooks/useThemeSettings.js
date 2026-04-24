import React from "react";
import { TWEAK_DEFAULTS } from "../config/theme";

const STORAGE_KEY = "cv.theme";

const getSystemDark = () => (
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-color-scheme: dark)").matches
);

const readStoredTheme = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

export const useThemeSettings = () => {
  const [hasUserChoice, setHasUserChoice] = React.useState(() => Boolean(readStoredTheme()));
  const [theme, setTheme] = React.useState(() => ({
    ...TWEAK_DEFAULTS,
    dark: getSystemDark(),
    ...readStoredTheme(),
  }));

  React.useEffect(() => {
    if (hasUserChoice || !window.matchMedia) return undefined;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => {
      setTheme((prev) => ({ ...prev, dark: event.matches }));
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [hasUserChoice]);

  const setThemeValue = React.useCallback((key, value) => {
    setHasUserChoice(true);
    setTheme((prev) => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  }, []);

  const toggleDark = React.useCallback(() => {
    setThemeValue("dark", !theme.dark);
  }, [setThemeValue, theme.dark]);

  return { theme, setThemeValue, toggleDark };
};
