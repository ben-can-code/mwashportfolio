"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random";
import type { Mesh, Points as ThreePoints } from "three";

interface StarsProps {
  count?: number;
  radius?: number;
}

function Stars({ count = 5000, radius = 1.5 }: StarsProps) {
  const ref = useRef<ThreePoints>(null);
  const { mouse } = useThree();

  const positions = useMemo(
    () =>
      random.inSphere(
        new Float32Array(count * 3),
        { radius }
      ) as Float32Array,
    [count, radius]
  );

  useFrame((_, delta) => {
    if (!ref.current) return;

    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;

    ref.current.rotation.x += mouse.y * delta * 0.05;
    ref.current.rotation.y += mouse.x * delta * 0.05;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        positions={positions}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          color="#C8A2D8"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

function FloatingOrb() {
  const ref = useRef<Mesh>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (!ref.current) return;

    ref.current.position.x = mouse.x * 0.5;
    ref.current.position.y = mouse.y * 0.5;
  });

  return (
    <Float
      speed={4}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh ref={ref} position={[0, 0, -0.5]}>
        <sphereGeometry args={[0.15, 32, 32]} />

        <meshStandardMaterial
          color="#4ECDC4"
          emissive="#4ECDC4"
          emissiveIntensity={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
}

export function EnhancedStarsBackground() {
  return (
    <div
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{ antialias: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />

        <Stars count={5000} radius={1.5} />

        <FloatingOrb />
      </Canvas>
    </div>
  );
}

export default EnhancedStarsBackground;