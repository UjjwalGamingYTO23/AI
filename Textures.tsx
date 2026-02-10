
import * as THREE from 'three';

// Procedural pixel textures to avoid copyright but keep the aesthetic
const createPixelTexture = (colors: string[], size = 16) => {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d')!;

  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      context.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      context.fillRect(x, y, 1, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
};

const grassTopColors = ['#5e9b33', '#4e8b23', '#6eb143', '#558b2f'];
const grassSideColors = ['#795548', '#8d6e63', '#5d4037', '#5e9b33']; // Top of side is green
const dirtColors = ['#795548', '#8d6e63', '#6d4c41', '#5d4037'];
const stoneColors = ['#9e9e9e', '#bdbdbd', '#757575', '#808080'];
const woodColors = ['#5d4037', '#4e342e', '#6d4c41', '#3e2723'];
const leafColors = ['#2e7d32', '#1b5e20', '#388e3c', '#43a047'];
const glassColors = ['#e1f5fe88', '#b3e5fc88', '#ffffff44'];

export const textures = {
  grassTop: createPixelTexture(grassTopColors),
  grassSide: createPixelTexture(grassSideColors),
  dirt: createPixelTexture(dirtColors),
  stone: createPixelTexture(stoneColors),
  wood: createPixelTexture(woodColors),
  leaf: createPixelTexture(leafColors),
  glass: createPixelTexture(glassColors),
};

export const blockMaterials: Record<string, any> = {
  grass: [
    textures.grassSide, // pos x
    textures.grassSide, // neg x
    textures.grassTop,  // pos y
    textures.dirt,      // neg y
    textures.grassSide, // pos z
    textures.grassSide, // neg z
  ],
  dirt: textures.dirt,
  stone: textures.stone,
  wood: textures.wood,
  leaf: textures.leaf,
  glass: textures.glass,
};
