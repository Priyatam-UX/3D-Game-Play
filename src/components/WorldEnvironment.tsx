'use client';

import { RigidBody } from '@react-three/rapier';
import { Text, MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

// A massive, elegant Holographic Globe to replace the tube
function HolographicGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.1;
      globeRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05;
    }
  });

  return (
    <group ref={globeRef} position={[0, 60, -180]}>
      {/* Inner dark core to block lines behind it */}
      <mesh>
        <sphereGeometry args={[49.5, 32, 32]} />
        <meshBasicMaterial color="#020205" />
      </mesh>
      
      {/* Outer Wireframe Globe */}
      <mesh>
        <sphereGeometry args={[50, 24, 24]} />
        <meshBasicMaterial color="#00ff9d" wireframe transparent opacity={0.3} />
      </mesh>
      
      {/* Data points representing global connections */}
      <points>
        <sphereGeometry args={[50.2, 48, 48]} />
        <pointsMaterial color="#06b6d4" size={0.6} transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </points>

      {/* Orbital Energy Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[70, 0.1, 16, 100]} />
        <meshBasicMaterial color="#8a2be2" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, Math.PI / 8, 0]}>
        <torusGeometry args={[90, 0.05, 16, 100]} />
        <meshBasicMaterial color="#00ff9d" transparent opacity={0.3} />
      </mesh>
      
      <pointLight color="#00ff9d" intensity={20} distance={300} decay={2} />
    </group>
  );
}

function PortalZone({ position, color, title }: { position: [number, number, number], color: string, title: string }) {
  const hoopRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (hoopRef.current) {
      hoopRef.current.rotation.z += delta * 0.5;
    }
  });

  return (
    <group position={position}>
      {/* Animated Glowing Torus Hoop */}
      <mesh ref={hoopRef} position={[0, 0, 0]}>
        <torusGeometry args={[3, 0.15, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.8} />
      </mesh>
      
      {/* Inner energy ring */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 2.7, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Soaring Pillar of Light (Beacon) */}
      <mesh position={[0, 20, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 40, 32, 1, true]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      
      <pointLight position={[0, 3, 0]} color={color} intensity={3} distance={15} />
      
      <Text
        position={[0, 3.5, 0]}
        fontSize={0.6}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {title}
      </Text>
    </group>
  );
}

// Scattered Interactive Physics Objects
function PhysicsObjects() {
  const objects = [];
  // Generate random positions around the spawn and portal areas
  for (let i = 0; i < 30; i++) {
    const x = (Math.random() - 0.5) * 80;
    const z = (Math.random() - 0.5) * 80;
    // Don't spawn exactly where the player starts
    if (Math.abs(x) < 5 && Math.abs(z) < 5) continue;
    
    const isIcosahedron = Math.random() > 0.5;
    const size = Math.random() * 0.5 + 0.3;
    const color = Math.random() > 0.5 ? '#00ff9d' : '#8a2be2';
    
    objects.push(
      <RigidBody key={i} colliders="hull" position={[x, size + 5, z]} restitution={0.8} friction={0.2} mass={0.5}>
        <mesh castShadow receiveShadow>
          {isIcosahedron ? <icosahedronGeometry args={[size, 0]} /> : <octahedronGeometry args={[size, 0]} />}
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} emissive={color} emissiveIntensity={0.5} />
        </mesh>
      </RigidBody>
    );
  }
  return <>{objects}</>;
}

// High-Tech Landing/Spawn Pad
function SpawnPad() {
  const padRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (padRef.current) {
      padRef.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <group position={[0, 0.05, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.8, 5, 64]} />
        <meshBasicMaterial color="#00ff9d" transparent opacity={0.5} />
      </mesh>
      
      <mesh ref={padRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.5, 4.5, 32, 1, 0, Math.PI * 1.5]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.4, 32]} />
        <meshBasicMaterial color="#111122" transparent opacity={0.6} />
      </mesh>
      
      <pointLight position={[0, 1, 0]} color="#06b6d4" intensity={2} distance={10} />
    </group>
  );
}

export default function WorldEnvironment() {
  return (
    <>
      <HolographicGlobe />
      <PhysicsObjects />
      <SpawnPad />
      
      {/* Magical Floating Dust */}
      <Sparkles count={1500} scale={200} size={4} speed={0.4} opacity={0.2} color="#00ff9d" />
      <Sparkles count={1000} scale={200} size={3} speed={0.2} opacity={0.1} color="#8a2be2" />

      {/* Massive Mirror Floor (Premium AAA aesthetic) */}
      <RigidBody type="fixed" position={[0, -0.5, 0]}>
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.5, 0]}>
          <planeGeometry args={[300, 300]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={1024}
            mixBlur={1}
            mixStrength={40}
            roughness={1}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#050505"
            metalness={0.5}
            mirror={0.8}
          />
        </mesh>
        {/* Collider box underneath the plane */}
        <mesh position={[0, -0.5, 0]}>
          <boxGeometry args={[300, 1, 300]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </RigidBody>

      {/* Subtle perspective grid overlaying the mirror */}
      <gridHelper args={[300, 300, '#06b6d4', '#111122']} position={[0, 0.01, 0]} />

      {/* Foreground: About Portal */}
      <PortalZone position={[0, 0, -15]} color="#00ff9d" title="THE ARCHIVES (ABOUT)" />

      {/* Background: Jumbled scattered placement */}
      <PortalZone position={[-38, 0, -28]} color="#ff8c00" title="COMMUNICATIONS (CONTACT)" />
      <PortalZone position={[-18, 0, -45]} color="#06b6d4" title="THE FORGE (SKILLS)" />
      <PortalZone position={[12, 0, -25]} color="#ff00ff" title="THE ACADEMY (EDUCATION)" />
      <PortalZone position={[35, 0, -42]} color="#f1c40f" title="COMMAND CENTER (EXPERIENCE)" />
      <PortalZone position={[-8, 0, -32]} color="#8a2be2" title="THE LAB (PROJECTS)" />
      <PortalZone position={[22, 0, -50]} color="#ff0055" title="TROPHY ROOM (ACHIEVEMENTS)" />
    </>
  );
}
