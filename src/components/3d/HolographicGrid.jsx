import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const HolographicGrid = ({ state }) => {
  const gridRef = useRef();

  useFrame((stateCtx) => {
    const time = stateCtx.clock.getElapsedTime();
    if (gridRef.current) {
      gridRef.current.position.z = (time * 1.5) % 2.0;
    }
  });

  const gridColor = state === 'overdrive' ? '#ff0055' : state === 'voice' ? '#00ffaa' : '#00f3ff';

  return (
    <group position={[0, -4.5, 0]}>
      {/* Moving Grid Floor */}
      <group ref={gridRef}>
        <gridHelper
          args={[60, 60, gridColor, '#0a2540']}
          position={[0, 0, 0]}
        />
      </group>

      {/* Cyber Horizon Glow plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -15]}>
        <planeGeometry args={[60, 30]} />
        <meshBasicMaterial
          color={gridColor}
          transparent
          opacity={0.08}
        />
      </mesh>
    </group>
  );
};
