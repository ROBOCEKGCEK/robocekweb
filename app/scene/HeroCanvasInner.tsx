"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import LabScene from "./LabScene";

export default function HeroCanvasInner() {
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduceMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  if (reduceMotion) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(61,255,154,0.16),transparent_42%)]" />
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 1.5, 7.4], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="absolute inset-0 h-full w-full"
    >
      <Suspense fallback={null}>
        <LabScene />
      </Suspense>
    </Canvas>
  );
}
