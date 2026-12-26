"use client";

import * as THREE from "three";

/*
  Beam. Owner: D2.
  Scene 1 transparent light cone from the projector lens.
*/

export function Beam({ position = [-2.8, 0.25, 2.2] as [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0, 0, -Math.PI / 2]}>
      <coneGeometry args={[1.4, 3.8, 24, 1, true]} />
      <meshBasicMaterial
        color="#f8efd8"
        transparent
        opacity={0.14}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
