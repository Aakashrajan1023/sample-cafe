import React from 'react';
import { Globe, MessageCircle, Mail, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-bakery-brown text-bakery-cream pt-20 pb-10 relative overflow-hidden">
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <a href="#" className="interactive inline-flex items-center gap-2">
              <span className="text-3xl font-serif font-bold tracking-wider text-white">
                LUMIÈRE
              </span>
              <span className="text-xs uppercase tracking-widest text-bakery-gold">
                Bakery
              </span>
            </a>
            <p className="text-white/60 font-sans font-light leading-relaxed max-w-xs">
              Artisan baking combining traditional French techniques with modern culinary innovation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="interactive w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-bakery-gold hover:text-bakery-black hover:border-bakery-gold transition-all duration-300">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="interactive w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-bakery-gold hover:text-bakery-black hover:border-bakery-gold transition-all duration-300">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="interactive w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-bakery-gold hover:text-bakery-black hover:border-bakery-gold transition-all duration-300">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 font-sans font-light text-white/70">
              <li><a href="#" className="interactive hover:text-bakery-gold transition-colors">Our Story</a></li>
              <li><a href="#menu" className="interactive hover:text-bakery-gold transition-colors">Menu & Offerings</a></li>
              <li><a href="#branches" className="interactive hover:text-bakery-gold transition-colors">Locations</a></li>
              <li><a href="#" className="interactive hover:text-bakery-gold transition-colors">Careers</a></li>
              <li><a href="#contact" className="interactive hover:text-bakery-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif text-white mb-6">Legal</h4>
            <ul className="space-y-3 font-sans font-light text-white/70">
              <li><a href="#" className="interactive hover:text-bakery-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="interactive hover:text-bakery-gold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="interactive hover:text-bakery-gold transition-colors">Refund Policy</a></li>
              <li><a href="#" className="interactive hover:text-bakery-gold transition-colors">Allergen Information</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-serif text-white mb-2">Newsletter</h4>
            <p className="text-white/60 font-sans font-light text-sm">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="interactive w-full bg-black/20 border border-white/10 rounded-full py-3 px-6 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-bakery-gold transition-colors font-sans"
              />
              <button 
                type="button" 
                className="interactive absolute right-2 top-1/2 -translate-y-1/2 bg-bakery-gold text-bakery-black text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full hover:bg-white transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm font-sans font-light">
            © {new Date().getFullYear()} Lumière Bakery. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="interactive flex items-center gap-2 text-white/50 hover:text-bakery-gold text-sm uppercase tracking-widest transition-colors group"
          >
            Back to top
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
