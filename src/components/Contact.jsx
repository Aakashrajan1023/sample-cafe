import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export const Contact = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.contact-form-el', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }, { scope: containerRef });

  return (
    <section id="contact" ref={containerRef} className="py-32 bg-bakery-black text-bakery-cream relative overflow-hidden">
      
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-bakery-gold/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-bakery-brown/20 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-10">
            <div>
              <h2 className="contact-form-el text-4xl md:text-5xl md:text-6xl font-serif text-bakery-gold mb-6">
                Let's Bake <br/> Memories
              </h2>
              <p className="contact-form-el text-lg text-white/70 font-sans max-w-md font-light leading-relaxed">
                Whether you want to place a custom cake order, inquire about catering, or simply say hello, we would love to hear from you.
              </p>
            </div>

            <div className="space-y-6">
              <div className="contact-form-el flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass border border-bakery-gold/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-bakery-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-white mb-1">Visit Us</h4>
                  <p className="text-white/60 font-sans text-sm">123 Bakery Street, Nungambakkam<br/>Chennai, TN 600034</p>
                </div>
              </div>
              
              <div className="contact-form-el flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass border border-bakery-gold/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-bakery-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-white mb-1">Call Us</h4>
                  <p className="text-white/60 font-sans text-sm">+91 98765 43210<br/>Mon-Sun: 7am - 11pm</p>
                </div>
              </div>
              
              <div className="contact-form-el flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass border border-bakery-gold/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-bakery-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-white mb-1">Email Us</h4>
                  <p className="text-white/60 font-sans text-sm">hello@lumierebakery.com<br/>orders@lumierebakery.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-el glass-dark !bg-bakery-black/50 p-8 md:p-10 rounded-3xl border border-bakery-gold/20 relative">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-bakery-gold font-medium ml-1">First Name</label>
                  <input type="text" className="interactive w-full bg-transparent border-b border-white/20 px-1 py-3 text-white focus:outline-none focus:border-bakery-gold transition-colors font-sans" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-bakery-gold font-medium ml-1">Last Name</label>
                  <input type="text" className="interactive w-full bg-transparent border-b border-white/20 px-1 py-3 text-white focus:outline-none focus:border-bakery-gold transition-colors font-sans" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-bakery-gold font-medium ml-1">Email Address</label>
                <input type="email" className="interactive w-full bg-transparent border-b border-white/20 px-1 py-3 text-white focus:outline-none focus:border-bakery-gold transition-colors font-sans" placeholder="john@example.com" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-bakery-gold font-medium ml-1">Message</label>
                <textarea rows="4" className="interactive w-full bg-transparent border-b border-white/20 px-1 py-3 text-white focus:outline-none focus:border-bakery-gold transition-colors font-sans resize-none" placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="button" className="interactive group w-full bg-bakery-gold text-bakery-black font-medium uppercase tracking-wider py-4 rounded-xl flex justify-center items-center gap-2 hover:bg-white transition-colors duration-300 mt-4">
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
