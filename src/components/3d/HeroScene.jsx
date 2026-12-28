import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Rotate3d } from 'lucide-react';
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useInViewport } from '../../hooks/useInViewport';
import { traceRoundedRect } from '../../utils/canvasHelpers';
import { hexToRgba, theme } from '../../styles/theme';
import CanvasErrorBoundary from '../CanvasErrorBoundary';

function createCodeBadgeTexture(label, borderHex, glowHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');

  const r = 24;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = hexToRgba(theme.colors.background, 0.9);
  traceRoundedRect(ctx, 8, 8, canvas.width - 16, canvas.height - 16, r);
  ctx.fill();

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 3;
  ctx.shadowColor = glowHex;
  ctx.shadowBlur = 12;
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.fillStyle = theme.colors.white;
  ctx.font = '700 34px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const CODE_GLYPHS = [
  { label: '< />', radius: 2.75, speed: 0.55, offset: 0.2, yAmp: 0.45, color: theme.colors.teal },
  { label: '{ }', radius: 2.95, speed: 0.42, offset: 1.8, yAmp: 0.55, color: theme.colors.blue },
  { label: 'MERN', radius: 3.15, speed: 0.36, offset: 3.4, yAmp: 0.35, color: theme.colors.violet },
  { label: 'API', radius: 2.65, speed: 0.48, offset: 4.9, yAmp: 0.5, color: theme.colors.lavender },
];

function CodeGlyphNode({ label, radius, speed, offset, yAmp, color, reducedMotion }) {
  const spriteRef = useRef(null);

  const texture = useMemo(() => createCodeBadgeTexture(label, color, color), [label, color]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    if (!spriteRef.current) return;
    const t = reducedMotion ? offset : state.clock.elapsedTime * speed + offset;
    spriteRef.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 1.4) * yAmp,
      Math.sin(t) * radius
    );
  });

  return (
    <sprite ref={spriteRef} scale={[0.92, 0.4, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} />
    </sprite>
  );
}

function CyberCore({ hovered, setHovered, reducedMotion, isMobile }) {
  const rootRef = useRef(null);
  const innerCoreRef = useRef(null);
  const wireframeRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const ringCRef = useRef(null);

  const orbitDotGeometry = useMemo(() => {
    const count = isMobile ? 48 : 96;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2;
      const r = 2.45 + (i % 3) * 0.22;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = Math.sin(angle * 2) * 0.28;
      positions[i * 3 + 2] = Math.sin(angle) * r;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      orbitDotGeometry.dispose();
    };
  }, [orbitDotGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speedBoost = hovered ? 1.8 : 1;

    if (rootRef.current) {
      const targetX = state.pointer.y * 0.24;
      const targetY = state.pointer.x * 0.34;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.06);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.06);
    }

    if (reducedMotion) return;

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y += dt * 0.45 * speedBoost;
      innerCoreRef.current.rotation.x += dt * 0.25 * speedBoost;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.035;
      innerCoreRef.current.scale.setScalar(hovered ? pulse * 1.07 : pulse);
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= dt * 0.28 * speedBoost;
      wireframeRef.current.rotation.z += dt * 0.14 * speedBoost;
    }

    if (ringARef.current) ringARef.current.rotation.z += dt * 0.45 * speedBoost;
    if (ringBRef.current) ringBRef.current.rotation.x -= dt * 0.38 * speedBoost;
    if (ringCRef.current) ringCRef.current.rotation.y += dt * 0.32 * speedBoost;
  });

  return (
    <group
      ref={rootRef}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'grab';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <Float
        speed={reducedMotion ? 0 : 2.1}
        rotationIntensity={reducedMotion ? 0 : 0.25}
        floatIntensity={reducedMotion ? 0 : 0.55}
      >
        {/* Glowing inner faceted kernel */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color={theme.colors.background}
            emissive={hovered ? theme.colors.teal : theme.colors.blue}
            emissiveIntensity={hovered ? 1.5 : 1.05}
            metalness={0.85}
            roughness={0.18}
            flatShading
          />
        </mesh>

        {/* Outer holographic geodesic lattice */}
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[1.48, 2]} />
          <meshBasicMaterial
            color={hovered ? theme.colors.white : theme.colors.teal}
            wireframe
            transparent
            opacity={hovered ? 0.55 : 0.34}
          />
        </mesh>

        {/* Precision inner octahedron representing structured code blocks */}
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color={theme.colors.violet}
            emissive={theme.colors.violet}
            emissiveIntensity={1.55}
            wireframe
          />
        </mesh>

        {/* Gyroscopic aurora energy rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.95, 0.022, 16, 100]} />
          <meshStandardMaterial
            color={theme.colors.teal}
            emissive={theme.colors.teal}
            emissiveIntensity={1.3}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.4, 0.4, 0.4]}>
          <torusGeometry args={[2.22, 0.018, 16, 100]} />
          <meshStandardMaterial
            color={theme.colors.blue}
            emissive={theme.colors.blue}
            emissiveIntensity={1.25}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[Math.PI / 2.2, -0.5, 0.2]}>
          <torusGeometry args={[2.5, 0.014, 16, 100]} />
          <meshStandardMaterial
            color={theme.colors.violet}
            emissive={theme.colors.violet}
            emissiveIntensity={1.35}
            roughness={0.25}
          />
        </mesh>

        {/* Dotted telemetry orbit belt */}
        <points geometry={orbitDotGeometry}>
          <pointsMaterial
            color={theme.colors.lavender}
            size={0.045}
            transparent
            opacity={0.78}
            sizeAttenuation
          />
        </points>

        {/* Floating coding technology glyphs */}
        {CODE_GLYPHS.map((glyph) => (
          <CodeGlyphNode key={glyph.label} {...glyph} reducedMotion={reducedMotion} />
        ))}
      </Float>
    </group>
  );
}

