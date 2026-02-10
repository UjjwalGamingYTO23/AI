
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { BlockType } from '../types';
import { blockMaterials } from './Textures';
import * as THREE from 'three';

interface BlockProps {
  position: [number, number, number];
  type: BlockType;
}

export const Cube: React.FC<BlockProps> = ({ position, type }) => {
  const [hover, setHover] = useState<number | null>(null);
  const addBlock = useStore((state) => state.addBlock);
  const removeBlock = useStore((state) => state.removeBlock);
  const activeTexture = useStore((state) => state.texture);

  const materials = Array.isArray(blockMaterials[type]) 
    ? blockMaterials[type].map((t: THREE.Texture) => <meshStandardMaterial key={t.uuid} map={t} transparent={type === 'glass'} opacity={type === 'glass' ? 0.6 : 1} color={hover !== null ? '#ccc' : 'white'} />)
    : <meshStandardMaterial map={blockMaterials[type]} transparent={type === 'glass'} opacity={type === 'glass' ? 0.6 : 1} color={hover !== null ? '#ccc' : 'white'} />;

  return (
    <mesh
      position={position}
      onPointerMove={(e) => {
        e.stopPropagation();
        setHover(Math.floor(e.faceIndex! / 2));
      }}
      onPointerOut={() => setHover(null)}
      onContextMenu={(e) => {
        // Right Click: Place block
        e.nativeEvent.preventDefault();
        e.stopPropagation();
        const clickedFace = Math.floor(e.faceIndex! / 2);
        const [bx, by, bz] = position;
        
        if (clickedFace === 0) addBlock(bx + 1, by, bz, activeTexture);
        else if (clickedFace === 1) addBlock(bx - 1, by, bz, activeTexture);
        else if (clickedFace === 2) addBlock(bx, by + 1, bz, activeTexture);
        else if (clickedFace === 3) addBlock(bx, by - 1, bz, activeTexture);
        else if (clickedFace === 4) addBlock(bx, by, bz + 1, activeTexture);
        else if (clickedFace === 5) addBlock(bx, by, bz - 1, activeTexture);
      }}
      onClick={(e) => {
        // Left Click: Break block
        if (e.button === 0) {
          e.stopPropagation();
          removeBlock(position[0], position[1], position[2]);
        }
      }}
    >
      <boxGeometry />
      {Array.isArray(materials) ? materials : materials}
    </mesh>
  );
};
