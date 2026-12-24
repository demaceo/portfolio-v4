"use client";

import React, { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faAppStoreIos } from "@fortawesome/free-brands-svg-icons";
import { AppView } from "@/components/features/shell";
import { getCaseStudy, screenSrc, type CaseStudy, type ScreenTheme } from "@/data/caseStudies";
import { PhoneFrame, ScreenImage } from "./PhoneScreen";
import BeforeAfter from "./BeforeAfter";
import Walkthrough from "./Walkthrough";
import styles from "./CaseStudy.module.css";

interface CaseStudyAppViewProps {
  slug: string;
  onClose: () => void;
}

const LINK_ICON = { appstore: faAppStoreIos, website: faGlobe } as const;

function ProductLinks({ study }: { study: CaseStudy }) {
  if (study.links.length === 0) return null;
  return (
    <div className={styles.links}>
      {study.links.map((link, i) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={i === 0 ? styles.primaryLink : styles.secondaryLink}
          aria-label={`${link.label}: ${study.project} (opens in a new tab)`}
        >
          <FontAwesomeIcon icon={LINK_ICON[link.kind]} aria-hidden="true" />
          {link.label}
        </a>
      ))}
    </div>
  );
}

/**
 * One case study, full screen inside the desktop, at /projects/<slug>. It renders whatever is in
 * src/data/caseStudies: nothing here is specific to a project.
 */
const CaseStudyAppView: React.FC<CaseStudyAppViewProps> = ({ slug, onClose }) => {
  const study = getCaseStudy(slug);
  const [theme, setTheme] = useState<ScreenTheme>("dark");
  const walkthroughRef = useRef<HTMLElement>(null);
  const decisionsRef = useRef<HTMLElement>(null);
  const iterationRef = useRef<HTMLElement>(null);

  if (!study) return null;

  // Buttons, not #hash links: a hash would add a history entry, and Back should leave the page.
  const jumpTo = (ref: React.RefObject<HTMLElement | null>) => () => {
    ref.current?.scrollIntoView({ block: "start" });
    ref.current?.focus({ preventScroll: true });
  };

  const accent = { "--cs-from": study.accent.from, "--cs-to": study.accent.to } as React.CSSProperties;

  return (
    <AppView onClose={onClose} title={`${study.project} case study`} titleId="case-study-title">
      <article className={styles.page} style={accent}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{study.project} case study</p>
            <h2 className={styles.title}>{study.title}</h2>
            {study.summary.map((p) => (
              <p key={p} className={styles.lede}>
                {p}
              </p>
            ))}
            <ProductLinks study={study} />
            <dl className={styles.facts}>
              {study.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <nav className={styles.jumps} aria-label="Jump to a section">
              <button type="button" onClick={jumpTo(walkthroughRef)}>See it in use</button>
              <button type="button" onClick={jumpTo(decisionsRef)}>Key decisions</button>
              <button type="button" onClick={jumpTo(iterationRef)}>What changed</button>
            </nav>
          </div>
          <div className={styles.heroArt}>
            <PhoneFrame className={styles.heroBack}>
              <ScreenImage slug={slug} screen={study.hero.back} theme="light" priority />
            </PhoneFrame>
            <PhoneFrame className={styles.heroFront}>
              <ScreenImage slug={slug} screen={study.hero.front} theme="dark" priority />
            </PhoneFrame>
          </div>
        </header>

        <section className={styles.prose} aria-labelledby="cs-problem">
          <h2 id="cs-problem">{study.problem.title}</h2>
          <div>
            {study.problem.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section ref={walkthroughRef} tabIndex={-1} className={styles.section} aria-labelledby="cs-walkthrough">
          <div className={styles.sectionHead}>
            <h2 id="cs-walkthrough">{study.walkthrough.title}</h2>
            <p>{study.walkthrough.intro}</p>
          </div>
          <Walkthrough study={study} theme={theme} onThemeChange={setTheme} />
        </section>

        <section ref={decisionsRef} tabIndex={-1} className={styles.section} aria-labelledby="cs-decisions">
          <div className={styles.sectionHead}>
            <h2 id="cs-decisions">{study.decisions.title}</h2>
          </div>
          <div className={styles.decisions}>
            {study.decisions.items.map((item) => (
              <article key={item.title} className={styles.decision}>
                <div
                  role="img"
                  aria-label={item.crop.alt}
                  className={styles.crop}
                  style={{
                    backgroundImage: `url(${screenSrc(slug, item.crop.id, theme)})`,
                    backgroundPosition: `50% ${item.crop.focusY}%`,
                  }}
                />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <p className={styles.easier}>
                  <strong>The easier option</strong>
                  {item.easier}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section ref={iterationRef} tabIndex={-1} className={`${styles.section} ${styles.iteration}`} aria-labelledby="cs-iteration">
          <div>
            <h2 id="cs-iteration">{study.iteration.title}</h2>
            <p className={styles.stat}>
              <strong>{study.iteration.stat.value}</strong>
              <span>{study.iteration.stat.label}</span>
            </p>
            {study.iteration.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3>What changed</h3>
            <ul>
              {study.iteration.changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </div>
          <BeforeAfter
            before={study.iteration.before}
            after={study.iteration.after}
            caption={study.iteration.caption}
          />
        </section>

        <section className={styles.section} aria-labelledby="cs-engineering">
          <div className={styles.sectionHead}>
            <h2 id="cs-engineering">{study.engineering.title}</h2>
          </div>
          <dl className={styles.engineering}>
            {study.engineering.items.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.prose} aria-labelledby="cs-outcome">
          <h2 id="cs-outcome">{study.outcome.title}</h2>
          <div>
            {study.outcome.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3>What I&apos;d do next</h3>
            <ul>
              {study.outcome.next.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ProductLinks study={study} />
          </div>
        </section>

        <footer className={styles.footer}>
          <p>{study.provenance}</p>
          <button type="button" className={styles.secondaryLink} onClick={onClose}>
            Back to projects
          </button>
        </footer>
      </article>
    </AppView>
  );
};

export default CaseStudyAppView;
