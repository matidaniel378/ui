import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { createPlanetTexture } from '../../utils/proceduralTextures';

export default function SunCore({ data, onSelectCenter, isSelected }) {
  const sunRef = useRef();
  const atmosphereRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  const sunTexture = useMemo(() => {
    return createPlanetTexture('sunPlasma', '#ea580c', '#fb923c');
  }, []);

  useFrame((state, delta) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.08;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y -= delta * 0.04;
      atmosphereRef.current.rotation.z += delta * 0.02;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x += delta * 0.12;
      ring2Ref.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Sun Light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={8.0}
        distance={150}
        color="#fdba74"
        decay={1.2}
      />

      {/* Sun Body Core */}
      <mesh
        ref={sunRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelectCenter();
        }}
        cursor="pointer"
      >
        <sphereGeometry args={[3.2, 64, 64]} />
        <meshStandardMaterial
          map={sunTexture}
          emissive="#ea580c"
          emissiveIntensity={1.8}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>

      {/* Coronal Glow Atmosphere */}
      <mesh ref={atmosphereRef} scale={1.15}>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial
          color="#f97316"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Pulsing Outer Energy Shield */}
      <mesh scale={1.28}>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Energy Ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <ringGeometry args={[4.4, 4.6, 64]} />
        <meshBasicMaterial
          color="#00f3ff"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Energy Ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <ringGeometry args={[5.2, 5.35, 64]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Spatial Screenspace Label Badge */}
      <Html
        position={[0, 4.8, 0]}
        center
        distanceFactor={20}
        zIndexRange={[100, 0]}
      >
        <button
          onClick={onSelectCenter}
          className={`group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 backdrop-blur-xl ${
            isSelected
              ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.5)] scale-105'
              : 'bg-black/40 border-amber-500/40 text-amber-200/90 hover:bg-amber-500/10 hover:border-amber-400/80 hover:text-white'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <span className="font-bold tracking-wider text-sm font-sans uppercase">
            {data.name}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
            CORE
          </span>
        </button>
      </Html>
    </group>
  );
}
