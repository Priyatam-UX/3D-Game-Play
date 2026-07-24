'use client';

import React, { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import Player from './Player';
import WorldEnvironment from './WorldEnvironment';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#050510' }}>
          <h2>WebGL crashed. Please refresh the page.</h2>
        </div>
      );
    }
    return this.props.children;
  }
}

// A dynamic, animated 3D starfield that moves towards the player and rotates
function MovingStardust() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 5000;
  
  const [positions, speeds, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount);
    const col = new Float32Array(particleCount * 3);
    
    const color1 = new THREE.Color("#00ff9d");
    const color2 = new THREE.Color("#8a2be2");
    const color3 = new THREE.Color("#06b6d4");
    const colorChoices = [color1, color2, color3];

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 600; // x spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * 600; // y spread
      pos[i * 3 + 2] = (Math.random() - 0.5) * 600 - 100; // z spread
      spd[i] = Math.random() * 0.8 + 0.2; // random speeds
      
      const c = colorChoices[Math.floor(Math.random() * colorChoices.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, spd, col];
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    
    for (let i = 0; i < particleCount; i++) {
      let z = positionsAttr.getZ(i);
      z += speeds[i]; // Move towards camera
      if (z > 100) z = -500; // Loop back into deep space
      positionsAttr.setZ(i, z);
    }
    positionsAttr.needsUpdate = true;
    
    // Slow cinematic rotation of the entire starfield
    pointsRef.current.rotation.z += delta * 0.015;
    pointsRef.current.rotation.y += delta * 0.005;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={1.2} vertexColors transparent opacity={0.8} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function InteractiveGameWorld() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 0, backgroundColor: '#020205' }}>
      <ErrorBoundary>
        <Canvas shadows camera={{ position: [0, 5, 10], fov: 60 }} dpr={[1, 2]}>
          <color attach="background" args={['#020205']} />
          {/* Deep atmospheric fog to blend the horizon */}
          <fog attach="fog" args={['#020205', 50, 400]} />
          
          <ambientLight intensity={0.5} />
          <directionalLight castShadow position={[10, 20, 10]} intensity={2} shadow-mapSize={[1024, 1024]} />
          
          <Suspense fallback={null}>
            <Physics gravity={[0, -20, 0]}>
              <Player />
              <WorldEnvironment />
            </Physics>
          </Suspense>
          
          <Suspense fallback={null}>
            <Environment preset="city" />
            {/* The new animated 3D background replacing Sky and Stars */}
            <MovingStardust />
          </Suspense>
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
