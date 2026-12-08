"use client";

import dynamic from "next/dynamic";

const HeroCanvasInner = dynamic(() => import("./HeroCanvasInner"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(61,255,154,0.12),transparent_45%)]" />
  ),
});

export default function HeroCanvas() {
  return <HeroCanvasInner />;
}
