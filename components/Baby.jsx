"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Baby() {
  const group = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!group.current) return;
    group.current.position.y = 0.05 + Math.sin(t * 1.5) * 0.03;
    group.current.rotation.y = Math.sin(t * 0.5) * 0.1;

    if (headRef.current) headRef.current.rotation.y = Math.sin(t * 0.8) * 0.15;
    if (leftArmRef.current) leftArmRef.current.rotation.z = Math.sin(t * 2.0) * 0.07 - 0.6;
    if (rightArmRef.current) rightArmRef.current.rotation.z = -Math.sin(t * 2.0) * 0.07 + 0.6;
  });

  const pastelSkin = new THREE.Color("#FFD8C2");
  const pastelShirt = new THREE.Color("#9BD1FF");
  const pastelShorts = new THREE.Color("#FFB3C1");
  const pastelSocks = new THREE.Color("#FFF2CC");
  const hairColor = new THREE.Color("#6B4F3B");

  return (
    <group ref={group} position={[0, 0.5, 0]} castShadow receiveShadow>
      {/* Body */}
      <mesh castShadow position={[0, 0.65, 0]}>
        <capsuleGeometry args={[0.28, 0.7, 8, 16]} />
        <meshStandardMaterial color={pastelShirt} roughness={0.7} metalness={0.0} />
      </mesh>

      {/* Head */}
      <group ref={headRef} position={[0, 1.25, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.28, 24, 24]} />
          <meshStandardMaterial color={pastelSkin} roughness={0.9} />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.09, 0.03, 0.26]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial color="#2f3f4f" />
        </mesh>
        <mesh position={[0.09, 0.03, 0.26]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial color="#2f3f4f" />
        </mesh>
        {/* Tiny smile */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.07, 0.25]}>
          <torusGeometry args={[0.06, 0.01, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#ff6b6b" />
        </mesh>
        {/* Hair tuft */}
        <mesh position={[0.02, 0.28, 0.02]} rotation={[0, 0, -0.4]}>
          <capsuleGeometry args={[0.02, 0.08, 8, 16]} />
          <meshStandardMaterial color={hairColor} roughness={0.6} />
        </mesh>
      </group>

      {/* Shorts */}
      <mesh castShadow position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.28, 0.3, 0.28, 16]} />
        <meshStandardMaterial color={pastelShorts} roughness={0.8} />
      </mesh>

      {/* Legs */}
      <group position={[0, 0.1, 0]}>
        <mesh castShadow position={[-0.12, -0.18, 0]}>
          <capsuleGeometry args={[0.07, 0.25, 8, 16]} />
          <meshStandardMaterial color={pastelSkin} />
        </mesh>
        <mesh castShadow position={[0.12, -0.18, 0]}>
          <capsuleGeometry args={[0.07, 0.25, 8, 16]} />
          <meshStandardMaterial color={pastelSkin} />
        </mesh>
        {/* Socks */}
        <mesh receiveShadow position={[-0.12, -0.36, 0.08]}>
          <boxGeometry args={[0.13, 0.07, 0.22]} />
          <meshStandardMaterial color={pastelSocks} />
        </mesh>
        <mesh receiveShadow position={[0.12, -0.36, 0.08]}>
          <boxGeometry args={[0.13, 0.07, 0.22]} />
          <meshStandardMaterial color={pastelSocks} />
        </mesh>
      </group>

      {/* Arms with food packets */}
      <group position={[0, 0.7, 0]}>
        <group ref={leftArmRef} position={[-0.33, 0.05, 0]} rotation={[0, 0, -0.6]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.06, 0.28, 8, 16]} />
            <meshStandardMaterial color={pastelSkin} />
          </mesh>
          {/* Left hand food packet */}
          <group position={[-0.17, -0.12, 0.02]} rotation={[0.2, 0.2, -0.1]}>
            <mesh castShadow>
              <boxGeometry args={[0.14, 0.18, 0.05]} />
              <meshStandardMaterial color="#FFDE59" />
            </mesh>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[0.12, 0.16]} />
              <meshBasicMaterial color="#FF7AA2" />
            </mesh>
          </group>
        </group>
        <group ref={rightArmRef} position={[0.33, 0.05, 0]} rotation={[0, 0, 0.6]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.06, 0.28, 8, 16]} />
            <meshStandardMaterial color={pastelSkin} />
          </mesh>
          {/* Right hand food packet */}
          <group position={[0.17, -0.12, 0.02]} rotation={[0.2, -0.2, 0.1]}>
            <mesh castShadow>
              <boxGeometry args={[0.16, 0.2, 0.06]} />
              <meshStandardMaterial color="#8DE3B0" />
            </mesh>
            <mesh position={[0, 0, 0.033]}>
              <planeGeometry args={[0.13, 0.18]} />
              <meshBasicMaterial color="#6C8CFF" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
