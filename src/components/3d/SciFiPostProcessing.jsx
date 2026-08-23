import React from 'react';
import { EffectComposer, Bloom, ChromaticAberration, Vignette, Glitch } from '@react-three/postprocessing';
import { BlendFunction, GlitchMode } from 'postprocessing';
import * as THREE from 'three';

export const SciFiPostProcessing = ({ isGlitching, state }) => {
  const bloomIntensity = state === 'overdrive' ? 2.5 : 1.5;
  const chromOffset = isGlitching ? 0.008 : state === 'overdrive' ? 0.005 : 0.002;

  return (
    <EffectComposer disableNormalPass>
      <Bloom
        intensity={bloomIntensity}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        height={300}
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new THREE.Vector2(chromOffset, chromOffset)}
      />
      <Vignette eskil={false} offset={0.2} darkness={0.8} />
      {isGlitching && (
        <Glitch
          delay={new THREE.Vector2(0.1, 0.3)}
          duration={new THREE.Vector2(0.1, 0.4)}
          strength={new THREE.Vector2(0.4, 0.8)}
          mode={GlitchMode.CONSTANT_WILD}
          active
        />
      )}
    </EffectComposer>
  );
};
