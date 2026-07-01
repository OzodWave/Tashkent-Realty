"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import type { Project } from "@/types";
import { getCompanyById } from "@/data/mockData";
import { formatPriceShort } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Box, Map, AlertCircle } from "lucide-react";

const TASHKENT_CENTER: [number, number] = [69.2797, 41.3111];
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";

const PROJECTS_SOURCE = "projects-source";
const PROJECT_HIGHLIGHT_SOURCE = "project-highlight-source";
const ALL_BUILDINGS_SOURCE = "all-buildings-source";
const BUILDINGS_3D_LAYER = "3d-buildings";
const PROJECT_HIGHLIGHT_LAYER = "project-highlight-3d";
const ALL_PROJECT_BUILDINGS_LAYER = "all-project-buildings-layer";

interface MapboxProjectMapProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelectProject: (project: Project) => void;
}

function buildProjectsGeoJSON(projects: Project[]): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: projects.map((p) => ({
      type: "Feature",
      id: p.id,
      properties: {
        id: p.id,
        name: p.name,
        district: p.district,
        status: p.status,
        priceFrom: p.priceFrom,
        priceTo: p.priceTo,
        company: getCompanyById(p.companyId)?.name ?? "",
      },
      geometry: {
        type: "Point",
        coordinates: [p.longitude, p.latitude],
      },
    })),
  };
}

function buildHighlightGeoJSON(project: Project | null): GeoJSON.FeatureCollection {
  if (!project) return { type: "FeatureCollection", features: [] };

  const features: GeoJSON.Feature[] = project.buildings
    .filter((b) => b.footprint && b.footprint.length >= 4)
    .map((b) => ({
      type: "Feature",
      properties: {
        id: b.id,
        projectId: project.id,
        height: b.totalFloors * 3.2,
        base: 0,
        name: b.name,
      },
      geometry: {
        type: "Polygon",
        coordinates: [b.footprint!],
      },
    }));

  return { type: "FeatureCollection", features };
}

function buildAllBuildingsGeoJSON(projects: Project[]): GeoJSON.FeatureCollection {
  const features: GeoJSON.Feature[] = [];
  projects.forEach((project) => {
    project.buildings
      .filter((b) => b.footprint && b.footprint.length >= 4)
      .forEach((b) => {
        features.push({
          type: "Feature",
          properties: {
            id: b.id,
            projectId: project.id,
            height: b.totalFloors * 3.2,
            base: 0,
            name: b.name,
          },
          geometry: {
            type: "Polygon",
            coordinates: [b.footprint!],
          },
        });
      });
  });
  return { type: "FeatureCollection", features };
}



