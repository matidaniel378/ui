import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { createPlanetTexture, createRingTexture } from '../../utils/proceduralTextures';
import { playHoverSound, playClickSound } from '../../utils/audio';

export default function Planet({
  planet,
  onSelect,
  isSelected,
  isHovered,
  onHover,
  orbitPaused = false
}) {
  const groupRef = useRef();
  const meshRef = useRef();
  const angleRef = useRef(Math.random() * Math.PI * 2);
  const [localHover, setLocalHover] = useState(false);

  // Generate unique planet texture
  const planetTexture = useMemo(() => {
    return createPlanetTexture(planet.textureStyle, planet.color, planet.emissive);
  }, [planet.textureStyle, planet.color, planet.emissive]);

  // Generate planet ring texture if enabled
  const ringTexture = useMemo(() => {
    if (!planet.hasRings) return null;
    return createRingTexture(planet.ringColor || planet.color);
  }, [planet.hasRings, planet.ringColor, planet.color]);

  useFrame((state, delta) => {
    // Orbital motion around Sun core
    if (!orbitPaused) {
      angleRef.current += delta * planet.speed;
    }

    const currentAngle = angleRef.current;
    const x = Math.cos(currentAngle) * planet.distance;
    const z = Math.sin(currentAngle) * planet.distance;
    const y = Math.sin(currentAngle) * (planet.tilt || 0) * 2;

    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
    }

    // Self rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  const highlighted = isSelected || isHovered || localHover;

  return (
    <group ref={groupRef}>
      {/* Main Planet Mesh */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          playClickSound();
          onSelect(planet.id, groupRef.current ? groupRef.current.position : new THREE.Vector3());
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          setLocalHover(true);
          onHover(planet.id);
          playHoverSound();
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          setLocalHover(false);
          onHover(null);
        }}
      >
        <sphereGeometry args={[planet.size, 48, 48]} />
        <meshStandardMaterial
          map={planetTexture}
          emissive={planet.emissive}
          emissiveIntensity={highlighted ? 0.9 : 0.3}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>

      {/* Outer Atmosphere Glow */}
      <mesh scale={1.12}>
        <sphereGeometry args={[planet.size, 24, 24]} />
        <meshBasicMaterial
          color={planet.color}
          transparent
          opacity={highlighted ? 0.35 : 0.12}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Planetary Rings (if applicable) */}
      {planet.hasRings && (
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <ringGeometry args={[planet.size * 1.4, planet.size * 2.3, 64]} />
          <meshStandardMaterial
            map={ringTexture}
            color={planet.ringColor || planet.color}
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Spatial Screenspace Label */}
      <Html
        position={[0, planet.size + 1.2, 0]}
        center
        distanceFactor={22}
        zIndexRange={[80, 0]}
      >
        <button
          onClick={() => {
            playClickSound();
            onSelect(planet.id, groupRef.current ? groupRef.current.position : new THREE.Vector3());
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all duration-300 backdrop-blur-xl ${
            highlighted
              ? 'bg-slate-900/80 border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(0,243,255,0.4)] scale-110'
              : 'bg-black/40 border-white/20 text-white/80 hover:bg-slate-900/60 hover:border-cyan-400/60 hover:text-white'
          }`}
          style={{ borderColor: highlighted ? planet.color : undefined }}
        >
          <span
            className="w-2 h-2 rounded-full shadow-sm"
            style={{ backgroundColor: planet.color }}
          />
          <span className="font-semibold text-xs font-sans tracking-wide">
            {planet.name}
          </span>
        </button>
      </Html>
    </group>
  );
}
