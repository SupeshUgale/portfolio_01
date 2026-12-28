import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { hexToRgba, theme } from '../../styles/theme';
import CanvasErrorBoundary from '../CanvasErrorBoundary';

function createAuroraOrbTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, hexToRgba(theme.colors.white, 1));
  gradient.addColorStop(0.35, hexToRgba(theme.colors.teal, 0.8));
  gradient.addColorStop(0.7, hexToRgba(theme.colors.violet, 0.35));
  gradient.addColorStop(1, hexToRgba(theme.colors.background, 0));

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function AuroraParticles({ count, reducedMotion }) {
  const pointsRef = useRef(null);
  const mouseLightRef = useRef(null);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color(theme.colors.violet),
      new THREE.Color(theme.colors.teal),
      new THREE.Color(theme.colors.blue),
      new THREE.Color(theme.colors.lavender),
    ];

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const radius = 8 + Math.random() * 24;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      positions[i3 + 2] = radius * Math.cos(phi) - 6;

      const color = palette[i % palette.length];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const spriteTexture = createAuroraOrbTexture();
    const mat = new THREE.PointsMaterial({
      size: 0.145,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      if (material.map) {
        material.map.dispose();
      }
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    const clampedDelta = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += clampedDelta * 0.024;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.06,
      0.03
    );
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -state.pointer.x * 0.04,
      0.03
    );

    if (mouseLightRef.current) {
      mouseLightRef.current.position.x = THREE.MathUtils.lerp(
        mouseLightRef.current.position.x,
        state.pointer.x * 5,
        0.05
      );
      mouseLightRef.current.position.y = THREE.MathUtils.lerp(
        mouseLightRef.current.position.y,
        state.pointer.y * 4,
        0.05
      );
    }
  });

  return (
    <>
      <pointLight
        ref={mouseLightRef}
        position={[0, 0, 4]}
        intensity={1.2}
        color={theme.colors.violet}
      />
      <points ref={pointsRef} geometry={geometry} material={material} />
    </>
  );
}

export default function ParticleBackground() {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const particleCount = isMobile ? 340 : 900;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Animated Aurora Gradient Blobs */}
      <div className="aurora-blob-violet animate-aurora absolute -top-40 -left-36 h-[480px] w-[480px] rounded-full blur-3xl" />
      <div className="aurora-blob-teal animate-aurora-delayed absolute top-1/4 -right-40 h-[520px] w-[520px] rounded-full blur-3xl" />
      <div className="aurora-blob-blue animate-aurora absolute -bottom-36 left-1/3 h-[440px] w-[440px] rounded-full blur-3xl" />
      <div className="aurora-grid-bg absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_80%)]" />

      <CanvasErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 10], fov: 55 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={reducedMotion ? 'demand' : 'always'}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'none' }}
        >
          <AuroraParticles count={particleCount} reducedMotion={reducedMotion} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
