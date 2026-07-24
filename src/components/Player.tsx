'use client';

import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CapsuleCollider, RigidBody, RapierRigidBody, useRapier } from '@react-three/rapier';
import * as THREE from 'three';
import { mobileInputs } from '@/store/mobileInputs';
import { uiStore } from '@/store/uiStore';

const SPEED = 7;
const JUMP_FORCE = 8;

// Floating animated hands for the robot
function RobotHand({ side, velocityRef }: { side: 'left' | 'right', velocityRef: React.MutableRefObject<THREE.Vector3> }) {
  const handRef = useRef<THREE.Mesh>(null);
  const sign = side === 'left' ? -1 : 1;
  // Track smoothed speed to prevent snapping animations
  const smoothedSpeed = useRef(0);

  useFrame((state) => {
    if (!handRef.current) return;
    const actualSpeed = Math.sqrt(velocityRef.current.x ** 2 + velocityRef.current.z ** 2);
    // Smooth the speed transition
    smoothedSpeed.current = THREE.MathUtils.lerp(smoothedSpeed.current, actualSpeed > 0.1 ? 1 : 0, 0.05);

    const time = state.clock.getElapsedTime();
    
    // Idle Animation (graceful float)
    const idleZ = Math.sin(time * 2 + (side === 'left' ? 0 : Math.PI)) * 0.1;
    const idleY = Math.sin(time * 1.5) * 0.1 - 0.2;

    // Run Animation (swinging arms)
    const runZ = Math.sin(time * 10) * 0.5 * sign;
    const runY = Math.cos(time * 10) * 0.2 - 0.2;

    // Blend between Idle and Run smoothly based on speed!
    handRef.current.position.z = idleZ * (1 - smoothedSpeed.current) + runZ * smoothedSpeed.current;
    handRef.current.position.y = idleY * (1 - smoothedSpeed.current) + runY * smoothedSpeed.current;
  });

  return (
    <mesh ref={handRef} position={[0.45 * sign, -0.2, 0]} castShadow>
      <capsuleGeometry args={[0.08, 0.3, 16, 16]} />
      <meshStandardMaterial color="#dcdde1" metalness={0.9} roughness={0.1} />
    </mesh>
  );
}

// The sleek, floating Cyber Ninja character
function AnimatedRobot({ velocityRef }: { velocityRef: React.MutableRefObject<THREE.Vector3> }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Track smoothed speed to prevent snapping animations
  const smoothedSpeed = useRef(0);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    const actualSpeed = Math.sqrt(velocityRef.current.x ** 2 + velocityRef.current.z ** 2);
    // Smooth the speed transition so animations blend perfectly
    smoothedSpeed.current = THREE.MathUtils.lerp(smoothedSpeed.current, actualSpeed > 0.1 ? 1 : 0, 0.05);
    
    const time = state.clock.getElapsedTime();
    
    // Smooth procedural bobbing (interpolate amplitudes, not the raw position, to prevent jitter!)
    const idleBob = Math.sin(time * 3) * 0.1;
    const runBob = Math.sin(time * 15) * 0.2;
    groupRef.current.position.y = idleBob * (1 - smoothedSpeed.current) + runBob * smoothedSpeed.current - 0.5;
    
    // Smooth lean forward when running (Pitch) and tilt when strafing (Roll)
    const targetPitch = smoothedSpeed.current * 0.2;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetPitch, 0.1);

    // Rotate character to face movement direction (Yaw)
    if (actualSpeed > 0.1) {
      const angle = Math.atan2(velocityRef.current.x, velocityRef.current.z);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, angle, 0.15);
      
      // Add banking/tilt when turning
      const targetRoll = -Math.sin(angle - state.camera.rotation.y) * 0.2;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRoll, 0.1);
    } else {
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Sleek metallic torso (Capsule) */}
      <mesh position={[0, 0, 0]} castShadow>
        <capsuleGeometry args={[0.3, 0.8, 16, 32]} />
        <meshStandardMaterial color="#dcdde1" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Head */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#2f3640" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Glowing Cyber Visor (Eyes) */}
      <mesh position={[0, 0.75, 0.2]}>
        <capsuleGeometry args={[0.08, 0.25, 16, 16]} />
        <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={2} />
      </mesh>
      
      {/* Energy Core in chest */}
      <mesh position={[0, 0.1, 0.28]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={1.5} />
      </mesh>
      
      {/* Floating Shoulders */}
      <mesh position={[0.45, 0.3, 0]} castShadow>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#2f3640" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-0.45, 0.3, 0]} castShadow>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#2f3640" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Floating hands that subtly animate */}
      <RobotHand side="left" velocityRef={velocityRef} />
      <RobotHand side="right" velocityRef={velocityRef} />
      
      {/* Glowing Aura Ring below the character */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.6, 0.8, 32]} />
        <meshBasicMaterial color="#00ff9d" transparent opacity={0.5} />
      </mesh>
      
      {/* Dynamic Ground Illumination */}
      <pointLight position={[0, -0.2, 0]} color="#00ff9d" intensity={2.5} distance={5} decay={2} castShadow />
    </group>
  );
}

