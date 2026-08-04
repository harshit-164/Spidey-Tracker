import { importLibrary, setOptions } from "@googlemaps/js-api-loader";

import type { SpideyEvent } from "@/data/events";
import { trackerDefaultLocation } from "@/data/locations";
import { getMarkerAsset } from "@/components/MapMarker";

const retroMapStyles: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#091632" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#091632" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#719bb7" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#29476d" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#15385d" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#0b2240" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#061125" }] },
];

let configuredApiKey: string | undefined;

type MarkerInstance = google.maps.Marker | google.maps.marker.AdvancedMarkerElement;

export type LiveMapController = {
  renderMarkers: (events: SpideyEvent[], selectedId?: string) => void;
  centerOnDefault: () => void;
  showGlobal: (events: SpideyEvent[]) => void;
  destroy: () => void;
};

function advancedMarkerContent(event: SpideyEvent, selectedId?: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `google-pixel-marker${event.id === selectedId ? " is-selected" : ""}`;
  button.ariaLabel = `${event.title}, ${event.city}`;

  const image = document.createElement("img");
  image.src = getMarkerAsset(event);
  image.alt = "";
  image.width = 42;
  image.height = 42;
  button.appendChild(image);
  return button;
}

/** Loads Maps only after the map screen is visible, keeping the no-key experience fully local. */
export async function createGoogleMap(
  container: HTMLElement,
  apiKey: string,
  mapId: string | undefined,
  onSelect: (id: string) => void,
): Promise<LiveMapController> {
  if (!configuredApiKey) {
    setOptions({ key: apiKey, v: "weekly" });
    configuredApiKey = apiKey;
  }
  if (configuredApiKey !== apiKey) {
    throw new Error("Google Maps loader has already been configured with a different API key.");
  }
  const { Map } = (await importLibrary("maps")) as google.maps.MapsLibrary;
  const map = new Map(container, {
    center: { lat: trackerDefaultLocation.lat, lng: trackerDefaultLocation.lng },
    zoom: trackerDefaultLocation.zoom,
    mapId: mapId || undefined,
    styles: mapId ? undefined : retroMapStyles,
    disableDefaultUI: true,
    gestureHandling: "cooperative",
    keyboardShortcuts: false,
    clickableIcons: false,
    backgroundColor: "#07152f",
  });

  const markers: MarkerInstance[] = [];
  let AdvancedMarkerElement: typeof google.maps.marker.AdvancedMarkerElement | undefined;
  if (mapId) {
    const library = (await importLibrary("marker")) as google.maps.MarkerLibrary;
    AdvancedMarkerElement = library.AdvancedMarkerElement;
  }

  const clearMarkers = () => {
    markers.splice(0).forEach((marker) => {
      if (marker instanceof google.maps.Marker) marker.setMap(null);
      else marker.map = null;
    });
  };

  const renderMarkers = (events: SpideyEvent[], selectedId?: string) => {
    clearMarkers();
    events.forEach((event) => {
      const position = { lat: event.lat, lng: event.lng };
      if (AdvancedMarkerElement) {
        const content = advancedMarkerContent(event, selectedId);
        content.addEventListener("click", () => onSelect(event.id));
        markers.push(new AdvancedMarkerElement({ map, position, content, title: event.title }));
        return;
      }

      const marker = new google.maps.Marker({
        map,
        position,
        title: event.title,
        icon: {
          url: getMarkerAsset(event),
          scaledSize: new google.maps.Size(42, 42),
          anchor: new google.maps.Point(21, 36),
        },
        optimized: false,
        zIndex: event.id === selectedId ? 100 : undefined,
      });
      marker.addListener("click", () => onSelect(event.id));
      markers.push(marker);
    });
  };

  return {
    renderMarkers,
    centerOnDefault: () => {
      map.panTo({ lat: trackerDefaultLocation.lat, lng: trackerDefaultLocation.lng });
      map.setZoom(trackerDefaultLocation.zoom);
    },
    showGlobal: (events) => {
      const bounds = new google.maps.LatLngBounds();
      events.forEach((event) => bounds.extend({ lat: event.lat, lng: event.lng }));
      if (!bounds.isEmpty()) map.fitBounds(bounds, 56);
    },
    destroy: clearMarkers,
  };
}
