import React from 'react';
import { Kicker } from '../components/common/Kicker';
import { MonoLabel } from '../components/common/MonoLabel';
import { PageFrame } from '../components/common/PageFrame';
import { Reveal } from '../components/common/Reveal';
import { ScatterShapes, WireShape } from '../components/effects/shape3d';

export const ContactPage = ({ t, accent }) => {
  const [copied, setCopied] = React.useState('');
  const items = [
    {
      key: 'email',
      label: t.contact.email,
      val: 'mikulich_1998@bk.ru',
      href: 'mailto:mikulich_1998@bk.ru',
    },
    {
      key: 'telegram',
      label: t.contact.telegram,
      val: '@kirillmikulich',
      href: 'https://t.me/kirillmikulich',
    },
    {
      key: 'github',
      label: t.contact.github,
      val: 'github.com/KirillMikulich',
      href: 'https://github.com/KirillMikulich',
    },
  ];

  const copy = (v, k) => {
    try {
      navigator.clipboard.writeText(v);
    } catch (e) {}
    setCopied(k);
    setTimeout(() => setCopied(''), 1400);
  };

  return (
    <PageFrame>
      <ScatterShapes page="contact" accent={accent} />
      <section className="contact-hero">
        <div className="heading-row">
          <div>
            <Kicker>{t.contact.kicker}</Kicker>
            <h1 className="hero-title" style={{ marginTop: 24 }}>
              <span className="line">
                <span className="word">{t.contact.h1_a}</span>
              </span>
              <span className="line">
                <span className="word word-italic word-accent">{t.contact.h1_b}</span>
              </span>
            </h1>
          </div>
          <div className="heading-shape">
            <WireShape shape="sphere" size={200} accent={accent} />
          </div>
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
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M4 10L10 4M10 4H5M10 4V9"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button className="contact-copy" onClick={() => copy(it.val, it.key)}>
              {copied === it.key ? t.contact.copied : t.contact.copy}
            </button>
          </Reveal>
        ))}
      </section>

      <section className="contact-foot">
        <Reveal>
          <p>{t.contact.availability}</p>
        </Reveal>
      </section>
    </PageFrame>
  );
};
