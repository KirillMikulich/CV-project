import React from "react";
import { PageFrame } from "../components/common/PageFrame";
import { Reveal } from "../components/common/Reveal";
import { SectionHeading } from "../components/common/SectionHeading";
import { ScatterShapes, WireShape } from "../components/effects/shape3d";
import { PROJECTS } from "../data/projects";
import { ProjectDetail } from "./ProjectDetail";

export const WorkPage = ({ t, lang, onSelect, selected, onClose, accent }) => {
  const selectedProject = PROJECTS.find((project) => project.id === selected);

  return (
    <PageFrame>
      <ScatterShapes page="work" accent={accent} />
      <section className="work-head">
        <div className="heading-row">
          <SectionHeading kicker={t.work.kicker}>{t.work.h1}</SectionHeading>
          <div className="heading-shape"><WireShape shape="cube" size={180} accent={accent} /></div>
        </div>
        <Reveal><p className="work-intro">{t.work.intro}</p></Reveal>
      </section>

      <section className="projects">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.id} delay={i * 50}>
            <button className="project-row" onClick={() => onSelect(project.id)}>
              <div className="project-num">{project.num}</div>
              <div className="project-main">
                <div className="project-domain">{lang === "ru" ? project.domainRu : project.domain}</div>
                <div className="project-title">{lang === "ru" ? project.titleRu : project.title}</div>
                <div className="project-summary">{lang === "ru" ? project.summaryRu : project.summary}</div>
                <div className="project-stack">
                  {project.stack.slice(0, 6).map((s) => <span key={s} className="chip chip-sm">{s}</span>)}
                  {project.stack.length > 6 && <span className="chip chip-sm chip-ghost">+{project.stack.length - 6}</span>}
                </div>
              </div>
              <div className="project-period">{lang === "ru" ? project.periodRu : project.period}</div>
              <div className="project-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          </Reveal>
        ))}
      </section>

      {selectedProject && <ProjectDetail t={t} lang={lang} project={selectedProject} onClose={onClose} />}
    </PageFrame>
  );
};
