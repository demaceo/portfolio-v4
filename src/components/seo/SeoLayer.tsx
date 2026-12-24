import Link from "next/link";
import { APP_ROUTES, caseStudyPath, type AppKey } from "@/lib/constants/appRoutes";
import { EXTERNAL_LINKS } from "@/lib/constants/paths";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/constants/site";
import { aboutMePills, profileHighlights } from "@/data/aboutMePills";
import type { CaseStudy } from "@/data/caseStudies";
import principles from "@/data/principles";
import projects from "@/data/projects";
import services from "@/data/services";

/**
 * A plain-HTML mirror of what the page's overlays show, rendered on the server.
 *
 * The desktop is an interactive UI: its apps are overlays that only exist after JavaScript
 * runs and someone clicks, so the HTML a crawler (or a link-preview bot, or a reader with
 * scripts off) is given would otherwise be a title and a greeting, with no headings, no text
 * and no links. This layer gives every route a real `<h1>`, the actual copy, and crawlable
 * links, drawn from the same data modules the overlays render, so the two can't disagree.
 *
 * It is visually hidden (`.seo-layer`) and `inert`: it is not for people looking at the
 * screen, and `inert` keeps it out of the accessibility tree and the tab order, so screen
 * reader users get the live overlay rather than a second copy read out underneath it.
 */

const indexableRoutes = APP_ROUTES.filter((route) => route.indexable);

function SiteNav() {
  return (
    <nav aria-label="Portfolio sections">
      <ul>
        <li>
          <Link href="/" prefetch={false}>
            Home
          </Link>
        </li>
        {indexableRoutes.map((route) => (
          <li key={route.key}>
            <Link href={route.path} prefetch={false}>
              {route.title}
            </Link>
          </li>
        ))}
        <li>
          <a href={EXTERNAL_LINKS.GITHUB}>{SITE_NAME} on GitHub</a>
        </li>
        <li>
          <a href={EXTERNAL_LINKS.LINKEDIN}>{SITE_NAME} on LinkedIn</a>
        </li>
      </ul>
    </nav>
  );
}

function Home() {
  return (
    <>
      <h1>{SITE_TITLE}</h1>
      <p>{SITE_DESCRIPTION}</p>
      <p>
        Explore the desktop to see the work: About &amp; Mindset, Skills &amp; Services, and
        Projects, or get in touch.
      </p>
    </>
  );
}

function Mindset() {
  return (
    <>
      <h1>{`About ${SITE_NAME}`}</h1>
      <dl>
        {profileHighlights.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <h2>Strengths</h2>
      <ul>
        {aboutMePills.map((pill) => (
          <li key={pill.label}>
            <strong>{pill.label}.</strong> {pill.tooltip}
            {pill.link && (
              <>
                {" "}
                <a href={pill.link}>{pill.linkLabel ?? "Open link"}</a>
              </>
            )}
          </li>
        ))}
      </ul>
      <h2>Principles</h2>
      <ul>
        {principles.map((principle) => (
          <li key={principle.id}>
            <strong>{principle.title}</strong> {principle.description}
          </li>
        ))}
      </ul>
    </>
  );
}

function Skillset() {
  return (
    <>
      <h1>Skills &amp; Services</h1>
      {services.map((service) => (
        <article key={service.id}>
          <h2>{service.title}</h2>
          <p>{service.description}</p>
          {service.outcome && <p>{service.outcome}</p>}
        </article>
      ))}
    </>
  );
}

function Projects() {
  return (
    <>
      <h1>Projects</h1>
      {projects.map((project) => (
        <article key={project.id}>
          <h2>
            {project.link ? <a href={project.link}>{project.name}</a> : project.name}
          </h2>
          {project.yearRange && <p>{project.yearRange}</p>}
          <p>{project.description}</p>
          {project.caseStudySlug && (
            <p>
              <Link href={caseStudyPath(project.caseStudySlug)} prefetch={false}>
                {project.name} case study
              </Link>
            </p>
          )}
          {project.webLink && (
            <p>
              <a href={project.webLink}>Try {project.name} on the web</a>
            </p>
          )}
          {project.highlights && (
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
          {project.stackPreview && <p>Stack: {project.stackPreview.join(", ")}</p>}
        </article>
      ))}
    </>
  );
}

// Scrapbook is deliberately absent: it is photos and captions with nothing to summarise, so
// its route is `noindex` and shows only the shared navigation.
const CONTENT: Partial<Record<AppKey, () => React.JSX.Element>> = {
  mindset: Mindset,
  skillset: Skillset,
  projects: Projects,
};

/** The text of one case study, in reading order, from the same data the overlay renders. */
export function CaseStudySeoLayer({ study }: { study: CaseStudy }) {
  const { problem, walkthrough, decisions, iteration, engineering, outcome } = study;
  return (
    <main className="seo-layer" inert>
      <article>
        <h1>{`${study.project}: ${study.title}`}</h1>
        {study.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h2>{problem.title}</h2>
        {problem.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h2>{walkthrough.title}</h2>
        {walkthrough.chapters.map((chapter) => (
          <section key={chapter.title}>
            <h3>{chapter.title}</h3>
            {chapter.steps.map((step) => (
              <div key={step.title}>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
                {step.hotspots?.map((spot) => (
                  <p key={spot.title}>
                    <strong>{spot.title}.</strong> {spot.note}
                  </p>
                ))}
              </div>
            ))}
          </section>
        ))}
        <h2>{decisions.title}</h2>
        {decisions.items.map((item) => (
          <section key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <p>The easier option: {item.easier}</p>
          </section>
        ))}
        <h2>{iteration.title}</h2>
        <p>{`${iteration.stat.value} ${iteration.stat.label}`}</p>
        {iteration.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <ul>
          {iteration.changes.map((change) => (
            <li key={change}>{change}</li>
          ))}
        </ul>
        <h2>{engineering.title}</h2>
        {engineering.items.map((item) => (
          <section key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </section>
        ))}
        <h2>{outcome.title}</h2>
        {outcome.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <ul>
          {outcome.next.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{study.provenance}</p>
        {study.links.map((link) => (
          <p key={link.href}>
            <a href={link.href}>{link.label}</a>
          </p>
        ))}
      </article>
      <SiteNav />
    </main>
  );
}

export default function SeoLayer({ app }: { app: AppKey | null }) {
  const Content = app ? CONTENT[app] : Home;
  return (
    <main className="seo-layer" inert>
      {Content && <Content />}
      <SiteNav />
    </main>
  );
}
