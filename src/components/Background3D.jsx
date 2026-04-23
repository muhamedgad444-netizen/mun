import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedStars() {
  const starsRef = useRef();

  useFrame((_, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.x += delta * 0.02;
      starsRef.current.rotation.y += delta * 0.01;
    }
  });

  return (
    <group ref={starsRef}>
      <Stars radius={120} depth={60} count={6000} factor={4} saturation={0} fade speed={0.5} />
    </group>
  );
}

function FloatingParticles() {
  const meshRef = useRef();
  const count = 80;
  const positions = useRef(
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 40,
      y: (Math.random() - 0.5) * 40,
      z: (Math.random() - 0.5) * 20,
      speed: Math.random() * 0.3 + 0.1,
    }))
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    const pos = meshRef.current.geometry.attributes.position;
    positions.current.forEach((p, i) => {
      pos.setXYZ(
        i,
        p.x + Math.sin(time * p.speed + i) * 0.5,
        p.y + Math.cos(time * p.speed * 0.7 + i) * 0.5,
        p.z
      );
    });
    pos.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={new Float32Array(positions.current.flatMap(p => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#ffffff" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

export default function Background3D() {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <color attach="background" args={['#050508']} />
        <fog attach="fog" args={['#050508', 10, 80]} />
        <ambientLight intensity={0.3} />
        <AnimatedStars />
        <FloatingParticles />
      </Canvas>
    </div>
  );
}
