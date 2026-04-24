import React from "react";
import { MonoLabel } from "../components/common/MonoLabel";
import { PageFrame } from "../components/common/PageFrame";
import { Reveal } from "../components/common/Reveal";
import { SectionHeading } from "../components/common/SectionHeading";
import { ScatterShapes, WireShape } from "../components/effects/shape3d";

export const AboutPage = ({ t, accent }) => (
  <PageFrame>
    <ScatterShapes page="about" accent={accent} />
    <section className="about-head">
      <div className="heading-row">
        <SectionHeading kicker={t.about.kicker}>
          {t.about.h1}
        </SectionHeading>
        <div className="heading-shape"><WireShape shape="torus" size={180} accent={accent} /></div>
      </div>
    </section>

    <section className="about-bio">
      <Reveal className="bio-col"><p>{t.about.bio1}</p></Reveal>
      <Reveal className="bio-col" delay={80}><p>{t.about.bio2}</p></Reveal>
    </section>

    <section className="edu">
      <div className="block-heading">
        <MonoLabel>{t.about.educationTitle}</MonoLabel>
      </div>
      <div className="edu-list">
        {t.about.education.map((e, i) => (
          <Reveal key={i} delay={i * 60} className="edu-row">
            <div className="edu-year">{e.year}</div>
            <div className="edu-main">
              <div className="edu-place">{e.place}</div>
              <div className="edu-what">{e.what}</div>
            </div>
            <div className="edu-city">{e.city}</div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="skills">
      <div className="block-heading">
        <MonoLabel>{t.about.skillsTitle}</MonoLabel>
      </div>
      <div className="skills-grid">
        {t.about.skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 40} className="skill-group">
            <div className="skill-group-name">{g.group}</div>
            <div className="skill-items">
              {g.items.map((it) => <span key={it} className="chip">{it}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  </PageFrame>
);
