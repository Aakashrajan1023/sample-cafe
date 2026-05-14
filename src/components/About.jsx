import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const containerRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
        end: 'bottom 80%',
        scrub: 1,
      }
    });

    tl.from('.about-text-line', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    })
    .from('.about-image', {
      scale: 0.8,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=1');

    // Flour particles animation
    gsap.utils.toArray('.particle').forEach(particle => {
      gsap.to(particle, {
        y: 'random(-100, 100)',
        x: 'random(-100, 100)',
        rotation: 'random(-180, 180)',
        opacity: 'random(0.1, 0.5)',
        duration: 'random(3, 8)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

  }, { scope: containerRef });

  return (
    <section id="about" ref={containerRef} className="relative w-full py-32 bg-bakery-black text-bakery-cream overflow-hidden">
      {/* Flour Particles Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="particle absolute w-2 h-2 rounded-full bg-white/40 blur-[1px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 space-y-8">
            <div className="overflow-hidden">
              <h2 className="about-text-line text-4xl md:text-5xl lg:text-6xl font-serif text-bakery-gold mb-4">
                The Art of <br/> French Baking
              </h2>
            </div>
            
            <div className="overflow-hidden">
              <p className="about-text-line text-lg text-white/80 font-sans font-light leading-relaxed">
                Founded in the heart of Paris and brought to the world, Lumière Bakery is a celebration of traditional artisan techniques and modern culinary innovation. We believe that every pastry tells a story of passion, precision, and the finest ingredients.
              </p>
            </div>
            
            <div className="overflow-hidden">
              <p className="about-text-line text-lg text-white/80 font-sans font-light leading-relaxed">
                Our master chefs wake up before dawn, working with premium European butter, organic stone-ground flour, and pure Madagascar vanilla to craft the perfect golden, flaky crusts and delicate crumbs that define our signature offerings.
              </p>
            </div>

            <div className="overflow-hidden pt-4">
              <button className="about-text-line interactive uppercase tracking-widest text-sm font-medium border-b border-bakery-gold pb-1 hover:text-bakery-gold transition-colors duration-300">
                Discover Our Story
              </button>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative h-[500px] w-full rounded-tr-full rounded-tl-full overflow-hidden about-image">
            <div className="absolute inset-0 bg-black/20 z-10 mix-blend-overlay"></div>
            <img 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Artisan baker kneading dough" 
              className="w-full h-full object-cover"
            />
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 border border-bakery-gold/30 rounded-tr-full rounded-tl-full z-20 pointer-events-none"></div>
          </div>

        </div>
      </div>
    </section>
  );
};
