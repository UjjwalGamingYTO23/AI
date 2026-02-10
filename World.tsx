
import React from 'react';
import { useStore } from '../store/useStore';
import { Cube } from './Block';

export const World = () => {
  const blocks = useStore((state) => state.blocks);

  return (
    <>
      {blocks.map((block, idx) => (
        <Cube key={`${block.pos.join('-')}-${idx}`} position={block.pos} type={block.type} />
      ))}
    </>
  );
};
