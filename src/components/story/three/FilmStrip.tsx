"use client";

import { useMemo } from "react";
import * as THREE from "three";

/*
  FilmStrip. Owner: D2.
  Scene 2 bent film-strip plane built procedurally with a lightweight
  512px canvas texture (zero external network fetches, well under 1MB).
*/

function createFilmStripTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#120c0a";
    ctx.fillRect(0, 0, 512, 128);

    // Sprocket holes top and bottom
    ctx.fillStyle = "#ebcf9f";
    for (let x = 8; x < 512; x += 24) {
      ctx.fillRect(x, 6, 12, 10);
      ctx.fillRect(x, 112, 12, 10);
    }

    // Film frames
    for (let i = 0; i < 4; i++) {
      const fx = 16 + i * 124;
      ctx.fillStyle = i % 2 === 0 ? "#7a1212" : "#5a3a24";
      ctx.fillRect(fx, 24, 110, 80);
      ctx.strokeStyle = "#e3a92b";
      ctx.lineWidth = 2;
      ctx.strokeRect(fx, 24, 110, 80);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createBentPlaneGeometry(): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(5.6, 1.35, 32, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = Math.sin((x / 5.6) * Math.PI) * 0.75;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function FilmStrip({ position = [0, 0, -2.2] as [number, number, number] }) {
  const geometry = useMemo(() => createBentPlaneGeometry(), []);
  const texture = useMemo(() => createFilmStripTexture(), []);

  return (
    <mesh position={position} geometry={geometry} rotation={[0.08, -0.2, 0]}>
      <meshStandardMaterial
        map={texture}
        roughness={0.5}
        metalness={0.1}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
