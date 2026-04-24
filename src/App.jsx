import React from "react";
import { Footer } from "./components/layout/Footer";
import { Nav } from "./components/layout/Nav";
import { ThemeTweaks } from "./components/tweaks/ThemeTweaks";
import { useTweaks } from "./components/tweaks/tweaks-panel";
import { TWEAK_DEFAULTS } from "./config/theme";
import { I18N } from "./data/i18n";
import { useApplyTheme } from "./hooks/useApplyTheme";
import { useLanguage } from "./hooks/useLanguage";
import { useRoute } from "./hooks/useRoute";
import { ScrollProgress } from "./components/layout/ScrollProgress";
import { AboutPage, ContactPage, HomePage, WorkPage } from "./pages";

export function App() {
  const [theme, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = useLanguage();
  const [route, goto] = useRoute();
  const [selectedProject, setSelectedProject] = React.useState(null);

  React.useEffect(() => {
    if (route !== "work") setSelectedProject(null);
  }, [route]);

  useApplyTheme(theme);

  const t = I18N[lang];

  return (
    <>
      <ScrollProgress />
      <div className="grain" aria-hidden="true"></div>

      <Nav t={t} lang={lang} route={route} goto={goto} setLang={setLang} />

      <div className="page-wrap">
        <div className="page" key={route}>
          {route === "home" && <HomePage t={t} lang={lang} goto={goto} accent={theme.accent} />}
          {route === "about" && <AboutPage t={t} lang={lang} accent={theme.accent} />}
          {route === "work" && (
            <WorkPage
              t={t}
              lang={lang}
              accent={theme.accent}
              onSelect={setSelectedProject}
              selected={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
          {route === "contact" && <ContactPage t={t} lang={lang} accent={theme.accent} />}
        </div>
      </div>

      <Footer t={t} />
      <ThemeTweaks lang={lang} theme={theme} setTweak={setTweak} />
    </>
  );
}
