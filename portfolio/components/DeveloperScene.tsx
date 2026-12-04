"use client";

/**
 * A stylised developer at his desk, built from primitives (no external models).
 * Left monitor: code being typed live. Right monitor: the Pixvora site.
 * Pointer moves the camera slightly; everything pauses off-screen and when reduced motion is on.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Sparkles, useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const C = {
  bg: "#030609",
  skin: "#c58e6c",
  hair: "#17120e",
  hoodie: "#26292c",
  pants: "#18191b",
  shoe: "#e8e4dc",
  desk: "#2a2320",
  metal: "#1b1b1c",
  accent: "#17c1fe",
  warm: "#ffc89a",
  screen: "#9fb8ff",
};

/* ---------- Live code texture ---------- */

const CODE: [string, string][][] = [
  [["import", "#ff7b72"], [" { Canvas } ", "#e6edf3"], ["from", "#ff7b72"], [' "@react-three/fiber"', "#a5d6ff"]],
  [["import", "#ff7b72"], [" { projects } ", "#e6edf3"], ["from", "#ff7b72"], [' "@/lib/projects"', "#a5d6ff"]],
  [["", "#e6edf3"]],
  [["export default function", "#ff7b72"], [" Portfolio", "#d2a8ff"], ["() {", "#e6edf3"]],
  [["  const", "#ff7b72"], [" [featured] = projects;", "#e6edf3"]],
  [["  return", "#ff7b72"], [" (", "#e6edf3"]],
  [["    <", "#e6edf3"], ["main", "#7ee787"], [" className", "#79c0ff"], ['="studio"', "#a5d6ff"], [">", "#e6edf3"]],
  [["      <", "#e6edf3"], ["Intro", "#7ee787"], [" availability", "#79c0ff"], ['="open"', "#a5d6ff"], [" />", "#e6edf3"]],
  [["      <", "#e6edf3"], ["Feature", "#7ee787"], [" project", "#79c0ff"], ["={featured}", "#e6edf3"], [" />", "#e6edf3"]],
  [["      <", "#e6edf3"], ["ProjectIndex", "#7ee787"], [" items", "#79c0ff"], ["={projects}", "#e6edf3"], [" />", "#e6edf3"]],
  [["      <", "#e6edf3"], ["Contact", "#7ee787"], [" email", "#79c0ff"], ['="pixvorastudio1@gmail.com"', "#a5d6ff"], [" />", "#e6edf3"]],
  [["    </", "#e6edf3"], ["main", "#7ee787"], [">", "#e6edf3"]],
  [["  );", "#e6edf3"]],
  [["}", "#e6edf3"]],
  [["", "#e6edf3"]],
  [["// ship it: fast, accessible, considered", "#8b949e"]],
  [["const", "#ff7b72"], [" lighthouse", "#e6edf3"], [" = ", "#ff7b72"], ["{ perf: ", "#e6edf3"], ["100", "#79c0ff"], [", a11y: ", "#e6edf3"], ["100", "#79c0ff"], [" };", "#e6edf3"]],
];
const TOTAL_CHARS = CODE.reduce((n, line) => n + line.reduce((m, [t]) => m + t.length, 0) + 1, 0);

function useCodeTexture() {
  const { canvas, ctx, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 600;
    const ctx = canvas.getContext("2d")!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return { canvas, ctx, texture };
  }, []);

  const draw = (shown: number, cursorOn: boolean) => {
    ctx.fillStyle = "#0d1117";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // editor chrome
    ctx.fillStyle = "#161b22";
    ctx.fillRect(0, 0, canvas.width, 44);
    ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(26 + i * 22, 22, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#8b949e";
    ctx.font = "20px ui-monospace, Menlo, Consolas, monospace";
    ctx.fillText("app/page.tsx", 110, 29);

    ctx.font = "24px ui-monospace, Menlo, Consolas, monospace";
    const lh = 31;
    let left = shown;
    let y = 86;
    let cx = 0;
    let cy = y;
    for (let i = 0; i < CODE.length && left >= 0; i++) {
      ctx.fillStyle = "#484f58";
      ctx.fillText(String(i + 1).padStart(2, " "), 18, y);
      let x = 70;
      for (const [text, color] of CODE[i]) {
        const part = text.slice(0, Math.max(0, left));
        left -= text.length;
        ctx.fillStyle = color;
        ctx.fillText(part, x, y);
        x += ctx.measureText(part).width;
        if (left <= 0) break;
      }
      cx = x;
      cy = y;
      left -= 1; // newline
      y += lh;
    }
    if (cursorOn) {
      ctx.fillStyle = "#17c1fe";
      ctx.fillRect(cx + 2, cy - 22, 12, 28);
    }
    texture.needsUpdate = true;
  };

  useEffect(() => () => texture.dispose(), [texture]);
  return { texture, draw };
}

