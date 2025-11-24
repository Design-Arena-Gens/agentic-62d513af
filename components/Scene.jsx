"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sky, ContactShadows, Environment } from "@react-three/drei";
import { Suspense } from "react";
import Baby from "./Baby";
import Garden from "./Garden";

export default function Scene() {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [4, 3, 6], fov: 45 }}>
      <color attach="background" args={["#EAF6FF"]} />
      <fog attach="fog" args={["#EAF6FF", 20, 60]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[6, 10, 4]}
        intensity={1.3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <Suspense fallback={null}>
        <Sky turbidity={6} rayleigh={1.2} mieCoefficient={0.02} mieDirectionalG={0.9} elevation={35} azimuth={180} />
        <Environment preset="sunset" />
        <group position={[0, 0, 0]}>
          <Garden />
          <Baby />
        </group>
        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={0.4}
          scale={20}
          blur={2.4}
          far={10}
        />
      </Suspense>

      <OrbitControls enablePan={false} maxPolarAngle={Math.PI * 0.49} minDistance={4} maxDistance={10} />
    </Canvas>
  );
}
