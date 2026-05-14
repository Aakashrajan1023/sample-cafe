import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    // Check if touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      if (cursor) cursor.style.display = 'none';
      if (follower) follower.style.display = 'none';
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: 'power2.out'
      });
      
      gsap.to(follower, {
        x: mouseX,
        y: mouseY,
        duration: 0.5,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    // Add hover effect for interactive elements
    const setupInteractiveElements = () => {
      const interactiveElements = document.querySelectorAll('a, button, input, textarea, .interactive');
      
      const onMouseEnter = () => {
        gsap.to(follower, {
          scale: 1.5,
          backgroundColor: 'rgba(212, 175, 55, 0.2)', // gold transparent
          borderColor: 'rgba(212, 175, 55, 0)',
          duration: 0.3
        });
        gsap.to(cursor, {
          scale: 0.5,
          duration: 0.3
        });
      };

      const onMouseLeave = () => {
        gsap.to(follower, {
          scale: 1,
          backgroundColor: 'transparent',
          borderColor: '#D4AF37', // gold
          duration: 0.3
        });
        gsap.to(cursor, {
          scale: 1,
          duration: 0.3
        });
      };

      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });

      return { interactiveElements, onMouseEnter, onMouseLeave };
    };

    // Delay setup slightly to allow DOM to render
    const timeoutId = setTimeout(setupInteractiveElements, 1000);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-bakery-gold rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:block"
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-bakery-gold rounded-full pointer-events-none z-[99] mix-blend-difference hidden md:block"
      />
    </>
  );
};
