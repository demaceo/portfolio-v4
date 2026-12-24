import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { Project } from "@/lib/types";
import styles from "./WebBadge.module.css";

/** The live web build of a project, or undefined when it has none. */
export function webBuildUrl(project: Project): string | undefined {
  return project.webLink;
}

/** Appended to a card's aria-label, which shadows the badge's own text. */
export const WEB_BADGE_LABEL = ", playable on the web";

interface WebBadgeProps {
  /**
   * "overlay" pins the badge to the top corner of an artwork card; "inline"
   * sits in a row of text, such as the list view's name row.
   */
  variant?: "overlay" | "inline";
  /**
   * Hide the badge from assistive tech. Pass it when the card's aria-label
   * already says so (WEB_BADGE_LABEL); omit it inside a button labelled by
   * its own text, so the badge is read there.
   */
  decorative?: boolean;
}

/**
 * A small marker on a project card that says the project can be tried in the
 * browser. It is not a link: the card opens the project popup, which holds
 * the "Try on web" button, and a link inside the card's button would nest one
 * interactive element in another.
 */
export default function WebBadge({ variant = "overlay", decorative }: WebBadgeProps) {
  return (
    <span
      className={`${styles.badge} ${variant === "overlay" ? styles.overlay : styles.inline}`}
      aria-hidden={decorative || undefined}
    >
      <FontAwesomeIcon icon={faGlobe} className={styles.icon} aria-hidden="true" />
      <span className={styles.text}>Web</span>
    </span>
  );
}
