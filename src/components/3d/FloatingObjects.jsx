import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useInViewport } from '../../hooks/useInViewport';
import { theme } from '../../styles/theme';
import CanvasErrorBoundary from '../CanvasErrorBoundary';

function TechArtifacts({ reducedMotion }) {
  const clusterRef = useRef(null);
  const knotRef = useRef(null);
  const cubeRef = useRef(null);
  const prismRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (clusterRef.current) {
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        state.pointer.x * 0.25,
        0.05
      );
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        -state.pointer.y * 0.18,
        0.05
      );
    }

    if (reducedMotion) return;

    if (knotRef.current) {
      knotRef.current.rotation.x += dt * 0.34;
      knotRef.current.rotation.y += dt * 0.44;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.y -= dt * 0.48;
      cubeRef.current.rotation.z += dt * 0.3;
    }
    if (prismRef.current) {
      prismRef.current.rotation.x += dt * 0.38;
      prismRef.current.rotation.z -= dt * 0.34;
    }
  });

  return (
    <group ref={clusterRef}>
      <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={reducedMotion ? 0 : 0.7}>
        <mesh ref={knotRef} position={[0, 0.2, 0]}>
          <torusKnotGeometry args={[0.72, 0.2, 96, 16]} />
          <meshStandardMaterial
            color={theme.colors.background}
            emissive={theme.colors.violet}
            emissiveIntensity={1.05}
            metalness={0.82}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 2.3} floatIntensity={reducedMotion ? 0 : 0.75}>
        <mesh ref={cubeRef} position={[-1.45, -0.55, 0.4]}>
          <boxGeometry args={[0.62, 0.62, 0.62]} />
          <meshStandardMaterial
            color={theme.colors.background}
            emissive={theme.colors.blue}
            emissiveIntensity={0.95}
            metalness={0.75}
            roughness={0.24}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 2.1} floatIntensity={reducedMotion ? 0 : 0.65}>
        <mesh ref={prismRef} position={[1.45, 0.65, -0.3]}>
          <octahedronGeometry args={[0.58, 0]} />
          <meshStandardMaterial
            color={theme.colors.background}
            emissive={theme.colors.teal}
            emissiveIntensity={0.95}
            metalness={0.75}
            roughness={0.22}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function FloatingObjects() {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [containerRef, isInViewport] = useInViewport('140px');

  return (
    <div
      ref={containerRef}
      className="relative h-56 w-full sm:h-64"
      aria-label="Floating 3D technology geometry"
    >
      <CanvasErrorBoundary
        fallback={
          <div className="flex h-full items-center justify-center rounded-2xl border border-aurora-violet/25 bg-aurora-midnight/70">
            <span className="font-mono text-xs text-aurora-lavender">3D Tech Elements</span>
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 45 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={isInViewport && !reducedMotion ? 'always' : 'demand'}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.75} color={theme.colors.white} />
          <pointLight position={[3, 3, 4]} intensity={2.1} color={theme.colors.teal} />
          <pointLight position={[-3, -2, 3]} intensity={1.9} color={theme.colors.violet} />
          <TechArtifacts reducedMotion={reducedMotion} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
