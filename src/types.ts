export type ElementCategory = 
  | 'nao-metal'
  | 'gas-nobre'
  | 'metal-alcalino'
  | 'metal-alcalino-terroso'
  | 'semimetal'
  | 'halogenio'
  | 'metal-transicao'
  | 'outro-metal'
  | 'lantanideo'
  | 'actinideo';

export type ElementPhase = 'solido' | 'liquido' | 'gas' | 'sintetico';

export interface ChemicalElement {
  number: number;
  symbol: string;
  name: string;
  latinName?: string;
  category: ElementCategory;
  atomicMass: number;
  period: number;
  group: number; // 1 to 18 (0 for lanthanides/actinides display row)
  block: 's' | 'p' | 'd' | 'f';
  phase: ElementPhase;
  electronConfiguration: string;
  electronsPerShell: number[];
  electronegativity?: number; // Pauling scale
  density?: number; // g/cm³ or g/L for gases
  meltingPoint?: number; // in Kelvin or Celsius
  boilingPoint?: number;
  discoveryYear?: string | number;
  discoveredBy?: string;
  summary: string;
  applications: string[];
  safetyInfo?: string;
  youtubeVideoId: string; // YouTube video ID (e.g., '6rdmpxaA_1A' for Hydrogen, 'Hg2M2Jm8Cgg', etc.)
  characterName: string; // 3D Mascot Character name
  characterPersonality: string; // Personality phrase for 3D mascot speech bubble
  characterColor: string; // Hex color for 3D character light/glow
}

export interface QRScanResult {
  elementNumber: number;
  symbol: string;
  name: string;
  rawCode: string;
}
