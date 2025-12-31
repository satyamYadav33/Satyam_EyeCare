
/// <reference types="@react-three/fiber" />
import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Explicitly typing the props to improve component definition
const GlassFrames = ({ color = "#111" }: { color?: string }) => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005;
    }
  });

  return (
    // The triple-slash directive above allows TS to recognize these R3F intrinsic elements
    <group ref={group} scale={1.5} rotation={[0.2, 0, 0]}>
      {/* Left Rim */}
      <mesh position={[-0.8, 0, 0]}>
        <torusGeometry args={[0.5, 0.05, 16, 100]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Right Rim */}
      <mesh position={[0.8, 0, 0]}>
        <torusGeometry args={[0.5, 0.05, 16, 100]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Lenses */}
      <mesh position={[-0.8, 0, -0.02]}>
        <circleGeometry args={[0.48, 32]} />
        <meshPhysicalMaterial 
          transparent 
          opacity={0.3} 
          transmission={0.9} 
          thickness={0.1}
          color="#a5f3fc" 
        />
      </mesh>
      <mesh position={[0.8, 0, -0.02]}>
        <circleGeometry args={[0.48, 32]} />
        <meshPhysicalMaterial 
          transparent 
          opacity={0.3} 
          transmission={0.9} 
          thickness={0.1}
          color="#a5f3fc" 
        />
      </mesh>

      {/* Bridge */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.15, 0.03, 8, 50, Math.PI]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Temples */}
      <mesh position={[-1.3, 0, -0.7]} rotation={[0, -Math.PI / 10, 0]}>
        <boxGeometry args={[0.05, 0.05, 1.5]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[1.3, 0, -0.7]} rotation={[0, Math.PI / 10, 0]}>
        <boxGeometry args={[0.05, 0.05, 1.5]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  );
};

interface ThreeDViewerProps {
  color?: string;
  className?: string;
}

const ThreeDViewer: React.FC<ThreeDViewerProps> = ({ color, className }) => {
  return (
    <div className={className}>
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={[512, 512]} castShadow />
        <Suspense fallback={null}>
          <GlassFrames color={color} />
          <Environment preset="city" />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
        </Suspense>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default ThreeDViewer;
