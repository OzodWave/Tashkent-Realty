// NOTE: These unique assets are temporary high-fidelity placeholders inspired by actual luxury properties. They will be replaced by founder-provided site assets later.
export const PROJECT_IMAGES: Record<string, string> = {
  "proj-assalom-sohil": "/images/projects/assalom_sohil.png",
  "proj-harizma": "/images/projects/harizma.png",
  "proj-kokcha": "/images/projects/kokcha.png",
  "proj-gulsaroy": "/images/projects/gulsaroy.png",
  "proj-nrg-maftun": "/images/projects/nrg_maftun_exterior.png",
  "proj-5": "/images/projects/registan_gardens_exterior.png",
  "proj-8": "/images/projects/oq_saroy_skyline_exterior.png",
};

export function getProjectImage(projectId: string): string {
  if (PROJECT_IMAGES[projectId]) {
    return PROJECT_IMAGES[projectId];
  }
  
  // Fallbacks for other mock projects to avoid blank states
  const fallbacks = [
    "/images/projects/assalom_sohil.png",
    "/images/projects/harizma.png",
    "/images/projects/kokcha.png",
    "/images/projects/gulsaroy.png",
  ];
  
  // Deterministic fallback based on ID string
  let hash = 0;
  for (let i = 0; i < projectId.length; i++) {
    hash = projectId.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % fallbacks.length;
  return fallbacks[index];
}

export function getProjectGallery(projectId: string): string[] {
  const main = getProjectImage(projectId);
  
  // Penthouses and luxury towers get the high-end circular view penthouse images
  if (projectId === "proj-nrg-maftun" || projectId === "proj-8" || projectId === "proj-kokcha") {
    return [main, "/images/projects/interior_penthouse.png", "/images/projects/interior_modern_1.png"];
  }
  
  // Family-oriented comfort complexes get the cozy family interior layout
  if (projectId === "proj-assalom-sohil" || projectId === "proj-gulsaroy" || projectId === "proj-5") {
    return [main, "/images/projects/interior_cozy_family.png", "/images/projects/interior_modern_2.png"];
  }
  
  return [main, "/images/projects/interior_modern_1.png", "/images/projects/interior_modern_2.png"];
}

