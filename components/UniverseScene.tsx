
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Stars,
} from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function EnergyOrb() {
  const orb = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!orb.current) return;

    orb.current.rotation.y += delta * 0.16;
    orb.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.6}>
      <group ref={orb}>
        {/* Main energy sphere */}
        <mesh>
          <icosahedronGeometry args={[1.35, 5]} />
          <MeshDistortMaterial
            color="#39ffc0"
            emissive="#087a56"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.3}
            distort={0.32}
            speed={2}
          />
        </mesh>

        {/* Orbital rings */}
        <mesh rotation={[1.1, 0.3, 0.2]}>
          <torusGeometry args={[1.9, 0.012, 16, 120]} />
          <meshBasicMaterial color="#62ffd2" transparent opacity={0.8} />
        </mesh>

        <mesh rotation={[0.3, 1.1, 1.1]}>
          <torusGeometry args={[2.15, 0.009, 16, 120]} />
          <meshBasicMaterial color="#168c78" transparent opacity={0.7} />
        </mesh>

        <mesh rotation={[1.4, 0.2, 0.7]}>
          <torusGeometry args={[1.65, 0.008, 16, 120]} />
          <meshBasicMaterial color="#d0fff0" transparent opacity={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

export default function UniverseScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 4]} intensity={35} color="#52ffc4" />
      <pointLight position={[-4, -3, 2]} intensity={15} color="#168b82" />

      <Stars
        radius={70}
        depth={45}
        count={1800}
        factor={3}
        fade
        speed={0.5}
      />

      <EnergyOrb />

      <Sparkles
        count={90}
        scale={7}
        size={2}
        speed={0.35}
        color="#78ffda"
        opacity={0.7}
      />
    </Canvas>
  );
}
