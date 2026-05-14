import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Star } from 'lucide-react';

const menuItems = [
  {
    name: 'Classic Croissant',
    category: 'Pastries',
    price: '$4.50',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/3779937/pexels-photo-3779937.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    name: 'Chocolate Eclair',
    category: 'Desserts',
    price: '$6.00',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80',
  },
  {
    name: 'Sourdough Loaf',
    category: 'Artisan Breads',
    price: '$8.50',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
  },
  {
    name: 'Vanilla Bean Macaron',
    category: 'Cookies',
    price: '$3.50',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80',
  },
  {
    name: 'Strawberry Tart',
    category: 'Desserts',
    price: '$7.50',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
  },
  {
    name: 'Artisan Baguette',
    category: 'Artisan Breads',
    price: '$4.00',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?w=600&q=80',
  }
];

const categories = ['All', 'Pastries', 'Desserts', 'Artisan Breads', 'Cookies', 'Coffee'];

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const containerRef = useRef();

  // Handle filtering animation
  useGSAP(() => {
    gsap.fromTo('.menu-card', 
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'all'
      }
    );
  }, { scope: containerRef, dependencies: [activeCategory] });

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" ref={containerRef} className="py-32 bg-bakery-cream text-bakery-black relative min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif text-bakery-black mb-4">Our Masterpieces</h2>
            <p className="text-lg font-sans text-bakery-black/70">
              Explore our curated selection of handcrafted delicacies, baked fresh daily with the finest ingredients.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 justify-start md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`interactive cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  activeCategory === cat 
                    ? 'bg-bakery-black text-white' 
                    : 'bg-white border border-bakery-black/10 text-bakery-black/70 hover:border-bakery-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 perspective-[1000px]">
          {filteredItems.map((item, idx) => (
            <div 
              key={`${item.name}-${idx}`}
              className="menu-card interactive cursor-pointer group relative bg-white rounded-[2rem] p-4 shadow-xl shadow-bakery-brown/5 border border-transparent hover:border-bakery-gold/30 transition-all duration-500 will-change-transform"
            >
              <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 bg-bakery-beige">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full flex items-center gap-1 z-10">
                  <Star className="w-3 h-3 text-bakery-gold fill-bakery-gold" />
                  <span className="text-xs font-medium text-bakery-black">{item.rating}</span>
                </div>
              </div>
              
              <div className="px-2 pb-4">
                <p className="text-xs uppercase tracking-widest text-bakery-gold mb-2 font-medium">
                  {item.category}
                </p>
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-serif text-bakery-black group-hover:text-bakery-gold transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-lg font-serif text-bakery-black">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
