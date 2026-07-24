'use client';

import { useEffect, useState } from 'react';
import { mobileInputs } from '@/store/mobileInputs';

export default function MobileControls() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isMobile) return null;

  return (
    <div className="mobile-controls-container">
      <div className="d-pad">
        <button
          className="d-pad-btn up"
          onTouchStart={() => { mobileInputs.forward = true; }}
          onTouchEnd={() => { mobileInputs.forward = false; }}
        >
          ▲
        </button>
        <div className="d-pad-middle">
          <button
            className="d-pad-btn left"
            onTouchStart={() => { mobileInputs.left = true; }}
            onTouchEnd={() => { mobileInputs.left = false; }}
          >
            ◀
          </button>
          <button
            className="d-pad-btn right"
            onTouchStart={() => { mobileInputs.right = true; }}
            onTouchEnd={() => { mobileInputs.right = false; }}
          >
            ▶
          </button>
        </div>
        <button
          className="d-pad-btn down"
          onTouchStart={() => { mobileInputs.backward = true; }}
          onTouchEnd={() => { mobileInputs.backward = false; }}
        >
          ▼
        </button>
      </div>

      <div className="action-buttons">
        <button
          className="jump-btn"
          onTouchStart={() => { mobileInputs.jump = true; }}
          onTouchEnd={() => { mobileInputs.jump = false; }}
        >
          JUMP
        </button>
      </div>
    </div>
  );
}
