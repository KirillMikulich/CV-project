import React from "react";
import { Kicker } from "../components/common/Kicker";
import { MonoLabel } from "../components/common/MonoLabel";
import { PageFrame } from "../components/common/PageFrame";
import { Reveal } from "../components/common/Reveal";
import { ScatterShapes, WireShape } from "../components/effects/shape3d";
import { PROJECTS } from "../data/projects";

export const HomePage = ({ t, lang, goto, accent }) => {
  const heroRef = React.useRef(null);

  React.useEffect(() => {
    const onMove = (e) => {
      const el = heroRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width - 0.5;
      const my = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--mx", mx);
      el.style.setProperty("--my", my);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <PageFrame>
      <ScatterShapes page="home" accent={accent} />
      <section className="hero" ref={heroRef}>
        <div className="hero-top">
          <Kicker>{t.home.kicker}</Kicker>
          <MonoLabel>{t.available}</MonoLabel>
        </div>

        <div className="hero-title-row">
          <h1 className="hero-title">
            <span className="line"><span className="word">{t.home.h1_a}</span></span>
            <span className="line"><span className="word word-accent">{t.home.h1_b}</span></span>
            <span className="line"><span className="word">{t.home.h1_c}</span></span>
            <span className="line"><span className="word word-italic">{t.home.h1_d}</span></span>
          </h1>
          <div className="hero-shape"><WireShape shape="icosahedron" size={220} accent={accent} /></div>
        </div>

        <div className="hero-bottom">
          <p className="hero-intro">{t.home.intro}</p>
          <div className="hero-meta">
            <div className="meta-row"><MonoLabel>{lang === "ru" ? "Роль" : "Role"}</MonoLabel><span>{t.role}</span></div>
            <div className="meta-row"><MonoLabel>{lang === "ru" ? "Локация" : "Location"}</MonoLabel><span>{t.location}</span></div>
            <div className="meta-row"><MonoLabel>{lang === "ru" ? "Опыт" : "Experience"}</MonoLabel><span>{t.years}</span></div>
          </div>
        </div>

        <div className="hero-scroll-hint">
          <span className="mono-label">{t.home.scrollHint}</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M7 2v10M3 8l4 4 4-4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      <section className="metrics">
        {t.home.metrics.map((m, i) => (
          <Reveal key={i} delay={i * 80} className="metric">
            <div className="metric-v">{m.v}</div>
            <div className="metric-k">{m.k}</div>
          </Reveal>
        ))}
      </section>

      <section className="marquee">
        <div className="marquee-track">
          {[...t.home.marquee, ...t.home.marquee].map((m, i) => (
            <span key={i} className="marquee-item">{m}</span>
          ))}
        </div>
      </section>

      <section className="featured">
        <Reveal>
          <MonoLabel>{lang === "ru" ? "Последний проект" : "Latest project"}</MonoLabel>
          <h2 className="featured-title">{PROJECTS[0][lang === "ru" ? "titleRu" : "title"]}</h2>
          <p className="featured-sub">{PROJECTS[0][lang === "ru" ? "summaryRu" : "summary"]}</p>
          <button className="link-arrow" onClick={() => goto("work")}>
            <span>{lang === "ru" ? "Смотреть все проекты" : "See all projects"}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </Reveal>
      </section>
    </PageFrame>
  );
};
