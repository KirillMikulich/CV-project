import React from "react";

export const useApplyTheme = (theme) => {
  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme.dark ? "dark" : "light";
    root.dataset.font = theme.font;
    root.dataset.density = theme.density;
    root.style.setProperty("--accent", theme.accent);
  }, [theme]);
};
