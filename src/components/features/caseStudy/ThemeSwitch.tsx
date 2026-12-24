import React from "react";
import type { ScreenTheme } from "@/data/caseStudies";
import styles from "./CaseStudy.module.css";

const OPTIONS: { key: ScreenTheme; label: string }[] = [
  { key: "dark", label: "Dark" },
  { key: "light", label: "Light" },
];

interface ThemeSwitchProps {
  theme: ScreenTheme;
  onChange: (theme: ScreenTheme) => void;
}

/** Switches every screen on the page between the app's own two themes. */
const ThemeSwitch: React.FC<ThemeSwitchProps> = ({ theme, onChange }) => (
  <div className={styles.themeSwitch} role="group" aria-label="App theme shown in the screens">
    {OPTIONS.map(({ key, label }) => (
      <button key={key} type="button" aria-pressed={theme === key} onClick={() => onChange(key)}>
        {label}
      </button>
    ))}
  </div>
);

export default ThemeSwitch;
