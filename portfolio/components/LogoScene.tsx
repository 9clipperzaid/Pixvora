"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * The studio mark (the crop-P from the header logo) as glossy black glass-metal,
 * lit by blue light strips. It turns as you scroll through the section that contains it.
 */

// Geometry of the Figma mark ("05 Primary logo — dark", 84×84 box, y pointing down):
// two 13-unit strokes with square ends, and the orange pixel square.
const HALF = 6.5;
function lShape(points: [number, number][]) {
  const s = new THREE.Shape();
  s.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) s.lineTo(x, y);
  s.closePath();
  return s;
}
// "M18.48 77.28 V11.76 H53.76": vertical stroke up, then across to the right
const STROKE_A = lShape([
  [18.48 - HALF, 77.28], [18.48 - HALF, 11.76 - HALF], [53.76, 11.76 - HALF],
  [53.76, 11.76 + HALF], [18.48 + HALF, 11.76 + HALF], [18.48 + HALF, 77.28],
]);
// "M67.2 25.2 V53.76 H33.6": vertical stroke down, then back to the left
const STROKE_B = lShape([
  [67.2 + HALF, 25.2], [67.2 + HALF, 53.76 + HALF], [33.6, 53.76 + HALF],
  [33.6, 53.76 - HALF], [67.2 - HALF, 53.76 - HALF], [67.2 - HALF, 25.2],
]);
const SQUARE = { x: (36.12 + 49.56) / 2, y: (26.04 + 39.48) / 2, size: 49.56 - 36.12 };
const CENTER = { x: (11.98 + 73.7) / 2, y: (5.26 + 77.28) / 2 };
const UNIT = 0.022; // Figma units → scene units

function Mark({ section, motion }: { section: React.RefObject<HTMLElement | null>; motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry([STROKE_A, STROKE_B], {
      depth: 9, bevelEnabled: true, bevelThickness: 1, bevelSize: 0.7, bevelSegments: 5,
    });
    g.translate(-CENTER.x, -CENTER.y, -4.5);
    g.scale(UNIT, -UNIT, -UNIT); // flip y (Figma is y-down); flipping z too keeps faces pointing outwards
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);

  // Redraw when the page scrolls, even if continuous animation is off.
  useEffect(() => {
    const on = () => invalidate();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [invalidate]);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    const el = section.current;
    if (!g || !el) return;
    const r = el.getBoundingClientRect();
    const p = THREE.MathUtils.clamp((window.innerHeight - r.top) / (r.height + window.innerHeight), 0, 1);
    const t = motion ? clock.elapsedTime : 0;
    const targetY = -0.9 + p * Math.PI * 2.1 + Math.sin(t * 0.6) * 0.06;
    const targetX = 0.25 - p * 0.5 + Math.sin(t * 0.8) * 0.04;
    const k = motion ? 1 - Math.pow(0.002, dt) : 1;
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
    g.position.y = motion ? Math.sin(t * 0.9) * 0.05 : 0;
  });

  return (
    <group ref={group}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#04070b" metalness={0.9} roughness={0.26} clearcoat={1} clearcoatRoughness={0.12} envMapIntensity={1.6} />
      </mesh>
      {/* the orange pixel square from the logo */}
      <mesh position={[(SQUARE.x - CENTER.x) * UNIT, -(SQUARE.y - CENTER.y) * UNIT, 0.06]}>
        <boxGeometry args={[SQUARE.size * UNIT, SQUARE.size * UNIT, 9 * UNIT]} />
        <meshPhysicalMaterial color="#e4572e" emissive="#b83a17" emissiveIntensity={0.7} metalness={0.2} roughness={0.25} clearcoat={1} />
      </mesh>
    </group>
  );
}

export default function LogoScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(true);

  useEffect(() => {
    section.current = wrap.current?.closest("section") ?? null;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!mq.matches);
    update();
    mq.addEventListener("change", update);
    const el = wrap.current;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (el) io.observe(el);
    return () => {
      mq.removeEventListener("change", update);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="mark3d" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        frameloop={visible && motion ? "always" : "demand"}
        camera={{ fov: 30, position: [0, 0, 6.2] }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
        }}
      >
        <ambientLight intensity={0.15} />
        <directionalLight position={[3, 2, 4]} intensity={0.6} color="#bfe6ff" />
        <Mark section={section} motion={motion} />
        {/* Light strips reflected in the glossy surface; rendered locally, no image downloads */}
        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#010307"]} />
          <Lightformer form="rect" intensity={6} color="#2aa8ff" position={[-4, 1, 2]} rotation-y={Math.PI / 2.5} scale={[6, 1.2, 1]} />
          <Lightformer form="rect" intensity={4} color="#ffffff" position={[3, 3, 3]} rotation-y={-Math.PI / 4} scale={[4, 0.4, 1]} />
          <Lightformer form="rect" intensity={3} color="#0a5fd0" position={[0, -3, 2]} rotation-x={-Math.PI / 2.5} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={2.4} color="#6cc8ff" position={[0, 1.1, 6]} scale={[14, 0.9, 1]} />
          <Lightformer form="rect" intensity={0.9} color="#1d6fd0" position={[-1, -1.4, 6]} scale={[14, 1.6, 1]} />
          <Lightformer form="ring" intensity={2} color="#17c1fe" position={[2, -1, -4]} scale={3} />
        </Environment>
      </Canvas>
    </div>
  );
}
