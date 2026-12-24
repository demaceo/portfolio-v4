"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { CaseStudy } from "@/data/caseStudies";
import { PhoneFrame } from "./PhoneScreen";
import styles from "./CaseStudy.module.css";

type BeforeAfterProps = Pick<CaseStudy["iteration"], "before" | "after" | "caption">;

/** Two versions of one screen under a draggable divider (a range input, so arrow keys work). */
const BeforeAfter: React.FC<BeforeAfterProps> = ({ before, after, caption }) => {
  const [split, setSplit] = useState(50);

  return (
    <figure className={styles.compare} style={{ "--split": `${split}%` } as React.CSSProperties}>
      <PhoneFrame>
        <Image src={after.src} alt={after.alt} width={786} height={1704} sizes="320px" className={styles.screenImage} draggable={false} />
        <Image
          src={before.src}
          alt={before.alt}
          width={786}
          height={1704}
          sizes="320px"
          className={`${styles.screenImage} ${styles.beforeImage}`}
          draggable={false}
        />
        <span className={styles.divider} aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          className={styles.compareInput}
          aria-label="Compare the old and new review screens"
          aria-valuetext={`${split}% before, ${100 - split}% after`}
        />
      </PhoneFrame>
      <div className={styles.compareLabels} aria-hidden="true">
        <span>Before</span>
        <span>After</span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
};

export default BeforeAfter;
