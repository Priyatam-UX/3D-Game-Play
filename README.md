# 3D Interactive Portfolio (Next-Gen)

**Live Demo:** [https://priyatam-ux.vercel.app/](https://priyatam-ux.vercel.app/)

Welcome to my next-generation 3D interactive developer portfolio! This project breaks away from traditional static scrolling websites and instead drops the user into an immersive, gamified 3D environment. Users can control a sleek cyber-ninja character, explore a vast cinematic space, and physically walk into glowing monolithic zones to discover my background, skills, and projects.

## 🏗️ System Architecture & Tech Stack

This project is built on the cutting edge of web-based 3D graphics and modern React architecture.

### Core Technologies
- **Next.js (App Router):** The foundation of the web app, providing server-side structure and optimized routing. 
- **React 18:** Managing the complex UI state and component lifecycle.
- **TypeScript:** Ensuring robust, strictly-typed code across both standard UI components and 3D mathematics.

### 3D Engine & Graphics
- **Three.js:** The core WebGL library powering the 3D rendering.
- **@react-three/fiber (R3F):** A React renderer for Three.js, allowing us to build the 3D scene using declarative React components.
- **@react-three/drei:** A massive ecosystem of helper utilities for R3F, used for environment mapping, camera controls, and pre-built shaders.

### Physics Engine
- **@react-three/rapier:** A highly performant, WebAssembly-based physics engine.
  - Used for character collision detection (preventing the player from falling through the floor).
  - Handles the scattered geometric physics objects (Icosahedrons) that the player can interact with and kick around.
  - Calculates the raycasting logic that powers the jump mechanic.

### State Management & UI Layer
- **Zustand (`uiStore.ts`):** An ultra-lightweight global state manager. It bridges the gap between the 3D WebGL Canvas and the standard 2D HTML/CSS DOM. When the 3D player intersects with a specific coordinate zone, it fires a state update to Zustand, which instantly tells React to trigger Framer Motion UI overlays.
- **Framer Motion:** Powers the sleek, buttery-smooth animations of the glassmorphic HUD panels when they pop onto the screen.

## 🚀 Key Features

- **Cinematic Third-Person Controller:** Custom-built character controller utilizing `MathUtils.lerp` for incredibly smooth, cinematic camera trailing and dynamic Field of View (FOV) adjustments when sprinting.
- **Procedural Animations:** The robot character uses sine-wave mathematics inside `useFrame` loops to calculate procedural bobbing, leaning, and tilting based on movement velocity.
- **Interactive Physics:** Glowing geometry scattered throughout the map are rigid bodies that react to the player's collision force.
- **Responsive Mobile HUD:** Full mobile support via a virtual D-pad joystick overlay, and highly responsive glassmorphic HUDs with escape-hatch teleportation mechanics.

## 🛠️ Local Development

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the 3D world!
