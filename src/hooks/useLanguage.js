import React from "react";

export const useLanguage = () => {
  const [lang, setLang] = React.useState(() => {
    try {
      return localStorage.getItem("cv.lang") || "en";
    } catch (e) {
      return "en";
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem("cv.lang", lang);
    } catch (e) {}
    document.documentElement.lang = lang;
  }, [lang]);

  return [lang, setLang];
};
