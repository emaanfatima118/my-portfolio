import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Torus, Icosahedron, Octahedron } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

function Rig({ children }) {
  const group = useRef(null);
  const angle = useRef(0);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!group.current) return;
    angle.current += delta * 0.14;
    target.current.x = THREE.MathUtils.lerp(target.current.x, state.pointer.y * 0.28, 0.04);
    target.current.y = THREE.MathUtils.lerp(target.current.y, state.pointer.x * 0.4, 0.04);
    group.current.rotation.y = angle.current + target.current.y;
    group.current.rotation.x = target.current.x;
  });

  return <group ref={group}>{children}</group>;
}

function Core() {
  const meshRef = useRef(null);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.z += delta * 0.06;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.7} floatIntensity={1.4}>
      <Icosahedron ref={meshRef} args={[1.35, 6]}>
        <MeshDistortMaterial
          color="#BD5579"
          emissive="#6B2A3C"
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.9}
          distort={0.38}
          speed={1.8}
        />
      </Icosahedron>
    </Float>
  );
}

function ShellWireframe() {
  const ref = useRef(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.08;
      ref.current.rotation.x += delta * 0.03;
    }
  });
  return (
    <Icosahedron ref={ref} args={[1.9, 1]}>
      <meshBasicMaterial color="#EA9D9D" wireframe transparent opacity={0.3} />
    </Icosahedron>
  );
}

function OrbitRings() {
  const r1 = useRef(null);
  const r2 = useRef(null);
  useFrame((_, delta) => {
    if (r1.current) r1.current.rotation.x += delta * 0.18;
    if (r2.current) r2.current.rotation.y += delta * 0.14;
  });
  return (
    <>
      <Torus ref={r1} args={[2.5, 0.012, 16, 120]} rotation={[1.1, 0.4, 0]}>
        <meshBasicMaterial color="#FFEBB8" transparent opacity={0.55} />
      </Torus>
      <Torus ref={r2} args={[2.9, 0.008, 16, 120]} rotation={[0.3, 1.2, 0.6]}>
        <meshBasicMaterial color="#8A3169" transparent opacity={0.45} />
      </Torus>
    </>
  );
}

function Satellites() {
  const positions = [
    [2.4, 0.5, -0.6],
    [-2.2, -0.7, 0.4],
    [0.5, 1.6, -0.8],
  ];
  return positions.map((pos, i) => (
    <Float key={i} speed={1.2 + i * 0.3} rotationIntensity={1.4} floatIntensity={2}>
      <Octahedron args={[0.14 + i * 0.03, 0]} position={pos}>
        <meshStandardMaterial
          color={i === 0 ? '#EA9D9D' : i === 1 ? '#FFEBB8' : '#BD5579'}
          emissive={i === 0 ? '#EA9D9D' : i === 1 ? '#FFEBB8' : '#BD5579'}
          emissiveIntensity={0.6}
          roughness={0.3}
        />
      </Octahedron>
    </Float>
  ));
}

export default function Hero3D() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={10} color="#EA9D9D" distance={12} />
      <pointLight position={[-4, -2, 3]} intensity={12} color="#8A3169" distance={12} />
      <pointLight position={[0, 4, -3]} intensity={8} color="#FFEBB8" distance={14} />

      <Rig>
        <Core />
        <ShellWireframe />
        <OrbitRings />
        <Satellites />
      </Rig>

      <Sparkles count={70} scale={7} size={1.6} speed={0.25} opacity={0.55} color="#FFEBB8" />

      <EffectComposer>
        <Bloom luminanceThreshold={0.15} luminanceSmoothing={0.9} intensity={0.65} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
