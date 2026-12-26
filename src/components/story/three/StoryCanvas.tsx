"use client";

import { Canvas } from "@react-three/fiber";
import { Beam } from "./Beam";
import { CameraRig } from "./CameraRig";
import { FilmStrip } from "./FilmStrip";
import { MarqueeBulbs } from "./MarqueeBulbs";
import { Projector } from "./Projector";

/*
  StoryCanvas. Owner: D2.
  Single fixed Three.js canvas behind HTML story sections.
  Budgets: dpr <= 1.5, no real-time shadows, no post-processing,
  pauses rendering when tab/canvas is hidden, mounts only current + next scene.
*/

type Props = {
  progressRef: React.MutableRefObject<number>;
  activeScene: number;
  visible: boolean;
};

export default function StoryCanvas({
  progressRef,
  activeScene,
  visible,
}: Props) {
  const showScene1 = activeScene <= 2;
  const showScene2 = activeScene >= 1 && activeScene <= 4;
  const showScene6 = activeScene >= 4;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        dpr={[1, 1.5]}
        shadows={false}
        frameloop={visible ? "always" : "never"}
        camera={{ fov: 45, near: 0.1, far: 40, position: [0, 0.8, 6.5] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.75} color="#f8efd8" />
        <directionalLight position={[4, 6, 5]} intensity={1.1} color="#f3d8ad" />

        <CameraRig progressRef={progressRef} />

        {showScene1 ? (
          <group>
            <Projector />
            <Beam />
          </group>
        ) : null}

        {showScene2 ? <FilmStrip /> : null}

        {showScene6 ? <MarqueeBulbs /> : null}
      </Canvas>
    </div>
  );
}
