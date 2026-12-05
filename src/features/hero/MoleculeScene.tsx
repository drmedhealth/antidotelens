"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Quaternion, Vector3, type Group } from "three";

/**
 * A glowing ball-and-stick molecule turning slowly inside a lens ring. Decorative only
 * (aria-hidden). Glow comes from emissive materials (no post-processing, no colour blends).
 */

type Atom = { p: [number, number, number]; r: number; color: string };

const GREEN = "#12b76a";
const CORAL = "#ff5a4e";
const LIME = "#b5e61d";
const PALE = "#eaf7ef";

const ATOMS: Atom[] = [
  { p: [0, 0, 0], r: 0.34, color: GREEN },
  { p: [1.05, 0.55, 0.1], r: 0.3, color: CORAL },
  { p: [-1.0, 0.6, -0.2], r: 0.3, color: GREEN },
  { p: [0.1, -1.15, 0.25], r: 0.28, color: LIME },
  { p: [1.95, 0.1, -0.35], r: 0.2, color: PALE },
  { p: [1.2, 1.55, 0.3], r: 0.2, color: PALE },
  { p: [-1.9, 0.1, 0.2], r: 0.26, color: CORAL },
  { p: [-1.05, 1.6, -0.5], r: 0.2, color: PALE },
  { p: [0.95, -1.75, -0.1], r: 0.2, color: PALE },
  { p: [-0.75, -1.8, 0.55], r: 0.2, color: PALE },
];
const BONDS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 4],
  [1, 5],
  [2, 6],
  [2, 7],
  [3, 8],
  [3, 9],
];

function Bond({ a, b }: { a: Atom; b: Atom }) {
  const { mid, len, quat } = useMemo(() => {
    const va = new Vector3(...a.p);
    const vb = new Vector3(...b.p);
    const dir = vb.clone().sub(va);
    const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize());
    return { mid: va.add(vb).multiplyScalar(0.5), len: dir.length(), quat: q };
  }, [a, b]);
  return (
    <mesh position={mid} quaternion={quat}>
      <cylinderGeometry args={[0.07, 0.07, len, 12]} />
      <meshStandardMaterial
        color="#cfe9da"
        emissive="#12b76a"
        emissiveIntensity={0.25}
        roughness={0.4}
      />
    </mesh>
  );
}

function Molecule({ animate }: { animate: boolean }) {
  const group = useRef<Group>(null);
  const ring = useRef<Group>(null);
  useFrame(({ clock }, delta) => {
    if (!animate) return;
    if (group.current) {
      group.current.rotation.y += delta * 0.25;
      group.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.2;
    }
    if (ring.current) ring.current.rotation.z += delta * 0.1;
  });
  return (
    <>
      <group ref={group} rotation={[0.25, 0.6, 0]}>
        {BONDS.map(([i, j]) => {
          const a = ATOMS[i];
          const b = ATOMS[j];
          return a && b ? <Bond key={`${i}-${j}`} a={a} b={b} /> : null;
        })}
        {ATOMS.map((atom, i) => (
          <mesh key={i} position={atom.p}>
            <sphereGeometry args={[atom.r, 32, 32]} />
            <meshStandardMaterial
              color={atom.color}
              emissive={atom.color}
              emissiveIntensity={0.55}
              roughness={0.25}
              metalness={0.1}
            />
          </mesh>
        ))}
      </group>
      <group ref={ring} rotation={[0.15, -0.2, 0]}>
        <mesh>
          <torusGeometry args={[2.75, 0.09, 24, 120]} />
          <meshStandardMaterial
            color={LIME}
            emissive={LIME}
            emissiveIntensity={0.7}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[2.15, -2.15, 0]} rotation={[0, 0, Math.PI / 4]}>
          <capsuleGeometry args={[0.16, 1.1, 8, 16]} />
          <meshStandardMaterial
            color={CORAL}
            emissive={CORAL}
            emissiveIntensity={0.5}
            roughness={0.35}
          />
        </mesh>
      </group>
    </>
  );
}

export default function MoleculeScene({ animate }: { animate: boolean }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.75]}
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [0, 0, 8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <pointLight position={[-3, -2, 3]} intensity={12} color={CORAL} />
      <pointLight position={[3, 2, 2]} intensity={10} color={GREEN} />
      <Molecule animate={animate} />
    </Canvas>
  );
}
