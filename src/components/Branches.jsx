import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const branches = [
  {
    city: 'Chennai',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    address: '123 Bakery Street, Nungambakkam',
    hours: '7:00 AM - 11:00 PM',
    phone: '+91 98765 43210'
  },
  {
    city: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    address: '45 Pastry Lane, Indiranagar',
    hours: '8:00 AM - 10:00 PM',
    phone: '+91 98765 43211'
  },
  {
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    address: 'Marina Walk, Dubai Marina',
    hours: '8:00 AM - 12:00 AM',
    phone: '+971 50 123 4567'
  },
  {
    city: 'Singapore',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    address: 'Orchard Road, ION Orchard',
    hours: '9:00 AM - 10:00 PM',
    phone: '+65 6789 0123'
  }
];

export const Branches = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.branch-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      },
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.7)'
    });
  }, { scope: containerRef });

  const handleMouseMove = (e, card) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000
    });
  };

  const handleMouseLeave = (card) => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  return (
    <section id="branches" ref={containerRef} className="py-32 bg-bakery-beige text-bakery-black overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-bakery-brown mb-4">Our Locations</h2>
          <p className="text-lg font-sans max-w-2xl mx-auto text-bakery-brown/80">
            Find your nearest Lumière Bakery and experience our daily fresh bakes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-[2000px]">
          {branches.map((branch, idx) => (
            <div 
              key={idx}
              className="branch-card interactive group relative bg-white rounded-2xl overflow-hidden shadow-2xl shadow-bakery-brown/10 border border-transparent hover:border-bakery-gold/50 transition-colors duration-500 will-change-transform"
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="h-48 w-full overflow-hidden relative" style={{ transform: 'translateZ(30px)' }}>
                <img 
                  src={branch.image} 
                  alt={branch.city} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h3 className="absolute bottom-4 left-6 text-2xl font-serif text-white tracking-wider">
                  {branch.city}
                </h3>
              </div>
              
              <div className="p-6 space-y-4 relative bg-white z-10" style={{ transform: 'translateZ(40px)' }}>
                <div className="flex items-start gap-3 text-sm text-bakery-black/80 font-sans">
                  <MapPin className="w-5 h-5 text-bakery-gold shrink-0 mt-0.5" />
                  <p>{branch.address}</p>
                </div>
                
                <div className="flex items-center gap-3 text-sm text-bakery-black/80 font-sans">
                  <Clock className="w-5 h-5 text-bakery-gold shrink-0" />
                  <p>{branch.hours}</p>
                </div>

                <div className="flex items-center gap-3 text-sm text-bakery-black/80 font-sans">
                  <Phone className="w-5 h-5 text-bakery-gold shrink-0" />
                  <p>{branch.phone}</p>
                </div>

                <button className="w-full mt-4 py-2 border border-bakery-black text-bakery-black uppercase tracking-wider text-xs font-medium group-hover:bg-bakery-black group-hover:text-white transition-colors duration-300">
                  View Map
                </button>
              </div>
              
              {/* Glowing animated border effect on hover */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none border border-bakery-gold opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
