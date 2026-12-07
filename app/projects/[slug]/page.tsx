import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectDetail } from '@/components/project-detail';
import {
  findProjectDetail,
  projectDetails,
} from '@/components/project-details';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return projectDetails.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = findProjectDetail(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Brandon Liu`,
    description: project.objective,
    openGraph: {
      title: `${project.title} | Brandon Liu`,
      description: project.objective,
      images: [project.image.src],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = findProjectDetail(slug);
  if (!project) notFound();

  return (
    <main className="content-page project-page">
      {/* Use browser navigation so the static homepage loads before resolving its anchor. */}
      {/* oxlint-disable-next-line next/no-html-link-for-pages */}
      <a className="project-back-link" href="/#projects">
        Back to projects
      </a>
      <ProjectDetail project={project} />
      <nav className="project-related" aria-label="More robot projects">
        {projectDetails
          .filter((item) => item.slug !== slug)
          .map((item) => (
            <Link key={item.slug} href={`/projects/${item.slug}`}>
              {item.title}
            </Link>
          ))}
      </nav>
    </main>
  );
}
