
import { create } from 'zustand';
import { Block, BlockType, GameState } from '../types';

const getLocalStorage = (key: string) => JSON.parse(window.localStorage.getItem(key) || 'null');
const setLocalStorage = (key: string, value: any) => window.localStorage.setItem(key, JSON.stringify(value));

const generateInitialWorld = (): Block[] => {
  const initial: Block[] = [];
  const size = 10;
  for (let x = -size; x < size; x++) {
    for (let z = -size; z < size; z++) {
      initial.push({ pos: [x, 0, z], type: 'grass' });
      initial.push({ pos: [x, -1, z], type: 'dirt' });
      initial.push({ pos: [x, -2, z], type: 'stone' });
    }
  }
  return initial;
};

export const useStore = create<GameState>((set) => ({
  texture: 'grass',
  blocks: getLocalStorage('world') || generateInitialWorld(),
  setTexture: (texture: BlockType) => set(() => ({ texture })),
  addBlock: (x, y, z, type) => set((prev) => {
    const exists = prev.blocks.some(b => b.pos[0] === x && b.pos[1] === y && b.pos[2] === z);
    if (exists) return prev;
    const newBlocks = [...prev.blocks, { pos: [x, y, z], type }];
    setLocalStorage('world', newBlocks);
    return { blocks: newBlocks };
  }),
  removeBlock: (x, y, z) => set((prev) => {
    const newBlocks = prev.blocks.filter((block) => {
      const [bx, by, bz] = block.pos;
      return bx !== x || by !== y || bz !== z;
    });
    setLocalStorage('world', newBlocks);
    return { blocks: newBlocks };
  }),
  resetWorld: () => set(() => {
    const newWorld = generateInitialWorld();
    setLocalStorage('world', newWorld);
    return { blocks: newWorld };
  }),
}));
