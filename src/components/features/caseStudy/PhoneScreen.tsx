"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import type { CaseStudyScreen, Hotspot, ScreenTheme } from "@/data/caseStudies";
import { screenSrc } from "@/data/caseStudies";
import { isTopmostOverlay, popOverlay, pushOverlay } from "@/lib/utils/overlayStack";
import styles from "./CaseStudy.module.css";

// The captures are 393 x 852 points at 2x.
const WIDTH = 786;
const HEIGHT = 1704;
const SIZES = "(max-width: 768px) 76vw, 320px";

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
}

/** The device outline. Drawn in CSS so one capture works at every size. */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children, className = "" }) => (
  <div className={`${styles.phone} ${className}`}>
    <div className={styles.phoneScreen}>{children}</div>
  </div>
);

interface ScreenImageProps {
  slug: string;
  screen: CaseStudyScreen;
  theme: ScreenTheme;
  priority?: boolean;
  className?: string;
  /** Empty alt, for a screen that is described right beside it. */
  decorative?: boolean;
}

export const ScreenImage: React.FC<ScreenImageProps> = ({
  slug,
  screen,
  theme,
  priority = false,
  className = "",
  decorative = false,
}) => (
  <Image
    src={screenSrc(slug, screen.id, theme)}
    alt={decorative ? "" : screen.alt}
    width={WIDTH}
    height={HEIGHT}
    sizes={SIZES}
    priority={priority}
    className={`${styles.screenImage} ${className}`}
    draggable={false}
  />
);

interface HotspotLayerProps {
  hotspots: Hotspot[];
}

/**
 * Numbered markers over a screen. Each is a real button that opens a short note about the
 * decision behind that spot. Mount it with a `key` per screen, so a note never outlives the
 * screen it describes.
 */
export const HotspotLayer: React.FC<HotspotLayerProps> = ({ hotspots }) => {
  const [open, setOpen] = useState<number | null>(null);
  const noteId = useId();
  const overlayId = useRef(Symbol("hotspot-note")).current;
  const active = open === null ? null : hotspots[open];
  const isOpen = active !== null;

  // An open note joins the overlay stack, so the first Escape closes it and the next one closes
  // the case study. (AppView listens on `document`, where stopPropagation can't hold it back.)
  useEffect(() => {
    if (!isOpen) return;
    pushOverlay(overlayId);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isTopmostOverlay(overlayId)) setOpen(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      popOverlay(overlayId);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, overlayId]);

  return (
    <div className={styles.hotspots}>
      {hotspots.map((spot, i) => (
        <button
          key={spot.title}
          type="button"
          className={styles.marker}
          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
          aria-expanded={open === i}
          aria-controls={noteId}
          aria-label={`Note ${i + 1}: ${spot.title}`}
          onClick={() => setOpen((current) => (current === i ? null : i))}
        >
          <span aria-hidden="true">{i + 1}</span>
        </button>
      ))}
      <div
        id={noteId}
        role="status"
        className={styles.noteSlot}
        // Keep the note off the part of the screen it is about.
        data-place={active && active.y > 50 ? "top" : "bottom"}
      >
        {active && (
          <div className={styles.note}>
            <strong>{active.title}</strong>
            <p>{active.note}</p>
          </div>
        )}
      </div>
    </div>
  );
};
