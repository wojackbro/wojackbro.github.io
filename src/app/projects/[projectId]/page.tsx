import { notFound } from 'next/navigation';
import ProjectClientContent from './ProjectClientContent';
import { projects } from '../../data/portfolio';

// Static export: any project id outside the list must 404, not throw.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ projectId: project.id }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = projects.find((entry) => entry.id === projectId);

  if (!project) {
    notFound();
  }

  return <ProjectClientContent project={project} />;
}
