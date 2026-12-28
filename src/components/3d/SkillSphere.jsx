import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SKILLS } from '../../data/skills';
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { useInViewport } from '../../hooks/useInViewport';
import { traceRoundedRect } from '../../utils/canvasHelpers';
import { hexToRgba, theme } from '../../styles/theme';
import CanvasErrorBoundary from '../CanvasErrorBoundary';

function createSkillLabelTexture(text, colorHex, isHighlighted) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 76;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = isHighlighted
    ? hexToRgba(theme.colors.background, 0.94)
    : hexToRgba(theme.colors.background, 0.72);
  traceRoundedRect(ctx, 6, 6, canvas.width - 12, canvas.height - 12, 18);
  ctx.fill();

  ctx.strokeStyle = colorHex;
  ctx.lineWidth = isHighlighted ? 3 : 1.5;
  ctx.globalAlpha = isHighlighted ? 0.95 : 0.45;
  ctx.stroke();

  ctx.globalAlpha = isHighlighted ? 1 : 0.6;
  ctx.fillStyle = theme.colors.white;
  ctx.font = '600 24px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function fibonacciSpherePoint(index, total, radius) {
  const phi = Math.acos(1 - (2 * (index + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function SkillNode({
  skill,
  position,
  isHighlighted,
  isSelected,
  onSelectSkill,
  onHoverSkill,
}) {
  const [localHover, setLocalHover] = useState(false);

  const texture = useMemo(
    () => createSkillLabelTexture(skill.shortCode, skill.accentColor, isHighlighted || isSelected),
    [skill.shortCode, skill.accentColor, isHighlighted, isSelected]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  const active = localHover || isSelected;
  const nodeScale = active ? 1.32 : isHighlighted ? 1 : 0.82;

  return (
    <group position={position}>
      <mesh
        scale={nodeScale}
        onPointerOver={(e) => {
          e.stopPropagation();
          setLocalHover(true);
          onHoverSkill?.(skill);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setLocalHover(false);
          onHoverSkill?.(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelectSkill?.(skill);
        }}
      >
        <sphereGeometry args={[0.13, 18, 18]} />
        <meshStandardMaterial
          color={skill.accentColor}
          emissive={skill.accentColor}
          emissiveIntensity={active ? 1.9 : isHighlighted ? 1.15 : 0.35}
          transparent
          opacity={isHighlighted ? 1 : 0.45}
        />
      </mesh>

      <sprite
        position={[0, 0.3, 0]}
        scale={active ? [1.22, 0.36, 1] : [1.04, 0.31, 1]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setLocalHover(true);
          onHoverSkill?.(skill);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setLocalHover(false);
          onHoverSkill?.(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelectSkill?.(skill);
        }}
      >
        <spriteMaterial
          map={texture}
          transparent
          opacity={isHighlighted || active ? 1 : 0.42}
          depthWrite={false}
        />
      </sprite>
    </group>
  );
}

function SphereConstellation({
  activeCategory,
  selectedSkillId,
  onSelectSkill,
  onHoverSkill,
  reducedMotion,
}) {
  const groupRef = useRef(null);
  const radius = 2.35;

  const { nodes, lineGeometry } = useMemo(() => {
    const computedNodes = SKILLS.map((skill, idx) => ({
      skill,
      position: fibonacciSpherePoint(idx, SKILLS.length, radius),
    }));

    const linePositions = [];
    for (let i = 0; i < computedNodes.length; i += 1) {
      for (let j = i + 1; j < computedNodes.length; j += 1) {
        const dist = computedNodes[i].position.distanceTo(computedNodes[j].position);
        if (dist < 2.65) {
          linePositions.push(
            computedNodes[i].position.x,
            computedNodes[i].position.y,
            computedNodes[i].position.z,
            computedNodes[j].position.x,
            computedNodes[j].position.y,
            computedNodes[j].position.z
          );
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

    return { nodes: computedNodes, lineGeometry: geo };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      document.body.style.cursor = 'auto';
    };
  }, [lineGeometry]);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.16;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.65, 2]} />
        <meshBasicMaterial color={theme.colors.violet} wireframe transparent opacity={0.22} />
      </mesh>

      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={theme.colors.teal} transparent opacity={0.26} />
      </lineSegments>

      {nodes.map(({ skill, position }) => {
        const isHighlighted = activeCategory === 'All' || skill.category === activeCategory;
        const isSelected = selectedSkillId === skill.id;
        return (
          <SkillNode
            key={skill.id}
            skill={skill}
            position={position}
            isHighlighted={isHighlighted}
            isSelected={isSelected}
            onSelectSkill={onSelectSkill}
            onHoverSkill={onHoverSkill}
          />
        );
      })}
    </group>
  );
}

export default function SkillSphere({
  activeCategory,
  selectedSkill,
  onSelectSkill,
  onHoverSkill,
}) {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [containerRef, isInViewport] = useInViewport('140px');

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full sm:h-[400px] lg:h-[440px]"
      aria-label="Interactive 3D rotating skill sphere"
    >
      <div
        className="pointer-events-none absolute inset-10 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${hexToRgba(theme.colors.violet, 0.2)} 0%, ${hexToRgba(theme.colors.teal, 0.15)} 50%, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      <CanvasErrorBoundary
        fallback={
          <div className="glass-panel flex h-full items-center justify-center rounded-3xl p-6 text-center">
            <p className="text-sm text-aurora-lavender">
              Explore the categorized skill matrix beside this panel.
            </p>
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0.2, isMobile ? 7.2 : 6.4], fov: 46 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={isInViewport && !reducedMotion ? 'always' : 'demand'}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.85} color={theme.colors.white} />
          <pointLight position={[4, 4, 4]} intensity={2.1} color={theme.colors.teal} />
          <pointLight position={[-4, -4, 3]} intensity={1.9} color={theme.colors.violet} />

          <SphereConstellation
            activeCategory={activeCategory}
            selectedSkillId={selectedSkill?.id}
            onSelectSkill={onSelectSkill}
            onHoverSkill={onHoverSkill}
            reducedMotion={reducedMotion}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={!reducedMotion}
            autoRotateSpeed={0.55}
          />
        </Canvas>
      </CanvasErrorBoundary>

      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-aurora-violet/30 bg-aurora-midnight/85 px-3 py-1 font-mono text-[11px] text-aurora-lavender backdrop-blur-md">
        Drag to spin • Click a node to inspect
      </div>
    </div>
  );
}
