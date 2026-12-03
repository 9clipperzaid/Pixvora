"use client";

import dynamic from "next/dynamic";

// WebGL only runs in the browser, so the scene is loaded client-side and split into its own chunk.
const DeveloperScene = dynamic(() => import("./DeveloperScene"), {
  ssr: false,
  loading: () => (
    <div className="scene scene--hero scene--loading">
      <span className="label dim">Loading scene…</span>
    </div>
  ),
});

export default function Scene3D({ hero = false }: { hero?: boolean }) {
  return <DeveloperScene hero={hero} />;
}