/* ---------- Helpers ---------- */

const UP = new THREE.Vector3(0, 1, 0);
const tmp = new THREE.Vector3();

/** Positions a unit-height cylinder so it spans from a to b. */
function span(mesh: THREE.Object3D | null, a: THREE.Vector3, b: THREE.Vector3) {
  if (!mesh) return;
  tmp.copy(b).sub(a);
  const len = tmp.length();
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(UP, tmp.normalize());
  mesh.scale.set(1, len, 1);
}

function Std({ color, rough = 0.8, metal = 0 }: { color: string; rough?: number; metal?: number }) {
  return <meshStandardMaterial color={color} roughness={rough} metalness={metal} />;
}

/* ---------- Scene parts ---------- */

function Desk() {
  return (
    <group>
      <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.04, 0.85]} />
        <Std color={C.desk} rough={0.6} />
      </mesh>
      {[[-0.85, -0.38], [0.85, -0.38], [-0.85, 0.38], [0.85, 0.38]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.36, z]} castShadow>
          <boxGeometry args={[0.04, 0.72, 0.04]} />
          <Std color={C.metal} rough={0.4} metal={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Monitor({ x, rotY, children }: { x: number; rotY: number; children: React.ReactNode }) {
  return (
    <group position={[x, 0, -0.2]} rotation={[0, rotY, 0]}>
      <mesh position={[0, 0.78, 0]} castShadow>
        <boxGeometry args={[0.2, 0.015, 0.14]} />
        <Std color={C.metal} rough={0.35} metal={0.7} />
      </mesh>
      <mesh position={[0, 0.92, -0.02]} castShadow>
        <boxGeometry args={[0.04, 0.28, 0.03]} />
        <Std color={C.metal} rough={0.35} metal={0.7} />
      </mesh>
      <mesh position={[0, 1.13, 0]} castShadow>
        <boxGeometry args={[0.66, 0.4, 0.025]} />
        <Std color="#0b0b0c" rough={0.3} metal={0.4} />
      </mesh>
      <mesh position={[0, 1.13, 0.0135]}>
        <planeGeometry args={[0.63, 0.37]} />
        {children}
      </mesh>
    </group>
  );
}

function PixvoraScreen() {
  const map = useTexture("/work/pixvora/home.jpg");
  map.colorSpace = THREE.SRGBColorSpace;
  return <meshBasicMaterial map={map} toneMapped={false} />;
}

/** A cylinder from point a to point b (static). */
function Rod({ a, b, r, color }: { a: [number, number, number]; b: [number, number, number]; r: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useEffect(() => span(ref.current, new THREE.Vector3(...a), new THREE.Vector3(...b)), [a, b]);
  return (
    <mesh ref={ref} castShadow>
      <cylinderGeometry args={[r, r, 1, 10]} />
      <Std color={color} rough={0.4} metal={0.7} />
    </mesh>
  );
}

/** Architect lamp in the back-right corner, shade aimed at the keyboard. */
function Lamp() {
  const base: [number, number, number] = [0, 0.02, 0];
  const joint: [number, number, number] = [0.02, 0.42, -0.06];
  const head = new THREE.Vector3(-0.04, 0.62, 0.16);
  const aim = new THREE.Vector3(-0.8, -0.02, 0.5); // keyboard, relative to the lamp
  const shadeQ = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), aim.clone().sub(head).normalize()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.copy(aim);
    return o;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <group position={[0.82, 0.76, -0.3]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.07, 0.08, 0.02, 24]} />
        <Std color={C.metal} rough={0.4} metal={0.7} />
      </mesh>
      <Rod a={base} b={joint} r={0.008} color={C.metal} />
      <Rod a={joint} b={[head.x, head.y, head.z]} r={0.008} color={C.metal} />
      <group position={head} quaternion={shadeQ}>
        <mesh position={[0, -0.04, 0]} castShadow>
          <coneGeometry args={[0.075, 0.13, 28, 1, true]} />
          <meshStandardMaterial color={C.accent} roughness={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.07, 0]}>
          <sphereGeometry args={[0.024, 16, 16]} />
          <meshBasicMaterial color={C.warm} toneMapped={false} />
        </mesh>
      </group>
      <primitive object={target} />
      <spotLight
        position={[head.x, head.y - 0.04, head.z]}
        target={target}
        angle={0.75}
        penumbra={0.7}
        intensity={6}
        distance={2.4}
        decay={1.6}
        color={C.warm}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
    </group>
  );
}

