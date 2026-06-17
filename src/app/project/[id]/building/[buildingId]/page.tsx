import { notFound } from "next/navigation";
import {
  getProjectById,
  getBuildingById,
  getCompanyById,
} from "@/data/mockData";
import { BuildingSelectorPage } from "@/components/building/BuildingSelectorPage";

interface PageProps {
  params: { id: string; buildingId: string };
}

export default function BuildingPage({ params }: PageProps) {
  const project = getProjectById(params.id);
  const building = getBuildingById(params.id, params.buildingId);

  if (!project || !building) notFound();

  const company = getCompanyById(project.companyId);

  return (
    <BuildingSelectorPage
      project={project}
      building={building}
      company={company}
    />
  );
}
