"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("../components/Scene"), { ssr: false });

export default function Page() {
  return (
    <main className="container">
      <header className="header">
        <h1>Sunny Garden Play</h1>
        <p>Bright, playful, fully 3D animated afternoon.</p>
      </header>
      <div className="canvasWrap">
        <Scene />
      </div>
      <footer className="footer">Made with React Three Fiber</footer>
    </main>
  );
}
