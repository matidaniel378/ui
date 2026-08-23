import * as THREE from 'three';

export const ParticleMorphShader = {
  uniforms: {
    uTime: { value: 0 },
    uMorphProgress: { value: 0 },
    uAudioLevel: { value: 0 },
    uColorPrimary: { value: new THREE.Color('#00f3ff') },
    uColorSecondary: { value: new THREE.Color('#ff007f') },
    uPointSize: { value: 3.5 }
  },

  vertexShader: /* glsl */ `
    attribute vec3 aPositionB;
    attribute vec3 aPositionC;
    attribute vec3 aPositionD;
    attribute float aScale;
    attribute float aPhase;

    uniform float uTime;
    uniform float uMorphProgress; // 0.0 to 3.0 (between A, B, C, D)
    uniform float uAudioLevel;
    uniform float uPointSize;

    varying vec3 vPosition;
    varying float vDistance;
    varying float vPhase;

    void main() {
      vPhase = aPhase;
      
      // Determine morph interpolation state
      vec3 targetPos = position; // Shape A (Sphere)
      float p = clamp(uMorphProgress, 0.0, 3.0);

      if (p < 1.0) {
        // Interpolate between A (Sphere) and B (Neural Cluster)
        float t = smoothstep(0.0, 1.0, p);
        targetPos = mix(position, aPositionB, t);
      } else if (p < 2.0) {
        // Interpolate between B (Neural Cluster) and C (Humanoid Face)
        float t = smoothstep(0.0, 1.0, p - 1.0);
        targetPos = mix(aPositionB, aPositionC, t);
      } else {
        // Interpolate between C (Humanoid Face) and D (Quantum Helix)
        float t = smoothstep(0.0, 1.0, p - 2.0);
        targetPos = mix(aPositionC, aPositionD, t);
      }

      // Add harmonic orbital motion & audio pulsing
      float wave = sin(uTime * 2.5 + aPhase * 6.28) * (0.08 + uAudioLevel * 0.25);
      targetPos += normalMatrix * vec3(wave * sin(aPhase * 10.0), wave * cos(aPhase * 10.0), wave);

      // Organic drift
      targetPos.y += sin(uTime + targetPos.x * 2.0) * 0.05;

      vPosition = targetPos;

      vec4 mvPosition = modelViewMatrix * vec4(targetPos, 1.0);
      gl_Position = projectionMatrix * mvPosition;

      // Size attenuation based on distance to camera & audio
      float dist = length(mvPosition.xyz);
      vDistance = dist;
      gl_PointSize = (uPointSize * aScale * (1.0 + uAudioLevel * 1.5)) * (300.0 / dist);
    }
  `,

  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform vec3 uColorPrimary;
    uniform vec3 uColorSecondary;
    uniform float uAudioLevel;

    varying vec3 vPosition;
    varying float vDistance;
    varying float vPhase;

    void main() {
      // Create smooth circular particle sprite with glowing aura
      vec2 coord = gl_PointCoord - vec2(0.5);
      float r = length(coord);
      if (r > 0.5) discard;

      float glow = pow(1.0 - (r * 2.0), 1.8);

      // Color gradient based on particle phase and height
      vec3 color = mix(uColorPrimary, uColorSecondary, sin(vPhase * 6.28 + uTime) * 0.5 + 0.5);
      color += vec3(pow(glow, 2.0) * 0.5) + vec3(uAudioLevel * 0.3);

      gl_FragColor = vec4(color, glow * 0.85);
    }
  `
};
