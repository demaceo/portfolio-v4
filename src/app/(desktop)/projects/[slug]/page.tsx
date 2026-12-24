import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CaseStudySeoLayer } from "@/components/seo/SeoLayer";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { caseStudyPath } from "@/lib/constants/appRoutes";
import { pageMetadata } from "@/lib/seo";

// One page per case study in src/data/caseStudies; any other slug is a 404. As with the app
// routes, the overlay itself comes from the group layout (see `useModalState`), so this supplies
// only the metadata and the server-rendered text. `/projects` is still the `[app]` page.
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return pageMetadata({
    title: `${study.project}: ${study.title}`,
    description: study.description,
    path: caseStudyPath(study.slug),
    image: {
      url: `/case-studies/${study.slug}/og.jpg`,
      width: 1200,
      height: 630,
      alt: `${study.project} case study: ${study.title}`,
    },
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return <CaseStudySeoLayer study={study} />;
}