function DeskProps() {
  return (
    <group>
      {/* keyboard */}
      <mesh position={[0, 0.77, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[0.44, 0.018, 0.14]} />
        <Std color="#2b2b2d" rough={0.5} />
      </mesh>
      <mesh position={[0, 0.781, 0.2]}>
        <boxGeometry args={[0.41, 0.006, 0.115]} />
        <Std color="#3a3a3d" rough={0.7} />
      </mesh>
      {/* mouse */}
      <mesh position={[0.34, 0.772, 0.22]} scale={[1, 0.5, 1.5]} castShadow>
        <sphereGeometry args={[0.03, 16, 12]} />
        <Std color="#2b2b2d" rough={0.4} />
      </mesh>
      {/* mug */}
      <group position={[-0.5, 0.76, 0.18]}>
        <mesh position={[0, 0.05, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.036, 0.1, 24]} />
          <Std color={C.shoe} rough={0.35} />
        </mesh>
        <mesh position={[0.045, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.022, 0.006, 8, 16]} />
          <Std color={C.shoe} rough={0.35} />
        </mesh>
      </group>
      {/* plant */}
      <group position={[-0.78, 0.76, -0.3]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.05, 0.12, 20]} />
          <Std color="#d9d4ca" rough={0.9} />
        </mesh>
        {[0, 1.3, 2.6, 3.9, 5.2].map((r, i) => (
          <mesh key={r} position={[Math.cos(r) * 0.04, 0.2 + (i % 2) * 0.05, Math.sin(r) * 0.04]} rotation={[Math.cos(r) * 0.5, r, Math.sin(r) * 0.5]} castShadow>
            <coneGeometry args={[0.035, 0.22, 6]} />
            <Std color="#3f5a3a" rough={0.8} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Chair() {
  return (
    <group position={[0, 0, 0.82]}>
      <mesh position={[0, 0.47, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.07, 0.46]} />
        <Std color="#141416" rough={0.7} />
      </mesh>
      <mesh position={[0, 0.72, 0.25]} rotation={[0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.4, 0.05]} />
        <Std color="#141416" rough={0.7} />
      </mesh>
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.42, 12]} />
        <Std color={C.metal} rough={0.3} metal={0.8} />
      </mesh>
      {[0, 1.26, 2.51, 3.77, 5.03].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.17, 0.04, Math.sin(a) * 0.17]} rotation={[0, -a, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.34, 8]} />
          <Std color={C.metal} rough={0.3} metal={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/** The developer. Hands type, head follows the work and glances at the second screen. */
function Developer({ motion }: { motion: boolean }) {
  const head = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const limbs = useRef<Record<string, THREE.Mesh | null>>({});
  const joints = useRef<Record<string, THREE.Mesh | null>>({});

  const P = useMemo(
    () => ({
      lS: new THREE.Vector3(-0.2, 1.06, 0.8),
      rS: new THREE.Vector3(0.2, 1.06, 0.8),
      lH: new THREE.Vector3(),
      rH: new THREE.Vector3(),
      lE: new THREE.Vector3(),
      rE: new THREE.Vector3(),
    }),
    []
  );

  const pose = (t: number) => {
    const typeL = motion ? Math.max(0, Math.sin(t * 15)) * 0.014 : 0;
    const typeR = motion ? Math.max(0, Math.sin(t * 15 + 1.9)) * 0.014 : 0;
    const driftL = motion ? Math.sin(t * 2.3) * 0.025 : 0;
    const driftR = motion ? Math.sin(t * 1.7 + 1) * 0.025 : 0;
    P.lH.set(-0.1 + driftL, 0.8 + typeL, 0.24);
    P.rH.set(0.1 + driftR, 0.8 + typeR, 0.24);
    P.lE.lerpVectors(P.lS, P.lH, 0.5).add(tmp.set(-0.09, -0.16, 0.08));
    P.rE.lerpVectors(P.rS, P.rH, 0.5).add(tmp.set(0.09, -0.16, 0.08));

    span(limbs.current.lUpper, P.lS, P.lE);
    span(limbs.current.lFore, P.lE, P.lH);
    span(limbs.current.rUpper, P.rS, P.rE);
    span(limbs.current.rFore, P.rE, P.rH);
    joints.current.lHand?.position.copy(P.lH);
    joints.current.rHand?.position.copy(P.rH);
    joints.current.lElbow?.position.copy(P.lE);
    joints.current.rElbow?.position.copy(P.rE);

    if (head.current) {
      // every ~9s, glance across at the Pixvora screen
      const glance = motion ? THREE.MathUtils.smoothstep(Math.sin(t * 0.7), 0.82, 0.98) : 0;
      head.current.rotation.y = THREE.MathUtils.lerp(0.08, -0.38, glance);
      head.current.rotation.x = -0.12 + (motion ? Math.sin(t * 7.5) * 0.012 : 0);
    }
    if (torso.current) torso.current.position.y = motion ? Math.sin(t * 1.4) * 0.004 : 0; // breathing
  };

  useFrame(({ clock }) => pose(clock.elapsedTime));
  useEffect(() => pose(0)); // initial pose for static frames

  const set = (bag: React.RefObject<Record<string, THREE.Mesh | null>>, k: string) => (m: THREE.Mesh | null) => {
    bag.current[k] = m;
  };

  const limb = (k: string, r: number, color: string) => (
    <mesh ref={set(limbs, k)} castShadow>
      <cylinderGeometry args={[r, r * 0.92, 1, 14]} />
      <Std color={color} />
    </mesh>
  );
  const ball = (k: string, r: number, color: string) => (
    <mesh ref={set(joints, k)} castShadow>
      <sphereGeometry args={[r, 16, 12]} />
      <Std color={color} />
    </mesh>
  );

  return (
    <group>
      <group ref={torso}>
        {/* torso: hoodie, leaning toward the screens */}
        <mesh position={[0, 0.85, 0.84]} rotation={[-0.18, 0, 0]} castShadow>
          <capsuleGeometry args={[0.15, 0.3, 8, 20]} />
          <Std color={C.hoodie} />
        </mesh>
        {/* hood folded on the back */}
        <mesh position={[0, 1.06, 0.95]} rotation={[0.6, 0, 0]} scale={[1, 0.6, 0.8]} castShadow>
          <torusGeometry args={[0.1, 0.045, 10, 24]} />
          <Std color={C.hoodie} />
        </mesh>
        {/* neck + head */}
        <mesh position={[0, 1.1, 0.79]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 0.08, 14]} />
          <Std color={C.skin} rough={0.6} />
        </mesh>
        <group ref={head} position={[0, 1.22, 0.76]}>
          <mesh castShadow>
            <sphereGeometry args={[0.105, 28, 24]} />
            <Std color={C.skin} rough={0.6} />
          </mesh>
          {/* hair */}
          <mesh position={[0, 0.03, 0.012]} scale={[1.06, 0.9, 1.08]} castShadow>
            <sphereGeometry args={[0.105, 28, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <Std color={C.hair} rough={0.9} />
          </mesh>
          <mesh position={[0, -0.012, 0.028]} scale={[1.03, 0.96, 0.98]} castShadow>
            <sphereGeometry args={[0.1, 24, 20]} />
            <Std color={C.hair} rough={0.9} />
          </mesh>
          {/* headphones */}
          <mesh position={[0, 0.01, 0.01]} castShadow>
            <torusGeometry args={[0.118, 0.01, 8, 32, Math.PI]} />
            <Std color="#111" rough={0.4} metal={0.3} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.112, -0.01, 0.01]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.03, 20]} />
              <Std color="#111" rough={0.4} metal={0.3} />
            </mesh>
          ))}
          {[-1, 1].map((s) => (
            <mesh key={`ring${s}`} position={[s * 0.128, -0.01, 0.01]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.03, 0.004, 6, 20]} />
              <meshBasicMaterial color={C.accent} toneMapped={false} />
            </mesh>
          ))}
          {/* nose, a hint of a face for the side view */}
          <mesh position={[0, -0.01, -0.1]} castShadow>
            <sphereGeometry args={[0.016, 10, 8]} />
            <Std color={C.skin} rough={0.6} />
          </mesh>
        </group>
      </group>

      {/* arms */}
      {limb("lUpper", 0.048, C.hoodie)}
      {limb("lFore", 0.042, C.hoodie)}
      {limb("rUpper", 0.048, C.hoodie)}
      {limb("rFore", 0.042, C.hoodie)}
      {ball("lElbow", 0.046, C.hoodie)}
      {ball("rElbow", 0.046, C.hoodie)}
      {ball("lHand", 0.032, C.skin)}
      {ball("rHand", 0.032, C.skin)}

      {/* legs */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.1, 0.56, 0.66]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <capsuleGeometry args={[0.065, 0.32, 6, 14]} />
            <Std color={C.pants} />
          </mesh>
          <mesh position={[s * 0.11, 0.3, 0.46]} castShadow>
            <capsuleGeometry args={[0.055, 0.42, 6, 14]} />
            <Std color={C.pants} />
          </mesh>
          <mesh position={[s * 0.11, 0.04, 0.42]} castShadow>
            <boxGeometry args={[0.1, 0.07, 0.22]} />
            <Std color={C.shoe} rough={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CodeScreen({ motion }: { motion: boolean }) {
  const { texture, draw } = useCodeTexture();
  const invalidate = useThree((s) => s.invalidate);
  const state = useRef({ shown: 0, last: -1, hold: 0 });

  useEffect(() => {
    const start = motion ? Math.floor(TOTAL_CHARS * 0.45) : TOTAL_CHARS; // never start on an empty editor
    draw(start, true);
    state.current.shown = start;
    invalidate(); // redraw once when animation is paused
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion]);

  useFrame(({ clock }) => {
    if (!motion) return;
    const t = clock.elapsedTime;
    const s = state.current;
    if (t - s.last < 0.045) return; // ~22 updates per second is plenty for typing
    s.last = t;
    if (s.shown < TOTAL_CHARS) s.shown += 1 + (Math.random() < 0.3 ? 1 : 0);
    else if ((s.hold += 1) > 90) { s.shown = Math.floor(TOTAL_CHARS * 0.2); s.hold = 0; } // pause, then start over
    draw(s.shown, Math.floor(t * 2) % 2 === 0);
  });

  return <meshBasicMaterial map={texture} toneMapped={false} />;
}

function CameraRig({ motion, hero }: { motion: boolean; hero: boolean }) {
  const { camera, size, pointer } = useThree();
  const shift = useRef("");
  const look = useMemo(() => new THREE.Vector3(0.02, 0.98, 0.2), []);
  const base = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }, dt) => {
    const narrow = size.width / size.height < 1;
    base.set(narrow ? 2.35 : 1.85, narrow ? 1.8 : 1.5, narrow ? 3.7 : 2.35);
    const t = clock.elapsedTime;
    const px = motion ? pointer.x * 0.35 + Math.sin(t * 0.15) * 0.08 : 0;
    const py = motion ? pointer.y * 0.18 : 0;
    const k = motion ? 1 - Math.pow(0.001, dt) : 1; // frame-rate independent lerp
    camera.position.x += (base.x + px - camera.position.x) * k;
    camera.position.y += (base.y + py - camera.position.y) * k;
    camera.position.z += (base.z - px * 0.4 - camera.position.z) * k;
    camera.lookAt(look);

    // Lens shift for the hero: leave room for the text overlay.
    // Wide screens push the desk to the right; tall screens push it up.
    const key = `${size.width}x${size.height}`;
    if (hero && shift.current !== key && camera instanceof THREE.PerspectiveCamera) {
      shift.current = key;
      const { width: w, height: h } = size;
      if (narrow) camera.setViewOffset(w, h, 0, h * 0.16, w, h);
      else camera.setViewOffset(w, h, -w * 0.17, h * 0.02, w, h);
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

function Room() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0b1219" roughness={0.95} />
      </mesh>
      <mesh position={[0, 2, -1.1]} receiveShadow>
        <planeGeometry args={[30, 6]} />
        <meshStandardMaterial color="#09111a" roughness={1} />
      </mesh>
      {/* bias lighting behind the monitors: cyan, matching the site accent */}
      <pointLight position={[0, 1.15, -0.45]} color={C.accent} intensity={2.8} distance={1.8} decay={1.8} />
    </group>
  );
}

export default function DeveloperScene({ hero = false }: { hero?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [motion, setMotion] = useState(true);

  // Respect reduced motion, and keep listening in case the setting changes.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Stop rendering when the scene is scrolled out of view.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={hero ? "scene scene--hero" : "scene"} role="img" aria-label="3D illustration: a developer in headphones typing code at a desk, with the Pixvora website open on a second monitor.">
      <Canvas
        shadows
        dpr={[1, 2]}
        frameloop={visible && motion ? "always" : "demand"}
        camera={{ fov: 34, near: 0.1, far: 40, position: [1.85, 1.5, 2.35] }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.3;
        }}
      >
        <color attach="background" args={[C.bg]} />
        <fog attach="fog" args={[C.bg, 3.2, 7.5]} />
        <ambientLight intensity={0.38} />
        <hemisphereLight args={["#bcd6ff", "#08111c", 0.3]} />
        {/* screen glow onto the face and desk */}
        <pointLight position={[0, 1.12, 0.15]} color={C.screen} intensity={2.8} distance={2} decay={2} />
        {/* soft warm fill from the front-right so the figure reads against the dark */}
        <pointLight position={[1.3, 1.3, 1.7]} color={C.warm} intensity={1.1} distance={4.5} decay={1.6} />
        {/* cool rim light from behind-left to separate him from the dark */}
        <directionalLight position={[-2.5, 2.6, -1.5]} color="#5fb8ff" intensity={0.8} />

        <Suspense fallback={null}>
          <Room />
          <Desk />
          <Monitor x={-0.34} rotY={0.22}><CodeScreen motion={motion} /></Monitor>
          <Monitor x={0.36} rotY={-0.22}><PixvoraScreen /></Monitor>
          <Lamp />
          <DeskProps />
          <Chair />
          <Developer motion={motion} />
          <Sparkles count={40} scale={[1.6, 1.2, 1.2]} position={[-0.3, 1.2, 0]} size={1.4} speed={motion ? 0.25 : 0} opacity={0.4} color="#8fdcff" />
          <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={6} blur={2.6} far={1.6} resolution={512} frames={1} />
        </Suspense>
        <CameraRig motion={motion} hero={hero} />
      </Canvas>
    </div>
  );
}
