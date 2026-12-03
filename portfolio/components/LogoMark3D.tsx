"use client";

import dynamic from "next/dynamic";

// WebGL only runs in the browser; nothing is rendered on the server.
const LogoScene = dynamic(() => import("./LogoScene"), { ssr: false, loading: () => <div className="mark3d" aria-hidden="true" /> });

export default function LogoMark3D() {
  return <LogoScene />;
}
