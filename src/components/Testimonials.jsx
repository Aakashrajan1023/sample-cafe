import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Eleanor Vance',
    role: 'Food Critic',
    text: 'The most authentic Parisian croissants I have had outside of France. The layers are perfectly flaky, and the butter flavor is sublime.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Marcus Chen',
    role: 'Local Guide',
    text: 'Lumière Bakery is not just a bakery; it is an experience. The ambiance, the aroma, and their signature chocolate eclair make every visit special.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Sarah Jenkins',
    role: 'Regular Customer',
    text: 'Their sourdough loaf has ruined all other bread for me. It is absolutely perfect. The crust is crispy and the inside is wonderfully airy.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  }
];

export const Testimonials = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.testimonial-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power2.out'
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 bg-bakery-cream relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bakery-beige rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-bakery-black mb-4">Words of Delight</h2>
          <p className="text-lg font-sans max-w-2xl mx-auto text-bakery-black/70">
            What our beloved patrons say about our creations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div 
              key={idx}
              className="testimonial-card glass-dark !bg-bakery-black rounded-3xl p-8 relative interactive transform hover:-translate-y-2 transition-transform duration-500"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-bakery-gold opacity-20" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-bakery-gold fill-bakery-gold" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-white/90 font-sans font-light leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-bakery-gold"
                />
                <div>
                  <h4 className="text-white font-serif text-lg">{testimonial.name}</h4>
                  <p className="text-bakery-gold text-sm font-sans">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
