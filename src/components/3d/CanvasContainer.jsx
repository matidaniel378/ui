import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { AICore } from './AICore';
import { ParticleSystem } from './ParticleSystem';
import { AudioVisualizer } from './AudioVisualizer';
import { HolographicGrid } from './HolographicGrid';
import { SciFiPostProcessing } from './SciFiPostProcessing';

const CameraController = ({ mousePos }) => {
  useFrame(({ camera }) => {
    // Subtle mouse parallax effect
    camera.position.x += (mousePos.current.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (-mousePos.current.y * 1.2 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
};

export const CanvasContainer = ({ state, audioData, isGlitching, mousePos }) => {
  const audioLevel = audioData ? audioData.level : 0.1;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto bg-[#030712]">
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 48 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#030712']} />
        <fog attach="fog" args={['#030712', 10, 30]} />

        {/* Ambient & Sci-Fi Directional Lights */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 7]} intensity={1.2} color="#00f3ff" />
        <directionalLight position={[-5, -5, -5]} intensity={0.8} color="#ff007f" />
        <pointLight position={[0, 0, 0]} intensity={2.5 + audioLevel * 4} color="#00f3ff" />

        {/* Background Starfield */}
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1.5} />

        {/* Camera Parallax Controller */}
        <CameraController mousePos={mousePos} />

        {/* 3D Visual Core & Visualizers */}
        <AICore state={state} audioLevel={audioLevel} isGlitching={isGlitching} />
        <ParticleSystem state={state} audioLevel={audioLevel} />
        <AudioVisualizer audioData={audioData} state={state} />
        <HolographicGrid state={state} />

        {/* Post Processing Pipeline */}
        <SciFiPostProcessing isGlitching={isGlitching} state={state} />

        {/* View Controls */}
        <OrbitControls
          enableZoom={true}
          maxDistance={15}
          minDistance={4}
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 4}
          rotateSpeed={0.6}
          zoomSpeed={0.8}
        />
      </Canvas>
    </div>
  );
};
