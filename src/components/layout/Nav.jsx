import React from "react";
import { ROUTE_KEYS } from "../../config/routes";

export function Nav({ t, lang, route, goto, setLang, dark, onToggleTheme }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [route]);

  React.useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (key) => {
    goto(key);
    setOpen(false);
  };

  return (
    <nav className={"nav " + (open ? "is-open" : "")} aria-label="Primary">
      <div className="nav-brand">
        <div className="nav-brand-mark">K</div>
        <span className="nav-brand-name">{t.name}</span>
        <span className="nav-brand-slash">/</span>
        <span className="nav-brand-meta">{lang === "ru" ? "портфолио" : "portfolio"}</span>
      </div>

      <div className="nav-menu" id="primary-navigation">
        <div className="nav-links" role="tablist">
          {ROUTE_KEYS.map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={route === k}
              className={"nav-link " + (route === k ? "active" : "")}
              onClick={() => go(k)}
            >
              {t.nav[k === "work" ? "projects" : k]}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={dark}
            title={dark ? "Light theme" : "Dark theme"}
          >
            {dark ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20.3 14.2A7.2 7.2 0 0 1 9.8 3.7 8.8 8.8 0 1 0 20.3 14.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>

          <div className="lang-toggle" role="group" aria-label="Language">
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
              EN
            </button>
            <button className={lang === "ru" ? "active" : ""} onClick={() => setLang("ru")}>
              RU
            </button>
          </div>
        </div>
      </div>

      <button
        className="nav-burger"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
