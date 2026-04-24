import React from 'react';
import { Footer } from './components/layout/Footer';
import { Nav } from './components/layout/Nav';
import { I18N } from './data/i18n';
import { useApplyTheme } from './hooks/useApplyTheme';
import { useLanguage } from './hooks/useLanguage';
import { useRoute } from './hooks/useRoute';
import { useThemeSettings } from './hooks/useThemeSettings';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { AboutPage, ContactPage, HomePage, WorkPage } from './pages';

export function App() {
  const { theme, toggleDark } = useThemeSettings();
  const [lang, setLang] = useLanguage();
  const [route, goto] = useRoute();
  const [selectedProject, setSelectedProject] = React.useState(null);

  useApplyTheme(theme);

  const t = I18N[lang];

  React.useEffect(() => {
    if (route !== 'work') setSelectedProject(null);
  }, [route]);

  return (
    <>
      <ScrollProgress />
      <div className="grain" aria-hidden="true"></div>

      <Nav
        t={t}
        lang={lang}
        route={route}
        goto={goto}
        setLang={setLang}
        dark={theme.dark}
        onToggleTheme={toggleDark}
      />

      <div className="page-wrap">
        <div className="page" key={route}>
          {route === 'home' && <HomePage t={t} lang={lang} goto={goto} accent={theme.accent} />}
          {route === 'about' && <AboutPage t={t} lang={lang} accent={theme.accent} />}
          {route === 'work' && (
            <WorkPage
              t={t}
              lang={lang}
              accent={theme.accent}
              onSelect={setSelectedProject}
              selected={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
          {route === 'contact' && <ContactPage t={t} lang={lang} accent={theme.accent} />}
        </div>
      </div>

      <Footer t={t} />
    </>
  );
}
