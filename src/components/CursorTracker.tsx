import React, { useEffect, useState, useRef } from 'react';

interface CursorTrackerProps {
  isActive: boolean;
}

const CursorTracker: React.FC<CursorTrackerProps> = ({ isActive }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setIsVisible(false);
      document.body.style.cursor = 'auto';
      return;
    }

    document.body.style.cursor = 'none';
    setIsVisible(true);
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', updatePosition);

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .interactive');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      document.body.style.cursor = 'auto';
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [isActive]);

  if (!isVisible) return null;
  return (
    <>
      <div
        className="fixed top-0 left-0 w-4 h-4 bg-blue-500 rounded-full pointer-events-none z-50 mix-blend-difference transition-opacity duration-300"
        style={{
          transform: `translate(${position.x - 8}px, ${position.y - 8}px)`,
          opacity: isVisible ? 1 : 0,
        }}
      />
      <div
        className={`fixed top-0 left-0 w-8 h-8 border-2 border-blue-500 rounded-full pointer-events-none z-40 transition-all duration-300 ${
          isHovering ? 'scale-150 border-white' : 'scale-100'
        }`}
        style={{
          transform: `translate(${position.x - 16}px, ${position.y - 16}px)`,
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  );
};

export default CursorTracker;