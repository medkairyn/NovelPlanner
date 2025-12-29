export interface Character {
  id: string;
  name: string;
  role: string;
  age?: string;
  description?: string;
  photo?: string;
}

export interface Organization {
  id: string;
  name: string;
  type: string;
  leaderId?: string;
  memberIds: string[];
  description?: string;
}

export interface Novel {
  id: string;
  title: string;
  genre?: string;
  synopsis?: string;
  coverImage?: string;
  createdAt: string;
  characters: Character[];
  plotPoints: PlotPoint[];
  locations: Location[];
  organizations: Organization[];
  references: string;
}

export interface PlotPoint {
  id: string;
  title: string;
  description: string;
  characterIds: string[];
  order: number;
}

export interface Location {
  id: string;
  name: string;
  description: string;
}