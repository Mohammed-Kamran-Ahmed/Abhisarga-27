"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/*
  CameraRig. Owner: D2.
  Reads scroll progress (0..1) from a mutable ref (never React state) and
  moves the camera along a CatmullRomCurve3 across Scenes 1, 2, and 6.
*/

type Props = {
  progressRef: React.MutableRefObject<number>;
};

export function CameraRig({ progressRef }: Props) {
  const { camera } = useThree();
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0, -2), []);
  const smoothedProgress = useRef(0);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.8, 6.5),   // Scene 1: Projector & beam
        new THREE.Vector3(2.2, 0.4, 2.5), // Scene 2: Flashback film strip
        new THREE.Vector3(0.5, 0.1, -1.5),// Transition past HTML scenes 3-5
        new THREE.Vector3(0, 0.3, -5.5),  // Scene 6: Closing marquee
      ]),
    [],
  );

  const lookCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, 0),
        new THREE.Vector3(0, 0, -1.5),
        new THREE.Vector3(0, 0, -5),
        new THREE.Vector3(0, 0.2, -9),
      ]),
    [],
  );

  useFrame((_, delta) => {
    const target = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      target,
      Math.min(1, delta * 6),
    );

    curve.getPointAt(smoothedProgress.current, camera.position);
    lookCurve.getPointAt(smoothedProgress.current, targetLookAt);
    camera.lookAt(targetLookAt);
  });

  return null;
}
