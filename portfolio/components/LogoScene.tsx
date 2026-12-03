"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * The studio mark (the "P" from the header logo) as glossy black glass-metal,
 * lit by blue light strips. It turns as you scroll through the section that contains it.
 */

function markShape() {
  // Same geometry as the SVG mark (34×34 box, y pointing down); flipped and centred later.
  const s = new THREE.Shape();
  s.moveTo(6, 3);
  s.lineTo(18.5, 3);
  s.absarc(18.5, 12.5, 9.5, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(13, 22);
  s.lineTo(13, 31);
  s.lineTo(6, 31);
  s.closePath();
  const hole = new THREE.Path();
  hole.moveTo(13, 9.5);
  hole.lineTo(18.2, 9.5);
  hole.absarc(18.2, 12.5, 3, -Math.PI / 2, Math.PI / 2, false);
  hole.lineTo(13, 15.5);
  hole.closePath();
  s.holes.push(hole);
  return s;
}

function Mark({ section, motion }: { section: React.RefObject<HTMLElement | null>; motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(markShape(), {
      depth: 6, bevelEnabled: true, bevelThickness: 0.9, bevelSize: 0.7, bevelSegments: 6, curveSegments: 48,
    });
    g.translate(-17, -17, -3);
    g.scale(0.06, -0.06, -0.06); // flip y (SVG is y-down); flipping z too keeps faces pointing outwards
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
      {/* the cyan notch from the logo */}
      <mesh position={[(25 - 17) * 0.06, -(28 - 17) * 0.06, 0]}>
        <boxGeometry args={[8 * 0.06, 6 * 0.06, 0.42]} />
        <meshPhysicalMaterial color="#17c1fe" emissive="#0a8fd0" emissiveIntensity={0.9} metalness={0.3} roughness={0.2} clearcoat={1} />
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
