import React, { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

export default function CameraController({ selectedTarget, targetPos }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    if (!controlsRef.current) return;

    if (selectedTarget === 'center') {
      // Zoom into central star Abenezer Tegenu
      gsap.to(camera.position, {
        x: 0,
        y: 6,
        z: 14,
        duration: 1.8,
        ease: 'power3.inOut'
      });
      gsap.to(controlsRef.current.target, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.8,
        ease: 'power3.inOut',
        onUpdate: () => controlsRef.current?.update()
      });
    } else if (selectedTarget && targetPos) {
      // Zoom close to selected planet
      const offset = 7.5;
      gsap.to(camera.position, {
        x: targetPos.x + offset,
        y: targetPos.y + offset * 0.5,
        z: targetPos.z + offset,
        duration: 1.8,
        ease: 'power3.inOut'
      });
      gsap.to(controlsRef.current.target, {
        x: targetPos.x,
        y: targetPos.y,
        z: targetPos.z,
        duration: 1.8,
        ease: 'power3.inOut',
        onUpdate: () => controlsRef.current?.update()
      });
    } else {
      // Reset view to overview of the solar system
      gsap.to(camera.position, {
        x: 0,
        y: 24,
        z: 42,
        duration: 2.0,
        ease: 'power3.inOut'
      });
      gsap.to(controlsRef.current.target, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2.0,
        ease: 'power3.inOut',
        onUpdate: () => controlsRef.current?.update()
      });
    }
  }, [selectedTarget, targetPos, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={true}
      enableZoom={true}
      minDistance={6}
      maxDistance={90}
      rotateSpeed={0.6}
      zoomSpeed={0.8}
      dampingFactor={0.05}
      autoRotate={!selectedTarget}
      autoRotateSpeed={0.4}
    />
  );
}
