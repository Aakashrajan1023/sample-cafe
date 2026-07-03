import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from '@react-three/drei';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { MoveRight } from 'lucide-react';

const FloatingDonut = ({ position, color, scale, speed }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.2;
    meshRef.current.rotation.y += 0.01 * speed;
  });

  return (
    <Float speed={2 * speed} rotationIntensity={1} floatIntensity={2} position={position}>
      <mesh ref={meshRef} scale={scale}>
        <torusGeometry args={[1, 0.4, 32, 64]} />
        <meshPhysicalMaterial 
          color={color}
          transmission={0.9}
          opacity={1}
          metalness={0.1}
          roughness={0.1}
          ior={1.5}
          thickness={0.5}
        />
      </mesh>
    </Float>
  );
};

const FloatingCake = ({ position, color, scale, speed }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.x += 0.01 * speed;
    meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * speed) * 0.2;
  });

  return (
    <Float speed={1.5 * speed} rotationIntensity={2} floatIntensity={1.5} position={position}>
      <mesh ref={meshRef} scale={scale}>
        <cylinderGeometry args={[1, 1, 0.8, 32]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.1} />
      </mesh>
    </Float>
  );
};

export const Hero = () => {
  const containerRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.hero-title-word', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: 'power4.out',
      delay: 0.2
    })
    .from('.hero-subtitle', {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.8')
    .from('.hero-cta', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out'
    }, '-=0.6');

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-bakery-cream">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FFF5E1" />
          <directionalLight position={[-10, -10, -5]} intensity={1} color="#D4AF37" />
          
          {/* Abstract Pastry Shapes */}
          <FloatingDonut position={[-5, 2, -2]} color="#EEDCC6" scale={1.2} speed={0.8} />
          <FloatingCake position={[6, 1, -4]} color="#3B2314" scale={0.9} speed={1.2} />
          <FloatingDonut position={[4, -3, 0]} color="#D4AF37" scale={0.8} speed={0.9} />
          <FloatingCake position={[-6, -3, -3]} color="#FFFFFF" scale={1.1} speed={1.5} />
          
          <Environment preset="city" />
          <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={20} blur={2} far={4} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
        <div className="overflow-hidden mb-6 pt-20">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-bakery-black leading-tight tracking-tight">
            <span className="hero-title-word inline-block mr-4 md:mr-6">Freshly</span>
            <span className="hero-title-word inline-block mr-4 md:mr-6">Baked</span>
            <span className="hero-title-word inline-block mr-4 md:mr-6 text-bakery-gold italic">Happiness</span>
            <br />
            <span className="hero-title-word inline-block">Every</span>
            <span className="hero-title-word inline-block ml-4 md:ml-6">Day</span>
          </h1>
        </div>
        
        <p className="hero-subtitle text-lg md:text-xl text-bakery-black/70 max-w-2xl mx-auto mb-12 font-sans font-light">
          Experience the pinnacle of artisan baking. Handcrafted pastries, artisanal breads, and luxurious desserts made with passion.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <a href="#menu" className="hero-cta interactive cursor-pointer group flex items-center gap-3 bg-bakery-black text-white px-8 py-4 rounded-full font-medium uppercase tracking-wider hover:bg-bakery-gold transition-colors duration-300">
            View Menu
            <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a href="#branches" className="hero-cta interactive cursor-pointer flex items-center gap-2 text-bakery-black font-medium uppercase tracking-wider border-b border-bakery-black pb-1 hover:text-bakery-gold hover:border-bakery-gold transition-colors duration-300">
            Explore Branches
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="d-none md:absolute bottom-1 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs uppercase tracking-widest text-bakery-black font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-bakery-black/20 overflow-hidden">
          <div className="w-full h-full bg-bakery-black origin-top animate-scrolldown" />
        </div>
      </div>
    </section>
  );
};
