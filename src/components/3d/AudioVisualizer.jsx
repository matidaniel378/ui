import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const AudioVisualizer = ({ audioData, state }) => {
  const ringGroupRef = useRef();

  // Create 5 concentric circular line loops for audio visualization
  const ringGeometries = useMemo(() => {
    const SEGMENTS = 64;
    const radii = [4.2, 4.8, 5.4, 6.0, 6.6];

    return radii.map((radius) => {
      const positions = new Float32Array((SEGMENTS + 1) * 3);
      for (let i = 0; i <= SEGMENTS; i++) {
        const theta = (i / SEGMENTS) * Math.PI * 2;
        positions[i * 3] = Math.cos(theta) * radius;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = Math.sin(theta) * radius;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return { geo, radius, SEGMENTS };
    });
  }, []);

  const ringRefs = useRef([]);

  useFrame((stateCtx) => {
    const time = stateCtx.clock.getElapsedTime();
    const data = audioData ? audioData.data : null;
    const level = audioData ? audioData.level : 0.1;

    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.y = time * 0.2;
    }

    ringGeometries.forEach((item, ringIdx) => {
      const lineMesh = ringRefs.current[ringIdx];
      if (!lineMesh) return;

      const posAttr = lineMesh.geometry.attributes.position;
      const arr = posAttr.array;
      const { radius, SEGMENTS } = item;

      for (let i = 0; i <= SEGMENTS; i++) {
        const theta = (i / SEGMENTS) * Math.PI * 2;
        const i3 = i * 3;

        // Extract frequency spectrum data index
        const freqVal = data ? data[(i + ringIdx * 8) % data.length] / 255.0 : level;
        
        // Sine wave modulation + audio peak height
        const wave = Math.sin(theta * (4 + ringIdx) + time * 6.0) * (0.1 + freqVal * 0.8);
        const currentRadius = radius + wave * 0.3;

        arr[i3] = Math.cos(theta) * currentRadius;
        arr[i3 + 1] = wave * (1.2 + level * 1.5);
        arr[i3 + 2] = Math.sin(theta) * currentRadius;
      }

      posAttr.needsUpdate = true;
    });
  });

  const getRingColor = (idx) => {
    if (state === 'overdrive') return '#ff0055';
    if (state === 'voice') return idx % 2 === 0 ? '#00ffaa' : '#00f3ff';
    return idx % 2 === 0 ? '#00f3ff' : '#ff007f';
  };

  return (
    <group ref={ringGroupRef} position={[0, -0.5, 0]}>
      {ringGeometries.map((item, idx) => (
        <line
          key={idx}
          ref={(el) => (ringRefs.current[idx] = el)}
          geometry={item.geo}
        >
          <lineBasicMaterial
            color={getRingColor(idx)}
            linewidth={2}
            transparent
            opacity={0.6 + (audioData ? audioData.level : 0.1) * 0.4}
          />
        </line>
      ))}
    </group>
  );
};
