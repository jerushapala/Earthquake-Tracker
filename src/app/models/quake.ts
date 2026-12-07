export interface Quake {
  id: string;
  mag: number;
  place: string;
  time: number;
  depthKm: number;
  lat: number;
  lon: number;
  url: string;
  state: string | null;
  felt: number | null;
  tsunami: boolean;
}

export interface UsgsFeature {
  id: string;
  properties: {
    mag: number | null;
    place: string | null;
    time: number;
    url: string;
    felt: number | null;
    tsunami: number;
  };
  geometry: { coordinates: [number, number, number] };
}

export interface UsgsResponse {
  features: UsgsFeature[];
}

export interface QuakeDetail extends Quake {
  magType: string | null;
  updated: number;
  cdi: number | null;
  mmi: number | null;
  alert: string | null;
  status: string;
  significance: number;
}

export interface UsgsDetailFeature extends UsgsFeature {
  properties: UsgsFeature['properties'] & {
    magType: string | null;
    updated: number;
    cdi: number | null;
    mmi: number | null;
    alert: string | null;
    status: string;
    sig: number;
  };
}