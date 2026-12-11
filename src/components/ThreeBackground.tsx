import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalParticles() {
  const ref = useRef<THREE.Points>(null!);
  const count = 1800;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const isAmber = i % 9 === 0;
      if (isAmber) {
        col[i * 3] = 0.98;
        col[i * 3 + 1] = 0.45;
        col[i * 3 + 2] = 0.09;
      } else {
        const shade = 0.55 + Math.random() * 0.35;
        col[i * 3] = shade;
        col[i * 3 + 1] = shade;
        col[i * 3 + 2] = shade;
      }
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 45;
      ref.current.rotation.y -= delta / 60;
    }
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.014}
        sizeAttenuation
        depthWrite={false}
        opacity={0.38}
      />
    </Points>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-transparent opacity-60">
      <Canvas camera={{ position: [0, 0, 5], fov: 65 }}>
        <ArchitecturalParticles />
      </Canvas>
    </div>
  );
}
