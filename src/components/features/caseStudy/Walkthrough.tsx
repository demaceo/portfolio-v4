"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { CaseStudy, ScreenTheme } from "@/data/caseStudies";
import { useMediaQuery } from "@/hooks";
import { HotspotLayer, PhoneFrame, ScreenImage } from "./PhoneScreen";
import ThemeSwitch from "./ThemeSwitch";
import styles from "./CaseStudy.module.css";

// Below this the phone can't sit beside the text, so each step carries its own screen.
export const STACKED_QUERY = "(max-width: 860px)";

interface WalkthroughProps {
  study: CaseStudy;
  theme: ScreenTheme;
  onThemeChange: (theme: ScreenTheme) => void;
}

/**
 * The user journey. On wide screens one phone stays put while the steps scroll past it and
 * its screen follows the step being read; on narrow ones every step shows its own phone.
 */
const Walkthrough: React.FC<WalkthroughProps> = ({ study, theme, onThemeChange }) => {
  const { walkthrough, slug } = study;
  const stacked = useMediaQuery(STACKED_QUERY);
  const steps = useMemo(() => walkthrough.chapters.flatMap((c) => c.steps), [walkthrough]);
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (stacked) return;
    // A thin band across the middle of the viewport: whichever step crosses it is being read.
    // The root is the browser viewport even though the page scrolls in its own container,
    // because intersection is clipped by scrolling ancestors anyway.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-49% 0px -49% 0px" }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [stacked, steps]);

  const step = steps[active];
  // Index of each chapter's first step in the flat list.
  const offsets = walkthrough.chapters.map((_, i) =>
    walkthrough.chapters.slice(0, i).reduce((n, c) => n + c.steps.length, 0)
  );

  return (
    <div className={styles.walkthrough}>
      <div className={styles.steps}>
        {walkthrough.chapters.map((chapter, c) => (
          <section key={chapter.title} aria-labelledby={`chapter-${c}`}>
            <h3 id={`chapter-${c}`} className={styles.chapter}>
              {chapter.title}
            </h3>
            <ol className={styles.stepList} start={offsets[c] + 1}>
              {chapter.steps.map((s, i) => {
                const index = offsets[c] + i;
                return (
                  <li
                    key={s.title}
                    ref={(el) => {
                      stepRefs.current[index] = el;
                    }}
                    data-index={index}
                    data-active={!stacked && index === active}
                    className={styles.step}
                  >
                    <h4>{s.title}</h4>
                    <p>{s.body}</p>
                    {stacked && (
                      <PhoneFrame className={styles.stepPhone}>
                        <ScreenImage slug={slug} screen={s.screen} theme={theme} />
                        {s.hotspots && <HotspotLayer hotspots={s.hotspots} />}
                      </PhoneFrame>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <div className={styles.stage}>
        <ThemeSwitch theme={theme} onChange={onThemeChange} />
        {!stacked && (
          <>
            <PhoneFrame>
              {steps.map((s, i) =>
                // The step being read and its neighbours: the next screen is ready before it is
                // needed, and the rest are never downloaded by someone who doesn't get there.
                Math.abs(i - active) <= 1 ? (
                  <ScreenImage
                    key={s.screen.id}
                    slug={slug}
                    screen={s.screen}
                    theme={theme}
                    decorative={i !== active}
                    className={i === active ? styles.screenOn : styles.screenOff}
                  />
                ) : null
              )}
              {step.hotspots && <HotspotLayer key={active} hotspots={step.hotspots} />}
            </PhoneFrame>
            <p className={styles.stepCount} aria-hidden="true">
              {active + 1} / {steps.length}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Walkthrough;
