import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Starfield from './Starfield';
import SunCore from './SunCore';
import Planet from './Planet';
import OrbitTrail from './OrbitTrail';
import CameraController from './CameraController';

export default function SolarSystemCanvas({
  data,
  selectedTarget,
  targetPos,
  onSelectTarget,
  warpSpeed = false,
  orbitPaused = false
}) {
  const [hoveredPlanetId, setHoveredPlanetId] = useState(null);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#03050c]">
      <Canvas
        camera={{ position: [0, 24, 42], fov: 50, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        {/* Dynamic Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[20, 30, 20]} intensity={0.8} color="#bae6fd" />
        <directionalLight position={[-20, -10, -20]} intensity={0.3} color="#f472b6" />

        {/* Space Background */}
        <Starfield warpSpeed={warpSpeed} />

        {/* Central Celestial Body - Abenezer Tegenu */}
        <SunCore
          data={data.center}
          onSelectCenter={() => onSelectTarget('center', { x: 0, y: 0, z: 0 })}
          isSelected={selectedTarget === 'center'}
        />

        {/* Orbit Trails & Orbiting Planets */}
        {data.planets.map((planet) => (
          <React.Fragment key={planet.id}>
            <OrbitTrail
              distance={planet.distance}
              tilt={planet.tilt}
              color={planet.color}
              isHighlighted={hoveredPlanetId === planet.id || selectedTarget === planet.id}
            />
            <Planet
              planet={planet}
              onSelect={(id, pos) => onSelectTarget(id, pos)}
              isSelected={selectedTarget === planet.id}
              isHovered={hoveredPlanetId === planet.id}
              onHover={(id) => setHoveredPlanetId(id)}
              orbitPaused={orbitPaused || !!selectedTarget}
            />
          </React.Fragment>
        ))}

        {/* Camera Lerp Controller */}
        <CameraController selectedTarget={selectedTarget} targetPos={targetPos} />
      </Canvas>
    </div>
  );
}