export default function Player() {
  const bodyRef = useRef<RapierRigidBody>(null);
  const { camera } = useThree();
  const { rapier, world } = useRapier();
  const velocityRef = useRef(new THREE.Vector3());
  
  // Track keys
  const [keys, setKeys] = useState({ forward: false, backward: false, left: false, right: false, jump: false, sprint: false });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyW' || e.code === 'ArrowUp') setKeys((k) => ({ ...k, forward: true }));
      if (e.code === 'KeyS' || e.code === 'ArrowDown') setKeys((k) => ({ ...k, backward: true }));
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') setKeys((k) => ({ ...k, left: true }));
      if (e.code === 'KeyD' || e.code === 'ArrowRight') setKeys((k) => ({ ...k, right: true }));
      if (e.code === 'Space') setKeys((k) => ({ ...k, jump: true }));
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') setKeys((k) => ({ ...k, sprint: true }));
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'KeyW' || e.code === 'ArrowUp') setKeys((k) => ({ ...k, forward: false }));
      if (e.code === 'KeyS' || e.code === 'ArrowDown') setKeys((k) => ({ ...k, backward: false }));
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') setKeys((k) => ({ ...k, left: false }));
      if (e.code === 'KeyD' || e.code === 'ArrowRight') setKeys((k) => ({ ...k, right: false }));
      if (e.code === 'Space') setKeys((k) => ({ ...k, jump: false }));
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') setKeys((k) => ({ ...k, sprint: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((state) => {
    if (!bodyRef.current) return;

    if (uiStore.getTeleportFlag()) {
      bodyRef.current.setTranslation({ x: 0, y: 5, z: 0 }, true);
      bodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
      uiStore.clearTeleport();
      return; // Skip the rest of the frame so we don't instantly move back
    }

    const forward = keys.forward || mobileInputs.forward;
    const backward = keys.backward || mobileInputs.backward;
    const left = keys.left || mobileInputs.left;
    const right = keys.right || mobileInputs.right;
    const jump = keys.jump || mobileInputs.jump;
    const isSprinting = keys.sprint;

    const currentSpeed = isSprinting ? SPEED * 1.8 : SPEED;
    const velocity = bodyRef.current.linvel();
    const translation = bodyRef.current.translation();
    
    // Save current velocity for the animation component
    velocityRef.current.set(velocity.x, velocity.y, velocity.z);

    // Dynamic FOV for Speed Warp effect
    const targetFov = isSprinting ? 90 : 75;
    const perspectiveCamera = camera as THREE.PerspectiveCamera;
    perspectiveCamera.fov = THREE.MathUtils.lerp(perspectiveCamera.fov, targetFov, 0.05);
    perspectiveCamera.updateProjectionMatrix();

    // Buttery smooth camera follow using Lerp
    const targetCameraPos = new THREE.Vector3(translation.x, translation.y + 2.5, translation.z + 8);
    camera.position.lerp(targetCameraPos, 0.08); // 0.08 provides very smooth, cinematic trailing
    camera.lookAt(translation.x, translation.y, translation.z);

    // Calculate movement vector
    const direction = new THREE.Vector3();
    const frontVector = new THREE.Vector3(0, 0, (backward ? 1 : 0) - (forward ? 1 : 0));
    const sideVector = new THREE.Vector3((left ? 1 : 0) - (right ? 1 : 0), 0, 0);
    
    direction.subVectors(frontVector, sideVector).normalize().multiplyScalar(currentSpeed);

    // Apply movement
    bodyRef.current.setLinvel({ x: direction.x, y: velocity.y, z: direction.z }, true);

    // Jump logic
    if (jump) {
      const ray = new rapier.Ray(translation, { x: 0, y: -1, z: 0 });
      const hit = world.castRay(ray, 1.5, true);
      if (hit && (hit as any).toi < 1.2 && Math.abs(velocity.y) < 0.1) {
        bodyRef.current.setLinvel({ x: velocity.x, y: JUMP_FORCE, z: velocity.z }, true);
      }
    }

    // Check collision with zones (Using curved layout coordinates)
    const playerPos = new THREE.Vector3(translation.x, 0, translation.z);
    
    const monoliths = [
      { id: 'contact', pos: new THREE.Vector3(-38, 0, -28) },
      { id: 'skills', pos: new THREE.Vector3(-18, 0, -45) },
      { id: 'education', pos: new THREE.Vector3(12, 0, -25) },
      { id: 'about', pos: new THREE.Vector3(0, 0, -15) },
      { id: 'experience', pos: new THREE.Vector3(35, 0, -42) },
      { id: 'portfolio', pos: new THREE.Vector3(-8, 0, -32) },
      { id: 'achievements', pos: new THREE.Vector3(22, 0, -50) },
    ] as const;

    let nearestSection: 'home' | 'about' | 'education' | 'experience' | 'portfolio' | 'skills' | 'achievements' | 'contact' = 'home';
    const ACTIVATION_DISTANCE = 5.5;

    for (const m of monoliths) {
      if (playerPos.distanceTo(m.pos) < ACTIVATION_DISTANCE) {
        nearestSection = m.id;
        break;
      }
    }

    uiStore.set(nearestSection);
  });

  return (
    <RigidBody ref={bodyRef} colliders={false} mass={1} type="dynamic" position={[0, 5, 0]} enabledRotations={[false, false, false]}>
      <CapsuleCollider args={[0.5, 0.4]} />
      <AnimatedRobot velocityRef={velocityRef} />
    </RigidBody>
  );
}
