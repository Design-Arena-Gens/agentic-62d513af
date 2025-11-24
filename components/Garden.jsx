"use client";

import { useMemo } from "react";
import * as THREE from "three";

export default function Garden() {
  const grassMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C6F6D5", roughness: 0.95 }), []);
  const pathMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#FBE7C6", roughness: 0.9 }), []);
  const flowerColors = ["#FF9AA2", "#FFB7B2", "#FFDAC1", "#E2F0CB", "#B5EAD7", "#C7CEEA"]; 

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[8, 60]} />
        <meshStandardMaterial color="#D9FBEA" roughness={1} />
      </mesh>

      {/* Grass patch */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[6.5, 60]} />
        <primitive object={grassMaterial} attach="material" />
      </mesh>

      {/* Winding path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.03, 0.1]} receiveShadow>
        <ringGeometry args={[0.6, 0.95, 60, 1, 0, Math.PI * 1.6]} />
        <primitive object={pathMaterial} attach="material" />
      </mesh>

      {/* Fence posts */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 6.8;
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, 0.4, Math.sin(angle) * radius]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.8, 8]} />
            <meshStandardMaterial color="#F6E3C5" />
          </mesh>
        );
      })}

      {/* Simple flowers */}
      {Array.from({ length: 30 }).map((_, i) => {
        const angle = (i / 30) * Math.PI * 2;
        const radius = 1.2 + (i % 10) * 0.35;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const color = flowerColors[i % flowerColors.length];
        return (
          <group key={i} position={[x, 0.02, z]}>
            <mesh castShadow position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.16, 6]} />
              <meshStandardMaterial color="#98FB98" />
            </mesh>
            <mesh castShadow position={[0, 0.18, 0]}>
              <torusGeometry args={[0.06, 0.02, 8, 18]} />
              <meshStandardMaterial color={color} />
            </mesh>
            <mesh castShadow position={[0, 0.18, 0]}>
              <sphereGeometry args={[0.025, 12, 12]} />
              <meshStandardMaterial color="#FFE066" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
