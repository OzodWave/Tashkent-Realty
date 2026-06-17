import { notFound } from "next/navigation";
import { getProjectById } from "@/data/mockData";
import { ProjectDetailContent } from "@/components/project/ProjectDetailContent";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return [
    { id: "proj-assalom-sohil" },
    { id: "proj-harizma" },
    { id: "proj-kokcha" },
    { id: "proj-gulsaroy" },
    { id: "proj-nrg-maftun" },
    { id: "proj-5" },
    { id: "proj-6" },
    { id: "proj-7" },
    { id: "proj-8" },
    { id: "proj-9" },
    { id: "proj-10" },
  ];
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectById(params.id);
  if (!project) notFound();

  return <ProjectDetailContent project={project} />;
}
