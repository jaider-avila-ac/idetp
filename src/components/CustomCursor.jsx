import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // la bolita interna sigue casi al instante, el anillo llega con un poco de retraso
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 45 });
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 45 });
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 26 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 26 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);
    const handleOver = (e) => {
      setHovering(!!e.target.closest('a, button, [role="button"]'));
    };

    window.addEventListener('mousemove', handleMove);
    document.documentElement.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mouseover', handleOver);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s' }}>
      {/* anillo con retraso */}
      <motion.div
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 border-colegio-yellow"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: hovering ? 1.6 : 1 }}
        transition={{ scale: { duration: 0.2 } }}
      />
      {/* bolita central */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-colegio-green"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </div>
  );
}
