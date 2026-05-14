import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Globe, Mail, MessageCircle } from 'lucide-react';

const team = [
  {
    name: 'Jean-Paul Dubois',
    role: 'Executive Head Chef',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'With over 20 years in Parisian patisseries, Jean-Paul brings authentic French techniques to every creation.'
  },
  {
    name: 'Amelie Laurent',
    role: 'Master Chocolatier',
    image: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'An artist with cocoa, Amelie crafts our luxurious chocolate desserts and signature truffles.'
  },
  {
    name: 'Marco Rossi',
    role: 'Head Baker',
    image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Specializing in artisan sourdough and rustic breads, Marco ensures every loaf is baked to perfection.'
  }
];

export const Team = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.team-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
      },
      y: 80,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 bg-bakery-beige text-bakery-black">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-bakery-brown mb-4">Meet The Artisans</h2>
          <p className="text-lg font-sans max-w-2xl mx-auto text-bakery-brown/80">
            The passionate minds and skilled hands behind every Lumière creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, idx) => (
            <div key={idx} className="team-card group">
              <div className="relative w-full aspect-[3/4] rounded-t-full overflow-hidden mb-6 bg-bakery-black">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale opacity-80 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bakery-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Social Icons Hover */}
                <div className="absolute bottom-6 left-0 w-full flex justify-center gap-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <a href="#" className="interactive w-10 h-10 rounded-full bg-bakery-gold/90 text-white flex items-center justify-center hover:bg-bakery-cream hover:text-bakery-black transition-colors">
                    <Globe className="w-4 h-4" />
                  </a>
                  <a href="#" className="interactive w-10 h-10 rounded-full bg-bakery-gold/90 text-white flex items-center justify-center hover:bg-bakery-cream hover:text-bakery-black transition-colors delay-75">
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <a href="#" className="interactive w-10 h-10 rounded-full bg-bakery-gold/90 text-white flex items-center justify-center hover:bg-bakery-cream hover:text-bakery-black transition-colors delay-150">
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <div className="text-center px-4">
                <h3 className="text-2xl font-serif text-bakery-brown mb-1">{member.name}</h3>
                <p className="text-sm uppercase tracking-widest text-bakery-gold mb-4 font-medium">{member.role}</p>
                <p className="text-bakery-brown/70 font-sans font-light leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
