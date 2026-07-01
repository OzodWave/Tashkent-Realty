import { PROJECT_IMAGES, getProjectImage, getProjectGallery } from "@/lib/projectImages";

describe("PROJECT_IMAGES", () => {
  it("maps known project IDs to image paths", () => {
    expect(PROJECT_IMAGES["proj-assalom-sohil"]).toBe("/images/projects/assalom_sohil.png");
    expect(PROJECT_IMAGES["proj-harizma"]).toBe("/images/projects/harizma.png");
    expect(PROJECT_IMAGES["proj-kokcha"]).toBe("/images/projects/kokcha.png");
    expect(PROJECT_IMAGES["proj-gulsaroy"]).toBe("/images/projects/gulsaroy.png");
  });

  it("all values are valid image paths", () => {
    Object.values(PROJECT_IMAGES).forEach((path) => {
      expect(path).toMatch(/^\/images\/projects\/.+\.png$/);
    });
  });
});

describe("getProjectImage", () => {
  it("returns the mapped image for known project IDs", () => {
    expect(getProjectImage("proj-assalom-sohil")).toBe("/images/projects/assalom_sohil.png");
    expect(getProjectImage("proj-harizma")).toBe("/images/projects/harizma.png");
  });

  it("returns a deterministic fallback for unknown IDs", () => {
    const img1 = getProjectImage("proj-unknown-1");
    const img2 = getProjectImage("proj-unknown-1");
    expect(img1).toBe(img2);
  });

  it("fallback image is from the fallback list", () => {
    const fallbacks = [
      "/images/projects/assalom_sohil.png",
      "/images/projects/harizma.png",
      "/images/projects/kokcha.png",
      "/images/projects/gulsaroy.png",
    ];
    const img = getProjectImage("proj-never-seen-before");
    expect(fallbacks).toContain(img);
  });

  it("different IDs may produce different fallbacks", () => {
    const results = new Set<string>();
    for (let i = 0; i < 100; i++) {
      results.add(getProjectImage(`proj-test-${i}`));
    }
    expect(results.size).toBeGreaterThan(1);
  });
});

describe("getProjectGallery", () => {
  it("returns array starting with the main project image", () => {
    const gallery = getProjectGallery("proj-assalom-sohil");
    expect(gallery[0]).toBe(getProjectImage("proj-assalom-sohil"));
  });

  it("returns 3 images for known projects", () => {
    expect(getProjectGallery("proj-assalom-sohil")).toHaveLength(3);
    expect(getProjectGallery("proj-harizma")).toHaveLength(3);
    expect(getProjectGallery("proj-kokcha")).toHaveLength(3);
  });

  it("penthouse/luxury projects get penthouse interior images", () => {
    const gallery = getProjectGallery("proj-nrg-maftun");
    expect(gallery).toContain("/images/projects/interior_penthouse.png");
  });

  it("family-oriented projects get cozy family interior images", () => {
    const gallery = getProjectGallery("proj-assalom-sohil");
    expect(gallery).toContain("/images/projects/interior_cozy_family.png");
  });

  it("other projects get generic modern interiors", () => {
    const gallery = getProjectGallery("proj-harizma");
    expect(gallery).toContain("/images/projects/interior_modern_1.png");
    expect(gallery).toContain("/images/projects/interior_modern_2.png");
  });

  it("returns 3 images for unknown projects", () => {
    const gallery = getProjectGallery("proj-unknown");
    expect(gallery).toHaveLength(3);
  });
});
