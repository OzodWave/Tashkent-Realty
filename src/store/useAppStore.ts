import { create } from "zustand";
import type { FilterState, Project } from "@/types";
import { DEFAULT_FILTERS } from "@/types";

interface AppState {
  filters: FilterState;
  selectedProject: Project | null;
  filterPanelOpen: boolean;
  toastMessage: string | null;
  map3DEnabled: boolean;
  mapViewFocused: boolean;

  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setSelectedProject: (project: Project | null) => void;
  setFilterPanelOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
  setMap3DEnabled: (enabled: boolean) => void;
  setMapViewFocused: (focused: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  filters: { ...DEFAULT_FILTERS },
  selectedProject: null,
  filterPanelOpen: false,
  toastMessage: null,
  map3DEnabled: true,
  mapViewFocused: false,

  setFilters: (partial) =>
    set((state) => ({ filters: { ...state.filters, ...partial } })),

  resetFilters: () => set({ filters: { ...DEFAULT_FILTERS } }),

  setSelectedProject: (project) => set({ selectedProject: project }),

  setFilterPanelOpen: (open) => set({ filterPanelOpen: open }),

  showToast: (message) => {
    set({ toastMessage: message });
    setTimeout(() => set({ toastMessage: null }), 3200);
  },

  clearToast: () => set({ toastMessage: null }),

  setMap3DEnabled: (enabled) => set({ map3DEnabled: enabled }),

  setMapViewFocused: (focused) => set({ mapViewFocused: focused }),
}));
