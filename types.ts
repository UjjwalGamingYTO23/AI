
export type PersonaType = 'AGRESSIVE' | 'BUILDER' | 'EXPLORER' | 'SURVIVOR' | 'COMPETITIVE';

export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    type: PersonaType;
  }[];
}

export interface PersonaProfile {
  name: string;
  tagline: string;
  strengths: string[];
  weaknesses: string[];
  bestPlaystyle: string;
  commonMistakes: string[];
  improvementTips: string[];
  color: string;
}

// Fixed: Added missing types for the Minecraft engine to resolve import errors
export type BlockType = 'grass' | 'dirt' | 'stone' | 'wood' | 'glass' | 'leaf';

export interface Block {
  pos: [number, number, number];
  type: BlockType;
}

export interface GameState {
  texture: BlockType;
  blocks: Block[];
  setTexture: (texture: BlockType) => void;
  addBlock: (x: number, y: number, z: number, type: BlockType) => void;
  removeBlock: (x: number, y: number, z: number) => void;
  resetWorld: () => void;
}