export function MapboxProjectMap({
  projects,
  selectedProjectId,
  onSelectProject,
}: MapboxProjectMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);

  const { map3DEnabled, setMap3DEnabled, setMapViewFocused, selectedProject, mapViewFocused } =
    useAppStore();

  const selected = projects.find((p) => p.id === selectedProjectId) ?? selectedProject;

  const resetCamera = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    setMapViewFocused(false);
    map.easeTo({
      center: TASHKENT_CENTER,
      zoom: 12,
      pitch: 0,
      bearing: 0,
      duration: 1400,
    });
  }, [setMapViewFocused]);

  const flyToProject = useCallback(
    (project: Project) => {
      const map = mapRef.current;
      if (!map) return;
      setMapViewFocused(true);

      const pitch = map3DEnabled ? 62 : 0;
      const zoom = map3DEnabled ? 17.5 : 15;

      map.easeTo({
        center: [project.longitude, project.latitude],
        zoom,
        pitch,
        bearing: map3DEnabled ? -20 : 0,
        duration: 1800,
        essential: true,
      });
    },
    [map3DEnabled, setMapViewFocused]
  );

  // Initialize map
  useEffect(() => {
    if (!MAPBOX_TOKEN || !containerRef.current || mapRef.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: TASHKENT_CENTER,
      zoom: 12,
      pitch: 0,
      bearing: 0,
      antialias: true,
    });

    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), "bottom-right");

    map.on("error", (e) => {
      const message = e.error?.message || "An unknown map error occurred";
      console.error("[MapboxProjectMap] Map error:", message);
      if (message.includes("access token") || message.includes("401") || message.includes("403")) {
        setMapError("Invalid or expired Mapbox token. Please check your NEXT_PUBLIC_MAPBOX_TOKEN.");
      }
    });

    map.on("load", () => {
      // Generic 3D city buildings from Mapbox vector tiles
      const layers = map.getStyle().layers;
      const labelLayerId = layers?.find(
        (l) => l.type === "symbol" && l.layout?.["text-field"]
      )?.id;

      map.addSource(PROJECTS_SOURCE, {
        type: "geojson",
        data: buildProjectsGeoJSON(projects),
      });

      map.addSource(PROJECT_HIGHLIGHT_SOURCE, {
        type: "geojson",
        data: buildHighlightGeoJSON(null),
      });

      map.addSource(ALL_BUILDINGS_SOURCE, {
        type: "geojson",
        data: buildAllBuildingsGeoJSON(projects),
      });

      if (!map.getLayer(BUILDINGS_3D_LAYER)) {
        map.addLayer(
          {
            id: BUILDINGS_3D_LAYER,
            source: "composite",
            "source-layer": "building",
            filter: ["==", "extrude", "true"],
            type: "fill-extrusion",
            minzoom: 14,
            paint: {
              "fill-extrusion-color": "#1e293b",
              "fill-extrusion-height": [
                "interpolate",
                ["linear"],
                ["zoom"],
                14,
                0,
                14.5,
                ["get", "height"],
              ],
              "fill-extrusion-base": ["get", "min_height"],
              "fill-extrusion-opacity": 0.20,
            },
          },
          labelLayerId
        );
        // Keep generic city buildings flat
        map.setLayoutProperty(BUILDINGS_3D_LAYER, "visibility", "none");
      }

      map.addLayer({
        id: ALL_PROJECT_BUILDINGS_LAYER,
        type: "fill-extrusion",
        source: ALL_BUILDINGS_SOURCE,
        paint: {
          "fill-extrusion-color": "#C9A96E",
          "fill-extrusion-height": ["get", "height"],
          "fill-extrusion-base": ["get", "base"],
          "fill-extrusion-opacity": 0.55,
        },
      });

      map.addLayer({
        id: PROJECT_HIGHLIGHT_LAYER,
        type: "fill-extrusion",
        source: PROJECT_HIGHLIGHT_SOURCE,
        paint: {
          "fill-extrusion-color": "#C9A96E",
          "fill-extrusion-height": ["get", "height"],
          "fill-extrusion-base": ["get", "base"],
          "fill-extrusion-opacity": 0.95,
        },
      });

      // Interactive Click and Hover handlers for all project buildings layer
      map.on("click", ALL_PROJECT_BUILDINGS_LAYER, (e) => {
        const feature = e.features?.[0];
        if (feature) {
          const projectId = feature.properties?.projectId;
          if (projectId) {
            const project = projects.find((p) => p.id === projectId);
            if (project) {
              onSelectProject(project);
              flyToProject(project);
            }
          }
        }
      });

      map.on("mouseenter", ALL_PROJECT_BUILDINGS_LAYER, () => {
        map.getCanvas().style.cursor = "pointer";
      });

      map.on("mouseleave", ALL_PROJECT_BUILDINGS_LAYER, () => {
        map.getCanvas().style.cursor = "";
      });

      // Interactive Click and Hover handlers for highlight layer
      map.on("click", PROJECT_HIGHLIGHT_LAYER, (e) => {
        const feature = e.features?.[0];
        if (feature) {
          const name = feature.properties?.name;
          const buildingId = feature.properties?.id;
          const projectId = feature.properties?.projectId;
          if (buildingId && projectId) {
            new mapboxgl.Popup({ offset: 15, closeButton: true })
              .setLngLat(e.lngLat)
              .setHTML(`
                <div style="padding: 12px 14px; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; min-width: 190px; background-color: #161B24; border-radius: 14px; border: 1px solid #2D3348; color: white;">
                  <h4 style="margin: 0 0 6px; font-size: 14px; font-weight: 700; color: #FAFAF8;">${name}</h4>
                  <p style="margin: 0 0 12px; font-size: 11px; color: #94A3B8; line-height: 1.4;">Select a unit and view details.</p>
                  <a href="/project/${projectId}/building/${buildingId}" style="display: inline-flex; align-items: center; justify-content: center; width: 100%; padding: 8px 12px; font-size: 11px; color: #1B2432; background-color: #C9A96E; font-weight: 700; border-radius: 8px; text-decoration: none; text-align: center; box-shadow: 0 4px 12px rgba(201,169,110,0.2);">
                    View Floor Plan & Units
                  </a>
                </div>
              `)
              .addTo(map);
          }
        }
      });

      map.on("mouseenter", PROJECT_HIGHLIGHT_LAYER, () => {
        map.getCanvas().style.cursor = "pointer";
      });

      map.on("mouseleave", PROJECT_HIGHLIGHT_LAYER, () => {
        map.getCanvas().style.cursor = "";
      });

      setMapReady(true);

    });

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update project markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    projects.forEach((project) => {
      const isSelected = project.id === selectedProjectId;
      const color = project.status === "ready" ? "#0C6E5F" : "#C9A96E";

      const el = document.createElement("button");
      el.className = "project-pin";
      el.setAttribute("aria-label", project.name);
      el.innerHTML = `
        <div style="
          position:relative;
          width:${isSelected ? 48 : 38}px;
          height:${isSelected ? 48 : 38}px;
          transform:translate(-50%,-100%);
          cursor:pointer;
          transition:transform 0.2s;
        ">
          <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none">
            ${isSelected ? `<circle cx="18" cy="18" r="17" stroke="${color}" stroke-width="2" opacity="0.7"/>` : ""}
            <path d="M18 2C11.373 2 6 7.373 6 14c0 8.25 12 20 12 20s12-11.75 12-20c0-6.627-5.373-12-12-12z" fill="${color}"/>
            <circle cx="18" cy="14" r="5" fill="#0f1117"/>
          </svg>
        </div>
      `;

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        onSelectProject(project);
        flyToProject(project);
      });

      const marker = new mapboxgl.Marker({ element: el, anchor: "bottom" })
        .setLngLat([project.longitude, project.latitude])
        .setPopup(
          new mapboxgl.Popup({ offset: 20, closeButton: false }).setHTML(`
            <div style="min-width:160px; font-family: 'Plus Jakarta Sans', system-ui, sans-serif;">
              <p style="font-weight:700;font-size:13px;margin:0 0 4px;color:#ffffff;">${project.name}</p>
              <p style="font-size:11px;opacity:0.6;margin:0 0 6px;color:#cccccc;">${project.district}</p>
              <p style="font-size:11px;color:#C9A96E;margin:0;font-weight:600;">${formatPriceShort(project.priceFrom)} – ${formatPriceShort(project.priceTo)}</p>
            </div>
          `)
        )
        .addTo(map);

      markersRef.current.push(marker);
    });

    const source = map.getSource(PROJECTS_SOURCE) as mapboxgl.GeoJSONSource;
    source?.setData(buildProjectsGeoJSON(projects));
  }, [projects, selectedProjectId, mapReady, onSelectProject, flyToProject]);


  // Update highlight layer when selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const source = map.getSource(PROJECT_HIGHLIGHT_SOURCE) as mapboxgl.GeoJSONSource;
    source?.setData(buildHighlightGeoJSON(selected ?? null));

    if (selected) {
      flyToProject(selected);
    }
  }, [selected, mapReady, flyToProject]);

  // Toggle 3D buildings visibility
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    if (map.getLayer(BUILDINGS_3D_LAYER)) {
      map.setLayoutProperty(
        BUILDINGS_3D_LAYER,
        "visibility",
        "none"
      );
    }
    if (map.getLayer(ALL_PROJECT_BUILDINGS_LAYER)) {
      map.setLayoutProperty(
        ALL_PROJECT_BUILDINGS_LAYER,
        "visibility",
        map3DEnabled ? "visible" : "none"
      );
    }
    if (map.getLayer(PROJECT_HIGHLIGHT_LAYER)) {
      map.setLayoutProperty(
        PROJECT_HIGHLIGHT_LAYER,
        "visibility",
        map3DEnabled ? "visible" : "none"
      );
    }

    if (selected && mapViewFocused) {
      map.easeTo({
        pitch: map3DEnabled ? 62 : 0,
        zoom: map3DEnabled ? 17.5 : 15,
        duration: 800,
      });
    }
  }, [map3DEnabled, mapReady, selected, mapViewFocused]);

  // 360-degree rotation animation around selected project
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    let animationFrameId: number;
    let rotationActive = false;

    if (selected && mapViewFocused) {
      rotationActive = true;
      let currentBearing = map.getBearing();

      const animate = () => {
        if (!rotationActive || !mapRef.current) return;
        currentBearing = (currentBearing + 0.15) % 360;
        map.setBearing(currentBearing);
        animationFrameId = requestAnimationFrame(animate);
      };

      // Delay start slightly to let the initial flyTo transition finish
      const timeoutId = setTimeout(() => {
        animate();
      }, 2000);

      // Stop rotation if user interacts
      const stopRotation = () => {
        rotationActive = false;
        cancelAnimationFrame(animationFrameId);
      };

      map.on("dragstart", stopRotation);
      map.on("zoomstart", stopRotation);
      map.on("pitchstart", stopRotation);
      map.on("rotatestart", stopRotation);

      return () => {
        clearTimeout(timeoutId);
        rotationActive = false;
        cancelAnimationFrame(animationFrameId);
        map.off("dragstart", stopRotation);
        map.off("zoomstart", stopRotation);
        map.off("pitchstart", stopRotation);
        map.off("rotatestart", stopRotation);
      };
    }
  }, [selected, mapViewFocused, mapReady]);


  if (!MAPBOX_TOKEN || MAPBOX_TOKEN === "pk.your_mapbox_token_here") {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-map-surface p-8 text-center">
        <AlertCircle className="h-12 w-12 text-accent-light mb-4" />
        <h2 className="font-display text-xl font-bold text-white mb-2">Mapbox Token Required</h2>
        <p className="text-sm text-white/50 max-w-md mb-4">
          Copy <code className="text-accent-light">.env.local.example</code> to{" "}
          <code className="text-accent-light">.env.local</code> and add your free Mapbox token
          to enable the 3D map experience.
        </p>
        <a
          href="https://account.mapbox.com/access-tokens/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-accent-light hover:underline"
        >
          Get a free token at mapbox.com →
        </a>
      </div>
    );
  }

  if (mapError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-map-surface p-8 text-center">
        <AlertCircle className="h-12 w-12 text-red-400 mb-4" />
        <h2 className="font-display text-xl font-bold text-white mb-2">Map Error</h2>
        <p className="text-sm text-white/50 max-w-md mb-4">{mapError}</p>
        <button
          onClick={() => {
            setMapError(null);
            mapRef.current?.remove();
            mapRef.current = null;
            setMapReady(false);
          }}
          className="text-sm text-accent-light hover:underline"
        >
          Retry loading map
        </button>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" />

      {/* 3D / 2D toggle */}
      <div className="absolute top-24 right-4 z-10 flex flex-col gap-2 md:top-20">
        <button
          onClick={() => setMap3DEnabled(!map3DEnabled)}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold backdrop-blur-md transition-all shadow-panel",
            map3DEnabled
              ? "bg-accent/20 border-accent-light/40 text-accent-light"
              : "bg-map-raised/90 border-map-border text-white/70"
          )}
        >
          {map3DEnabled ? <Box className="h-4 w-4" /> : <Map className="h-4 w-4" />}
          {map3DEnabled ? "3D" : "2D"}
        </button>

        {mapViewFocused && (
          <button
            onClick={() => {
              useAppStore.getState().setSelectedProject(null);
              resetCamera();
            }}
            className="rounded-xl border border-map-border bg-map-raised/90 px-3 py-2 text-xs font-medium text-white/70 backdrop-blur-md hover:text-white transition-colors shadow-panel"
          >
            ← Back to map
          </button>
        )}
      </div>
    </div>
  );
}
