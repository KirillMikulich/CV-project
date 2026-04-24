// pages.jsx — Home, About, Work, Contact pages (all sharing a layout with the fixed 3D FX behind content).

// ─────────────────── Shared bits ───────────────────
const Kicker = ({ children }) => (
  <div className="kicker">
    <span className="kicker-dot" />
    <span>{children}</span>
  </div>
);

const MonoLabel = ({ children }) => <span className="mono-label">{children}</span>;

const SectionHeading = ({ kicker, children }) => (
  <div className="section-heading">
    <Kicker>{kicker}</Kicker>
    <h1 className="display">{children}</h1>
  </div>
);

const PageFrame = ({ children }) => (
  <main className="page-frame">{children}</main>
);

// Reveal on scroll
const Reveal = ({ children, delay = 0, as: Tag = "div", ...rest }) => {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={"reveal " + (shown ? "is-in " : "") + (rest.className || "")}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms", ...rest.style }}
      {...Object.fromEntries(Object.entries(rest).filter(([k]) => k !== "className" && k !== "style"))}
    >
      {children}
    </Tag>
  );
};

// Scroll progress (thin bar up top)
const ScrollProgress = () => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      el.style.transform = `scaleX(${p})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
};

// ─────────────────── Home ───────────────────
const HomePage = ({ t, lang, goto, accent }) => {
  const mouseRef = React.useRef(null);
  const heroRef = React.useRef(null);

  // Parallax mouse effect on hero wordmark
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
          <h2 className="featured-title">{window.__PROJECTS[0][lang === "ru" ? "titleRu" : "title"]}</h2>
          <p className="featured-sub">{window.__PROJECTS[0][lang === "ru" ? "summaryRu" : "summary"]}</p>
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

// ─────────────────── About ───────────────────
const AboutPage = ({ t, lang, accent }) => (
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

// ─────────────────── Work ───────────────────
const WorkPage = ({ t, lang, onSelect, selected, onClose, accent }) => {
  const P = window.__PROJECTS;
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
        {P.map((p, i) => (
          <Reveal key={p.id} delay={i * 50}>
            <button className="project-row" onClick={() => onSelect(p.id)}>
              <div className="project-num">{p.num}</div>
              <div className="project-main">
                <div className="project-domain">{lang === "ru" ? p.domainRu : p.domain}</div>
                <div className="project-title">{lang === "ru" ? p.titleRu : p.title}</div>
                <div className="project-summary">{lang === "ru" ? p.summaryRu : p.summary}</div>
                <div className="project-stack">
                  {p.stack.slice(0, 6).map((s) => <span key={s} className="chip chip-sm">{s}</span>)}
                  {p.stack.length > 6 && <span className="chip chip-sm chip-ghost">+{p.stack.length - 6}</span>}
                </div>
              </div>
              <div className="project-period">{lang === "ru" ? p.periodRu : p.period}</div>
              <div className="project-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          </Reveal>
        ))}
      </section>

      {selected && <ProjectDetail t={t} lang={lang} project={P.find(x => x.id === selected)} onClose={onClose} />}
    </PageFrame>
  );
};

const ProjectDetail = ({ t, lang, project, onClose }) => {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPadRight = body.style.paddingRight;
    // Reserve the scrollbar width so the page doesn't shift horizontally.
    const scrollbarW = window.innerWidth - html.clientWidth;
    // Lock scroll on body (not html) — this preserves the document's scroll
    // position. Locking html can clamp scrollY to 0 in some browsers.
    body.style.overflow = "hidden";
    if (scrollbarW > 0) body.style.paddingRight = scrollbarW + "px";
    window.addEventListener("keydown", onKey);
    return () => {
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPadRight;
      // Belt + braces: html overflow may have been pinned by a stale effect
      // in an earlier render — always clear it on unmount.
      html.style.overflow = prevHtmlOverflow || "";
      html.style.paddingRight = "";
      // Safety net: restore scroll if the browser clamped it.
      if (window.scrollY !== scrollY) window.scrollTo({ top: scrollY, behavior: "instant" });
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const highlights = lang === "ru" ? project.highlightsRu : project.highlights;
  const role = project.role === "junior" ? t.work.roleJunior : t.work.roleMiddle;

  return ReactDOM.createPortal(
    <div className="detail-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="detail" onClick={(e) => e.stopPropagation()}>
        <header className="detail-head">
          <div className="detail-num">{project.num}</div>
          <button className="detail-close" onClick={onClose} aria-label={t.work.detailClose}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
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
    document.body
  );
};

// ─────────────────── Contact ───────────────────
const ContactPage = ({ t, lang, accent }) => {
  const [copied, setCopied] = React.useState("");
  const items = [
    { key: "email",    label: t.contact.email,    val: "kirill.mikulich@gmail.com", href: "mailto:kirill.mikulich@gmail.com" },
    { key: "telegram", label: t.contact.telegram, val: "@mikulich_k", href: "https://t.me/mikulich_k" },
    { key: "github",   label: t.contact.github,   val: "github.com/mikulich-k", href: "https://github.com/mikulich-k" },
    { key: "linkedin", label: t.contact.linkedin, val: "linkedin.com/in/mikulich-k", href: "https://linkedin.com/in/mikulich-k" },
  ];

  const copy = (v, k) => {
    try { navigator.clipboard.writeText(v); } catch (e) {}
    setCopied(k);
    setTimeout(() => setCopied(""), 1400);
  };

  return (
    <PageFrame>
      <ScatterShapes page="contact" accent={accent} />
      <section className="contact-hero">
        <div className="heading-row">
          <div>
            <Kicker>{t.contact.kicker}</Kicker>
            <h1 className="hero-title" style={{ marginTop: 24 }}>
              <span className="line"><span className="word">{t.contact.h1_a}</span></span>
              <span className="line"><span className="word word-italic word-accent">{t.contact.h1_b}</span></span>
            </h1>
          </div>
          <div className="heading-shape"><WireShape shape="sphere" size={200} accent={accent} /></div>
        </div>
        <p className="contact-sub">{t.contact.sub}</p>
      </section>

      <section className="contacts">
        {items.map((it, i) => (
          <Reveal key={it.key} delay={i * 60} className="contact-row">
            <div className="contact-label">
              <MonoLabel>0{i + 1}</MonoLabel>
              <span className="contact-label-text">{it.label}</span>
            </div>
            <a className="contact-val" href={it.href} target="_blank" rel="noopener noreferrer">
              <span>{it.val}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M4 10L10 4M10 4H5M10 4V9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <button className="contact-copy" onClick={() => copy(it.val, it.key)}>
              {copied === it.key ? t.contact.copied : t.contact.copy}
            </button>
          </Reveal>
        ))}
      </section>

      <section className="contact-foot">
        <Reveal><p>{t.contact.availability}</p></Reveal>
      </section>
    </PageFrame>
  );
};

Object.assign(window, { HomePage, AboutPage, WorkPage, ContactPage, ScrollProgress, Reveal, MonoLabel, Kicker });
