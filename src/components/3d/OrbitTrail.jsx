import React, { useMemo } from 'react';
import * as THREE from 'three';

export default function OrbitTrail({ distance, tilt = 0, color = "#00f3ff", isHighlighted = false }) {
  const linePoints = useMemo(() => {
    const points = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const x = Math.cos(theta) * distance;
      const z = Math.sin(theta) * distance;
      const y = Math.sin(theta) * tilt * 2;
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }, [distance, tilt]);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(linePoints);
  }, [linePoints]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={isHighlighted ? 0.85 : 0.25}
        linewidth={isHighlighted ? 2 : 1}
        blending={THREE.AdditiveBlending}
      />
    </line>
  );
}
