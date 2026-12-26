"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/*
  Projector. Owner: D2.
  Scene 1 procedural 3D cinema projector built from boxes, cylinders,
  and extruded reel circles with holes (no external model files).
*/

function createReelGeometry(): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  outer.absarc(0, 0, 0.55, 0, Math.PI * 2, false);

  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.1, 0, Math.PI * 2, true);
  outer.holes.push(centerHole);

  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const hole = new THREE.Path();
    hole.absarc(
      Math.cos(angle) * 0.3,
      Math.sin(angle) * 0.3,
      0.11,
      0,
      Math.PI * 2,
      true,
    );
    outer.holes.push(hole);
  }

  return new THREE.ExtrudeGeometry(outer, {
    depth: 0.08,
    bevelEnabled: false,
    curveSegments: 24,
  });
}

export function Projector({ position = [0, 0.2, 2.2] as [number, number, number] }) {
  const frontReelRef = useRef<THREE.Mesh>(null);
  const backReelRef = useRef<THREE.Mesh>(null);
  const reelGeometry = useMemo(() => createReelGeometry(), []);

  useFrame((_, delta) => {
    if (frontReelRef.current) frontReelRef.current.rotation.z -= delta * 1.1;
    if (backReelRef.current) backReelRef.current.rotation.z -= delta * 1.1;
  });

  return (
    <group position={position}>
      {/* Main projector body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 0.75, 0.65]} />
        <meshStandardMaterial color="#24170f" metalness={0.5} roughness={0.45} />
      </mesh>

      {/* Lens barrel */}
      <mesh position={[-0.75, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.22, 0.45, 20]} />
        <meshStandardMaterial color="#5a3a24" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Glowing lens glass */}
      <mesh position={[-0.98, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 0.04, 20]} />
        <meshBasicMaterial color="#e3a92b" />
      </mesh>

      {/* Top reels */}
      <mesh ref={frontReelRef} geometry={reelGeometry} position={[-0.25, 0.85, -0.04]}>
        <meshStandardMaterial color="#e3a92b" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh ref={backReelRef} geometry={reelGeometry} position={[0.45, 0.8, -0.04]}>
        <meshStandardMaterial color="#7a1212" metalness={0.4} roughness={0.5} />
      </mesh>
    </group>
  );
}
