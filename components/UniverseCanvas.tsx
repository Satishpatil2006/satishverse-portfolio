
"use client";

import dynamic from "next/dynamic";

const UniverseScene = dynamic(() => import("./UniverseScene"), {
  ssr: false,
  loading: () => <div className="scene-loading">Entering Satishverse...</div>,
});

export default function UniverseCanvas() {
  return (
    <div className="universe-canvas">
      <UniverseScene />
    </div>
  );
}
