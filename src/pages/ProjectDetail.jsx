import React from "react";
import { createPortal } from "react-dom";
import { MonoLabel } from "../components/common/MonoLabel";

export const ProjectDetail = ({ t, lang, project, onClose }) => {
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPadRight = body.style.paddingRight;
    const scrollbarW = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarW > 0) body.style.paddingRight = scrollbarW + "px";
    window.addEventListener("keydown", onKey);

    return () => {
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPadRight;
      html.style.overflow = prevHtmlOverflow || "";
      html.style.paddingRight = "";
      if (window.scrollY !== scrollY) window.scrollTo({ top: scrollY, behavior: "instant" });
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const highlights = lang === "ru" ? project.highlightsRu : project.highlights;
  const role = lang === "ru" ? project.roleRu : project.role;

  return createPortal(
    <div className="detail-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="detail" onClick={(e) => e.stopPropagation()}>
        <header className="detail-head">
          <div className="detail-num">{project.num}</div>
          <button className="detail-close" onClick={onClose} aria-label={t.work.detailClose}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="detail-body">
          <div className="detail-domain">{lang === "ru" ? project.domainRu : project.domain}</div>
          <h2 className="detail-title">{lang === "ru" ? project.titleRu : project.title}</h2>
          <p className="detail-summary">{lang === "ru" ? project.summaryRu : project.summary}</p>

          <div className="detail-meta">
            <div className="dm-row">
              <MonoLabel>{t.work.roleLabel}</MonoLabel>
              <span>{role}</span>
            </div>
            <div className="dm-row">
              <MonoLabel>{t.work.periodLabel}</MonoLabel>
              <span>{lang === "ru" ? project.periodRu : project.period}</span>
            </div>
          </div>

          <div className="detail-section">
            <MonoLabel>{t.work.highlightsLabel}</MonoLabel>
            <ul className="hl">
              {highlights.map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          </div>

          <div className="detail-section">
            <MonoLabel>{t.work.stackLabel}</MonoLabel>
            <div className="stack-list">
              {project.stack.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
