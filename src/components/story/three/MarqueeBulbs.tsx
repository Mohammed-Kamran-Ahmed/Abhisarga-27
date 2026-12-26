"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/*
  MarqueeBulbs. Owner: D2.
  Scene 6 closing marquee border rendered with a single InstancedMesh
  of warm gold bulbs (no rapid flashing).
*/

export function MarqueeBulbs({
  position = [0, 0.2, -9] as [number, number, number],
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  const bulbPositions = useMemo(() => {
    const pts: [number, number, number][] = [];
    const w = 3.2;
    const h = 1.6;
    const cols = 10;
    const rows = 5;

    for (let i = 0; i <= cols; i++) {
      const x = -w / 2 + (i / cols) * w;
      pts.push([x, h / 2, 0]);
      pts.push([x, -h / 2, 0]);
    }
    for (let j = 1; j < rows; j++) {
      const y = -h / 2 + (j / rows) * h;
      pts.push([-w / 2, y, 0]);
      pts.push([w / 2, y, 0]);
    }
    return pts;
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    bulbPositions.forEach(([x, y, z], i) => {
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [bulbPositions]);

  useFrame(({ clock }) => {
    if (!materialRef.current) return;
    // Gentle slow breathing well below 3 flashes/sec
    materialRef.current.emissiveIntensity =
      0.85 + Math.sin(clock.getElapsedTime() * 1.4) * 0.2;
  });

  return (
    <group position={position}>
      {/* Marquee backing board */}
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[3.5, 1.9, 0.12]} />
        <meshStandardMaterial color="#7a1212" roughness={0.6} />
      </mesh>

      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, bulbPositions.length]}
      >
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial
          ref={materialRef}
          color="#e3a92b"
          emissive="#e3a92b"
          emissiveIntensity={0.9}
        />
      </instancedMesh>
    </group>
  );
}
