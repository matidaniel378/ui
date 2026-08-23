import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ParticleMorphShader } from '../../shaders/particleMorphShader';

const PARTICLE_COUNT = 10000;

export const ParticleSystem = ({ state, audioLevel }) => {
  const pointsRef = useRef();
  const matRef = useRef();

  // Generate buffer geometries for 4 distinct shapes
  const { geometry, shaderMat } = useMemo(() => {
    const geo = new THREE.BufferGeometry();

    const posA = new Float32Array(PARTICLE_COUNT * 3); // Sphere
    const posB = new Float32Array(PARTICLE_COUNT * 3); // Neural Cluster
    const posC = new Float32Array(PARTICLE_COUNT * 3); // Humanoid Face contour
    const posD = new Float32Array(PARTICLE_COUNT * 3); // Quantum Double Helix
    const scales = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      phases[i] = Math.random();
      scales[i] = 0.5 + Math.random() * 1.5;

      // --- Shape A: Sphere Shell (Radius ~3.8) ---
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 3.5 + Math.random() * 0.6;
      posA[i3] = r * Math.sin(phi) * Math.cos(theta);
      posA[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      posA[i3 + 2] = r * Math.cos(phi);

      // --- Shape B: Neural Network Nodes (3 Orbs + Connector Trails) ---
      const clusterIdx = Math.floor(Math.random() * 4);
      let cx = 0, cy = 0, cz = 0;
      if (clusterIdx === 0) { cx = -2.0; cy = 1.5; cz = 0; }
      else if (clusterIdx === 1) { cx = 2.0; cy = 1.5; cz = 0; }
      else if (clusterIdx === 2) { cx = 0; cy = -2.0; cz = 0; }
      else { cx = 0; cy = 0; cz = 2.0; }

      posB[i3] = cx + (Math.random() - 0.5) * 1.8;
      posB[i3 + 1] = cy + (Math.random() - 0.5) * 1.8;
      posB[i3 + 2] = cz + (Math.random() - 0.5) * 1.8;

      // --- Shape C: Humanoid Digital Face Contour ---
      const phiFace = (Math.random() - 0.5) * Math.PI * 0.85;
      const thetaFace = (Math.random() - 0.5) * Math.PI * 0.9;
      const rFace = 3.2 + Math.sin(phiFace * 3.0) * 0.3; // Jaw / cheek contour
      const xFace = rFace * Math.sin(thetaFace);
      const yFace = rFace * Math.sin(phiFace);
      const zFace = rFace * Math.cos(thetaFace) * Math.cos(phiFace);
      posC[i3] = xFace;
      posC[i3 + 1] = yFace * 1.2;
      posC[i3 + 2] = zFace;

      // --- Shape D: Quantum Double Helix ---
      const tHelix = (i / PARTICLE_COUNT) * 12.0 * Math.PI;
      const strange = Math.random() > 0.5 ? 1 : -1;
      const rHelix = 2.2 + (Math.random() - 0.5) * 0.4;
      posD[i3] = rHelix * Math.cos(tHelix * strange);
      posD[i3 + 1] = (i / PARTICLE_COUNT - 0.5) * 8.0;
      posD[i3 + 2] = rHelix * Math.sin(tHelix * strange);
    }

    geo.setAttribute('position', new THREE.BufferAttribute(posA, 3));
    geo.setAttribute('aPositionB', new THREE.BufferAttribute(posB, 3));
    geo.setAttribute('aPositionC', new THREE.BufferAttribute(posC, 3));
    geo.setAttribute('aPositionD', new THREE.BufferAttribute(posD, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(ParticleMorphShader.uniforms),
      vertexShader: ParticleMorphShader.vertexShader,
      fragmentShader: ParticleMorphShader.fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    return { geometry: geo, shaderMat: mat };
  }, []);

  // Animate morph target based on state prop
  useEffect(() => {
    if (!matRef.current) return;
    let targetProgress = 0.0;
    if (state === 'processing') targetProgress = 1.0;
    else if (state === 'voice') targetProgress = 2.0; // Humanoid face
    else if (state === 'thinking') targetProgress = 3.0; // Quantum helix
    else if (state === 'overdrive') targetProgress = 1.5;

    gsap.to(matRef.current.uniforms.uMorphProgress, {
      value: targetProgress,
      duration: 1.8,
      ease: 'power3.inOut'
    });
  }, [state]);

  useFrame((stateCtx) => {
    const time = stateCtx.clock.getElapsedTime();
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = time;
      matRef.current.uniforms.uAudioLevel.value = audioLevel;

      if (state === 'overdrive') {
        matRef.current.uniforms.uColorPrimary.value.set('#ff0055');
        matRef.current.uniforms.uColorSecondary.value.set('#ffaa00');
      } else if (state === 'voice') {
        matRef.current.uniforms.uColorPrimary.value.set('#00ffaa');
        matRef.current.uniforms.uColorSecondary.value.set('#00f3ff');
      } else {
        matRef.current.uniforms.uColorPrimary.value.set('#00f3ff');
        matRef.current.uniforms.uColorSecondary.value.set('#ff007f');
      }
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.15;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <primitive object={shaderMat} ref={matRef} attach="material" />
    </points>
  );
};
