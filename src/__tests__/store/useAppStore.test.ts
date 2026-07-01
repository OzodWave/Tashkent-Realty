import { useAppStore } from "@/store/useAppStore";
import { DEFAULT_FILTERS } from "@/types";
import type { Project } from "@/types";

const makeProject = (overrides: Partial<Project> = {}): Project => ({
  id: "proj-test",
  companyId: "co-1",
  name: "Test Project",
  district: "Yunusabad",
  address: "Tashkent, Yunusabad",
  latitude: 41.35,
  longitude: 69.28,
  status: "under_construction",
  completionDate: "2026-12",
  priceFrom: 500_000_000,
  priceTo: 1_200_000_000,
  totalUnits: 100,
  soldUnits: 40,
  coverImageDescription: "test",
  description: "test project",
  propertyClass: "comfort",
  featured: false,
  buildings: [],
  bedsMin: 1,
  bedsMax: 4,
  bathsMin: 1,
  bathsMax: 3,
  areaMin: 40,
  areaMax: 150,
  plannedPercent: 20,
  builtPercent: 40,
  completedPercent: 40,
  timelineStart: "2023-10",
  timelineEnd: "2026-12",
  ...overrides,
});

describe("useAppStore", () => {
  beforeEach(() => {
    useAppStore.setState({
      filters: { ...DEFAULT_FILTERS },
      selectedProject: null,
      filterPanelOpen: false,
      toastMessage: null,
      map3DEnabled: true,
      mapViewFocused: false,
    });
  });

  describe("initial state", () => {
    it("has default filters", () => {
      const state = useAppStore.getState();
      expect(state.filters).toEqual(DEFAULT_FILTERS);
    });

    it("has no selected project", () => {
      expect(useAppStore.getState().selectedProject).toBeNull();
    });

    it("has filter panel closed", () => {
      expect(useAppStore.getState().filterPanelOpen).toBe(false);
    });

    it("has no toast message", () => {
      expect(useAppStore.getState().toastMessage).toBeNull();
    });

    it("has 3D mode enabled", () => {
      expect(useAppStore.getState().map3DEnabled).toBe(true);
    });

    it("has map view not focused", () => {
      expect(useAppStore.getState().mapViewFocused).toBe(false);
    });
  });

  describe("setFilters", () => {
    it("merges partial filter updates", () => {
      useAppStore.getState().setFilters({ search: "test" });
      expect(useAppStore.getState().filters.search).toBe("test");
      expect(useAppStore.getState().filters.districts).toEqual([]);
    });

    it("updates multiple filter fields", () => {
      useAppStore.getState().setFilters({
        search: "query",
        districts: ["Yunusabad"],
        status: "ready",
      });
      const filters = useAppStore.getState().filters;
      expect(filters.search).toBe("query");
      expect(filters.districts).toEqual(["Yunusabad"]);
      expect(filters.status).toBe("ready");
    });
  });

  describe("resetFilters", () => {
    it("resets filters to defaults", () => {
      useAppStore.getState().setFilters({ search: "test", status: "ready" });
      useAppStore.getState().resetFilters();
      expect(useAppStore.getState().filters).toEqual(DEFAULT_FILTERS);
    });
  });

  describe("setSelectedProject", () => {
    it("sets a project", () => {
      const project = makeProject();
      useAppStore.getState().setSelectedProject(project);
      expect(useAppStore.getState().selectedProject).toEqual(project);
    });

    it("clears a project with null", () => {
      useAppStore.getState().setSelectedProject(makeProject());
      useAppStore.getState().setSelectedProject(null);
      expect(useAppStore.getState().selectedProject).toBeNull();
    });
  });

  describe("setFilterPanelOpen", () => {
    it("opens the filter panel", () => {
      useAppStore.getState().setFilterPanelOpen(true);
      expect(useAppStore.getState().filterPanelOpen).toBe(true);
    });

    it("closes the filter panel", () => {
      useAppStore.getState().setFilterPanelOpen(true);
      useAppStore.getState().setFilterPanelOpen(false);
      expect(useAppStore.getState().filterPanelOpen).toBe(false);
    });
  });

  describe("showToast / clearToast", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it("sets a toast message", () => {
      useAppStore.getState().showToast("Hello!");
      expect(useAppStore.getState().toastMessage).toBe("Hello!");
    });

    it("auto-clears toast after 3200ms", () => {
      useAppStore.getState().showToast("Auto clear");
      expect(useAppStore.getState().toastMessage).toBe("Auto clear");
      jest.advanceTimersByTime(3200);
      expect(useAppStore.getState().toastMessage).toBeNull();
    });

    it("clearToast removes immediately", () => {
      useAppStore.getState().showToast("Clear me");
      useAppStore.getState().clearToast();
      expect(useAppStore.getState().toastMessage).toBeNull();
    });
  });

  describe("setMap3DEnabled", () => {
    it("disables 3D mode", () => {
      useAppStore.getState().setMap3DEnabled(false);
      expect(useAppStore.getState().map3DEnabled).toBe(false);
    });

    it("re-enables 3D mode", () => {
      useAppStore.getState().setMap3DEnabled(false);
      useAppStore.getState().setMap3DEnabled(true);
      expect(useAppStore.getState().map3DEnabled).toBe(true);
    });
  });

  describe("setMapViewFocused", () => {
    it("sets map view focused", () => {
      useAppStore.getState().setMapViewFocused(true);
      expect(useAppStore.getState().mapViewFocused).toBe(true);
    });

    it("unfocuses map view", () => {
      useAppStore.getState().setMapViewFocused(true);
      useAppStore.getState().setMapViewFocused(false);
      expect(useAppStore.getState().mapViewFocused).toBe(false);
    });
  });
});
