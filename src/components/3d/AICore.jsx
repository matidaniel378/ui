import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CoreHologramShader } from '../../shaders/coreGlitchShader';

export const AICore = ({ state, audioLevel, isGlitching }) => {
  const coreRef = useRef();
  const innerMeshRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const matRef = useRef();

  // Create custom GLSL shader material instance
  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(CoreHologramShader.uniforms),
      vertexShader: CoreHologramShader.vertexShader,
      fragmentShader: CoreHologramShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
  }, []);

  // Update shader uniforms & rotations on every frame
  useFrame((stateCtx, delta) => {
    const time = stateCtx.clock.getElapsedTime();

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = time;
      matRef.current.uniforms.uAudioLevel.value = audioLevel;
      matRef.current.uniforms.uGlitchIntensity.value = isGlitching ? 0.8 : state === 'overdrive' ? 0.4 : 0.02;

      // Color scheme based on active state
      if (state === 'overdrive') {
        matRef.current.uniforms.uColorPrimary.value.set('#ff0055');
        matRef.current.uniforms.uColorSecondary.value.set('#ffaa00');
      } else if (state === 'voice') {
        matRef.current.uniforms.uColorPrimary.value.set('#00ffaa');
        matRef.current.uniforms.uColorSecondary.value.set('#00f3ff');
      } else if (state === 'thinking') {
        matRef.current.uniforms.uColorPrimary.value.set('#a855f7');
        matRef.current.uniforms.uColorSecondary.value.set('#00f3ff');
      } else {
        matRef.current.uniforms.uColorPrimary.value.set('#00f3ff');
        matRef.current.uniforms.uColorSecondary.value.set('#ff007f');
      }
    }

    // Rotation speeds based on state & audio reactivity
    const speedMult = state === 'overdrive' ? 3.5 : state === 'processing' ? 2.0 : 1.0;
    const audioSpeed = 1.0 + audioLevel * 2.5;

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.4 * speedMult;
      coreRef.current.rotation.x = Math.sin(time * 0.3) * 0.2;
      coreRef.current.position.y = Math.sin(time * 1.5) * 0.15;
    }

    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.y = -time * 0.8 * speedMult;
      innerMeshRef.current.rotation.z = time * 0.5 * speedMult;
    }

    // Mechanical ring rotations
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.5 * speedMult * audioSpeed;
      ring1Ref.current.rotation.y = time * 0.3 * speedMult;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.7 * speedMult * audioSpeed;
      ring2Ref.current.rotation.z = time * 0.4 * speedMult;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = time * 0.9 * speedMult * audioSpeed;
      ring3Ref.current.rotation.x = -time * 0.6 * speedMult;
    }
  });

  return (
    <group ref={coreRef} position={[0, 0, 0]}>
      {/* Central Holographic Icosahedron Core */}
      <mesh ref={innerMeshRef}>
        <icosahedronGeometry args={[1.2, 2]} />
        <primitive object={shaderMaterial} ref={matRef} attach="material" />
      </mesh>

      {/* Inner Glowing Wireframe Core */}
      <mesh>
        <dodecahedronGeometry args={[0.9, 0]} />
        <meshBasicMaterial
          color={state === 'overdrive' ? '#ff0055' : state === 'voice' ? '#00ffaa' : '#00f3ff'}
          wireframe
          transparent
          opacity={0.6 + audioLevel * 0.4}
        />
      </mesh>

      {/* Mechanical Ring 1 - Outer Cybernetic Ring */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.2, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={0.8 + audioLevel}
          metalness={0.9}
          roughness={0.1}
          wireframe={state === 'thinking'}
        />
      </mesh>

      {/* Mechanical Ring 2 - Middle Ring with Notch Details */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.6, 0.025, 16, 80]} />
        <meshStandardMaterial
          color="#ff007f"
          emissive="#ff007f"
          emissiveIntensity={0.7 + audioLevel}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Mechanical Ring 3 - Innermost Energy Orbit */}
      <mesh ref={ring3Ref} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[3.0, 0.02, 16, 60]} />
        <meshStandardMaterial
          color="#ffb700"
          emissive="#ffb700"
          emissiveIntensity={0.6 + audioLevel}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Inner Core Point Light */}
      <pointLight
        color={state === 'overdrive' ? '#ff0055' : state === 'voice' ? '#00ffaa' : '#00f3ff'}
        intensity={3 + audioLevel * 5}
        distance={10}
      />
    </group>
  );
};