function SceneReadyNotifier({ onReady }) {
  const notifiedRef = useRef(false);
  useFrame(() => {
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      onReady?.();
    }
  });
  return null;
}

export default function HeroScene({ onReady }) {
  const [hovered, setHovered] = useState(false);
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [containerRef, isInViewport] = useInViewport('120px');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onReady?.();
    }, 900);
    return () => {
      window.clearTimeout(timer);
      document.body.style.cursor = 'auto';
    };
  }, [onReady]);

  return (
    <div
      ref={containerRef}
      className="relative h-[380px] w-full sm:h-[460px] lg:h-[550px]"
      aria-label="Interactive 360-degree 3D holographic developer core"
    >
      {/* Aurora ambient radial aura behind the 3D object */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle at 38% 35%, ${hexToRgba(theme.colors.violet, 0.3)} 0%, ${hexToRgba(theme.colors.blue, 0.2)} 45%, ${hexToRgba(theme.colors.teal, 0.2)} 72%, transparent 85%)`,
        }}
        aria-hidden="true"
      />

      <CanvasErrorBoundary
        onError={() => onReady?.()}
        fallback={
          <div className="glass-panel flex h-full w-full flex-col items-center justify-center rounded-3xl p-8 text-center">
            <div className="bg-aurora-primary mb-4 flex h-24 w-24 items-center justify-center rounded-full shadow-[0_0_50px_rgba(167,139,250,0.3)]">
              <span className="font-mono text-2xl font-bold text-aurora-midnight">&lt;SU /&gt;</span>
            </div>
            <p className="font-display text-lg font-semibold text-aurora-white">
              Interactive Aurora Core
            </p>
            <p className="mt-1 text-xs text-aurora-lavender">
              MERN Stack • Three.js • Interactive UI
            </p>
          </div>
        }
      >
        <div
          style={{ touchAction: 'none' }}
          className="h-full w-full cursor-grab active:cursor-grabbing"
        >
          <Canvas
            camera={{ position: [0, 0.2, isMobile ? 7.6 : 6.7], fov: 45 }}
            dpr={isMobile ? [1, 1.25] : [1, 1.5]}
            frameloop={isInViewport && !reducedMotion ? 'always' : 'demand'}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          >
            <SceneReadyNotifier onReady={onReady} />
            <ambientLight intensity={0.65} color={theme.colors.white} />
            <pointLight position={[4, 4, 5]} intensity={2.4} color={theme.colors.teal} />
            <pointLight position={[-4, -3, 3]} intensity={2.1} color={theme.colors.violet} />
            <directionalLight position={[0, 5, 2]} intensity={1.1} color={theme.colors.blue} />

            {!reducedMotion && (
              <Sparkles
                count={isMobile ? 20 : 38}
                scale={[6, 5, 4]}
                size={1.6}
                speed={0.3}
                opacity={0.45}
                color={theme.colors.teal}
              />
            )}

            <CyberCore
              hovered={hovered}
              setHovered={setHovered}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.05}
              autoRotate={!reducedMotion}
              autoRotateSpeed={0.65}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={(2 * Math.PI) / 3}
            />
          </Canvas>
        </div>
      </CanvasErrorBoundary>

      {/* Subtle interactive hint pill */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-aurora-violet/35 bg-aurora-midnight/85 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-aurora-lavender backdrop-blur-md">
        <Rotate3d className="h-3.5 w-3.5 text-aurora-teal" />
        <span>Drag to rotate 360° • Move cursor to interact</span>
      </div>
    </div>
  );
}
