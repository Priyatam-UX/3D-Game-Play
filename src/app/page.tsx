'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Preloader from '@/components/Preloader';
import CursorGlow from '@/components/CursorGlow';
import ThemeToggle from '@/components/ThemeToggle';
import { uiStore, Section } from '@/store/uiStore';

import About from '@/components/About';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Portfolio from '@/components/Portfolio';
import Achievements from '@/components/Achievements';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';

// Dynamically import the 3D Interactive World with SSR disabled to prevent Node compile errors and WebGL hydration issues
const InteractiveGameWorld = dynamic(() => import('@/components/InteractiveGameWorld'), { ssr: false });
const MobileControls = dynamic(() => import('@/components/MobileControls'), { ssr: false });

export default function Home() {
  const [appReady, setAppReady] = useState(false);
  const [currentColor, setCurrentColor] = useState('#06b6d4');
  const [activeSection, setActiveSection] = useState<Section>('home');

  useEffect(() => {
    // Sync React state with the global UI store
    const unsubscribe = uiStore.subscribe(setActiveSection);
    return unsubscribe;
  }, []);

  const handlePreloaderComplete = () => {
    setAppReady(true);
  };

  const transitionConfig = { duration: 0.8, ease: [0.22, 1, 0.36, 1] } as const;

  return (
    <main className="main-wrapper" style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}>
      <Preloader onComplete={handlePreloaderComplete} />
      
      {/* 3D Cosmos Game World */}
      <InteractiveGameWorld />

      {/* Ambient cursor glow */}
      <CursorGlow />

      {appReady && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 10 }}>
          {/* Virtual Joystick and Jump Buttons for Mobile */}
          <MobileControls />
          
          {/* Top-left Static Info Overlay (Vinnie Bhanu Style) */}
          <div style={{ 
            position: 'absolute', top: '2rem', left: '2rem', color: '#fff', fontFamily: 'monospace', zIndex: 100,
            opacity: activeSection === 'home' ? 1 : 0,
            transition: 'opacity 0.5s ease',
            pointerEvents: activeSection === 'home' ? 'auto' : 'none'
          }}>
            <h1 className="responsive-title" style={{ color: '#00ff9d', textShadow: '0 0 10px #00ff9d', margin: 0, fontSize: '2.5rem' }}>Hi, I'm Priyatam</h1>
            <p className="responsive-subtitle" style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold', fontSize: '1rem' }}>Priyatam</p>
            <p className="responsive-subtitle" style={{ margin: '0.2rem 0', color: '#ff00ff', fontWeight: 'bold', fontSize: '1rem' }}>Creative Software Engineer</p>
            
            <div className="controls-box" style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(20,20,30,0.8)', border: '1px solid #fff', borderRadius: '8px', display: 'inline-block' }}>
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}><span>🎮</span> CONTROLS</h3>
              <p style={{ margin: '0.2rem 0', fontSize: '0.8rem' }}>WASD - Move</p>
              <p style={{ margin: '0.2rem 0', fontSize: '0.8rem' }}>SPACE - Jump</p>
              <p style={{ margin: '1rem 0 0 0', fontSize: '0.8rem', color: '#ffcc00' }}>Explore the colored zones to view portfolio data!</p>
            </div>
          </div>

          <style>{`
            @media (max-width: 768px) {
              .responsive-title { font-size: 1.5rem !important; }
              .responsive-subtitle { font-size: 0.8rem !important; }
              .controls-box { display: none !important; }
            }
          `}</style>

          {/* HUD Content Overlays (Centered Modal) */}
          <AnimatePresence mode="wait">
            {activeSection !== 'home' && (
              <div key="modal-container" style={{ position: 'fixed', top: '50%', left: '5%', transform: 'translateY(-50%)', zIndex: 50, pointerEvents: 'none' }}>
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  style={{
                    width: '90vw',
                    maxWidth: '450px', // Sleeker, thinner panel
                    height: 'auto',
                    maxHeight: '75vh', // Don't take up the whole screen
                    pointerEvents: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'rgba(10, 10, 20, 0.85)', // Slightly more transparent for a sleek HUD look
                    backdropFilter: 'blur(12px)',
                    borderRadius: '16px', // Slightly rounder for elegance
                    border: `1px solid ${
                      activeSection === 'about' ? '#00ff9d' :
                      activeSection === 'education' ? '#ff00ff' :
                      activeSection === 'experience' ? '#f1c40f' :
                      activeSection === 'portfolio' ? '#8a2be2' :
                      activeSection === 'skills' ? '#06b6d4' :
                      activeSection === 'achievements' ? '#ff0055' :
                      '#ff8c00'
                    }`,
                    boxShadow: `0 0 30px ${
                      activeSection === 'about' ? 'rgba(0,255,157,0.15)' :
                      activeSection === 'education' ? 'rgba(255,0,255,0.15)' :
                      activeSection === 'experience' ? 'rgba(241,196,15,0.15)' :
                      activeSection === 'portfolio' ? 'rgba(138,43,226,0.15)' :
                      activeSection === 'skills' ? 'rgba(6,182,212,0.15)' :
                      activeSection === 'achievements' ? 'rgba(255,0,85,0.15)' :
                      'rgba(255,140,0,0.15)'
                    }`,
                    overflow: 'hidden',
                    padding: '24px'
                  }}
                >
                  {/* Header matching the Torus Title */}
                  <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '15px', flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ 
                      color: 
                        activeSection === 'about' ? '#00ff9d' :
                        activeSection === 'education' ? '#ff00ff' :
                        activeSection === 'experience' ? '#f1c40f' :
                        activeSection === 'portfolio' ? '#8a2be2' :
                        activeSection === 'skills' ? '#06b6d4' :
                        activeSection === 'achievements' ? '#ff0055' :
                        '#ff8c00',
                      margin: 0,
                      fontSize: '1rem',
                      fontFamily: 'monospace',
                      letterSpacing: '1px'
                    }}>
                      {activeSection === 'about' ? 'THE ARCHIVES (ABOUT)' :
                       activeSection === 'education' ? 'THE ACADEMY (EDUCATION)' :
                       activeSection === 'experience' ? 'COMMAND CENTER (EXPERIENCE)' :
                       activeSection === 'portfolio' ? 'THE LAB (PROJECTS)' :
                       activeSection === 'skills' ? 'THE FORGE (SKILLS)' :
                       activeSection === 'achievements' ? 'THE TROPHY ROOM (ACHIEVEMENTS)' :
                       'COMMUNICATIONS (CONTACT)'}
                    </h3>
                    <button 
                      onClick={() => {
                        uiStore.triggerTeleport();
                        uiStore.set('home');
                      }}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#fff',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        padding: '0 5px',
                        pointerEvents: 'auto'
                      }}
                    >
                      ✕
                    </button>
                  </div>

                  {/* Content Wrapper */}
                  <div style={{ flex: 1, position: 'relative', overflowY: 'auto', overflowX: 'hidden', paddingRight: '10px' }}>
                    {/* Custom Scrollbar Styles for the Modal */}
                    <style>{`
                      div::-webkit-scrollbar {
                        width: 4px;
                      }
                      div::-webkit-scrollbar-track {
                        background: rgba(255, 255, 255, 0.05);
                        border-radius: 4px;
                      }
                      div::-webkit-scrollbar-thumb {
                        background: ${
                          activeSection === 'about' ? '#00ff9d' :
                          activeSection === 'education' ? '#ff00ff' :
                          activeSection === 'experience' ? '#f1c40f' :
                          activeSection === 'portfolio' ? '#8a2be2' :
                          activeSection === 'skills' ? '#06b6d4' :
                          activeSection === 'achievements' ? '#ff0055' :
                          '#ff8c00'
                        };
                        border-radius: 4px;
                      }
                    `}</style>
                    {activeSection === 'about' && <About />}
                    {activeSection === 'education' && <Education />}
                    {activeSection === 'experience' && <Experience />}
                    {activeSection === 'portfolio' && <Portfolio />}
                    {activeSection === 'skills' && <Skills />}
                    {activeSection === 'achievements' && <Achievements />}
                    {activeSection === 'contact' && <Contact />}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}
