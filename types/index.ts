export interface Location {
  id: number;
  name: string;
  lat: number;
  lng: number;
  type: 'russian' | 'ukrainian' | 'contested';
  status: string;
  description: string;
  lastUpdated: string;
  image: string;
  casualties: string;
  size: 'major' | 'medium' | 'small';
  locationIcon: 'city' | 'airport';
}

export interface ControlledRegion {
  name: string;
  coordinates: [number, number][];
}

export interface Movement {
  from: [number, number];
  to: [number, number];
  type: 'russian' | 'ukrainian' | 'contested';
  description: string;
  strength: 'low' | 'medium' | 'high';
}

export interface BattleLine {
  id: string;
  name: string;
  coordinates: [number, number][];
  type: 'frontline' | 'defensive' | 'border';
  intensity: 'active' | 'static' | 'fortified';
  lastUpdated: string;
}

export interface ConflictData {
  locations: Location[];
  controlledRegions: {
    russian: ControlledRegion[];
    ukrainian: ControlledRegion[];
    contested: ControlledRegion[];
  };
  battleLines: BattleLine[];
  movements: Movement[];
}

export interface MapLayerVisibility {
  russian: boolean;
  ukrainian: boolean;
  contested: boolean;
}

export type LocationType = 'russian' | 'ukrainian' | 'contested';

export interface MapProps {
  data: ConflictData;
  selectedLocation?: Location | null;
  onLocationSelect: (location: Location) => void;
}