import React from "react";
import { ROUTE_KEYS } from "../../config/routes";

export function Nav({ t, lang, route, goto, setLang }) {
  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-brand">
        <div className="nav-brand-mark">K</div>
        <span className="nav-brand-name">{t.name}</span>
        <span className="nav-brand-slash">/</span>
        <span style={{ opacity: 0.55 }}>{lang === "ru" ? "портфолио" : "portfolio"}</span>
      </div>

      <div className="nav-links" role="tablist">
        {ROUTE_KEYS.map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={route === k}
            className={"nav-link " + (route === k ? "active" : "")}
            onClick={() => goto(k)}
          >
            {t.nav[k === "work" ? "projects" : k]}
          </button>
        ))}
      </div>

      <div className="nav-right">
        <div className="lang-toggle" role="group" aria-label="Language">
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
            EN
          </button>
          <button className={lang === "ru" ? "active" : ""} onClick={() => setLang("ru")}>
            RU
          </button>
        </div>
      </div>
    </nav>
  );
}
