import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, Product } from '../products';
import Navbar from './Navbar';
import Footer from './Footer';

// ─── Banner Carousel Data ────────────────────────────────────────────────────
const BANNERS = [
  {
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    title: 'Educational Furniture',
    subtitle: 'Built for learning. Designed to last.',
    cta: 'Explore Range',
    category: 'Educational',
  },
  {
    image: '/office-furniture/WhatsApp Image 2026-04-04 at 5.23.05 PM.jpeg',
    title: 'Office Furniture',
    subtitle: 'Where productivity meets craftsmanship.',
    cta: 'Shop Now',
    category: 'Office',
  },
  {
    image: '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.02 PM.jpeg',
    title: 'Home Furniture',
    subtitle: 'Warmth and elegance for every room.',
    cta: 'Discover More',
    category: 'Home',
  },
];

const CATEGORIES = ['All', 'Educational', 'Office', 'Home'];

// ─── Banner Carousel ─────────────────────────────────────────────────────────
const BannerCarousel: React.FC<{ onCategoryFilter: (cat: string) => void }> = ({ onCategoryFilter }) => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % BANNERS.length);
    }, 4500);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const go = (dir: 1 | -1) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrent(prev => (prev + dir + BANNERS.length) % BANNERS.length);
    startTimer();
  };

  return (
    <div className="relative w-full h-[45vh] md:h-[60vh] overflow-hidden bg-stone-900">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img src={BANNERS[current].image} alt={BANNERS[current].title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/75 via-stone-900/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="text-luxury-50/70 text-xs md:text-sm uppercase tracking-[0.3em] mb-3 font-medium">
              VBWoodworks Collection
            </p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-stone-50 leading-tight mb-4">
              {BANNERS[current].title}
            </h2>
            <p className="text-stone-300 text-sm md:text-base font-light mb-6 max-w-md">
              {BANNERS[current].subtitle}
            </p>
            <button
              onClick={() => onCategoryFilter(BANNERS[current].category)}
              className="inline-flex items-center gap-2 bg-luxury-50 text-stone-900 px-6 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-stone-50 transition-colors duration-300"
            >
              {BANNERS[current].cta}
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      <button onClick={() => go(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-stone-900/50 hover:bg-stone-900/80 text-white transition-colors rounded-full" aria-label="Previous">
        <ChevronLeft size={18} />
      </button>
      <button onClick={() => go(1)} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-stone-900/50 hover:bg-stone-900/80 text-white transition-colors rounded-full" aria-label="Next">
        <ChevronRight size={18} />
      </button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => { if (timerRef.current) clearInterval(timerRef.current); setCurrent(i); startTimer(); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-luxury-50' : 'w-1.5 bg-stone-400'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

// ─── Product Card ─────────────────────────────────────────────────────────────
const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.3 }}
  >
    <Link
      to={`/shop/product/${product.id}`}
      className="block bg-white border border-stone-200 overflow-hidden group hover:shadow-lg hover:border-stone-300 transition-all duration-300"
    >
      <div className="relative overflow-hidden bg-stone-100 aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2">
          <span className="bg-stone-900/80 text-luxury-50 text-[10px] uppercase tracking-wider px-2 py-0.5 font-medium">
            {product.category}
          </span>
        </div>
        {product.qty <= 10 && (
          <div className="absolute top-2 right-2">
            <span className="bg-amber-700/90 text-white text-[10px] uppercase tracking-wider px-2 py-0.5 font-medium">
              Limited
            </span>
          </div>
        )}
      </div>
      <div className="p-3 md:p-4">
        <h3 className="font-serif text-stone-900 text-sm md:text-base leading-snug mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-stone-500 text-[11px] md:text-xs leading-relaxed line-clamp-2 mb-3">
          {product.shortSpec}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-stone-400 text-[10px] uppercase tracking-wider">Qty: {product.qty}</span>
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-700 border border-stone-300 px-2.5 py-1 group-hover:bg-stone-900 group-hover:text-white group-hover:border-stone-900 transition-all duration-200">
            View Details
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
);

// ─── Main Shop Page ───────────────────────────────────────────────────────────
const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.shortSpec.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const grouped = CATEGORIES.slice(1).reduce((acc, cat) => {
    const items = filtered.filter(p => p.category === cat);
    if (items.length) acc[cat] = items;
    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-luxury-50">
        <BannerCarousel onCategoryFilter={cat => { setActiveCategory(cat); setSearch(''); }} />

        {/* Sticky filter bar */}
        <div className="bg-white border-b border-stone-200 sticky top-[72px] z-40">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center gap-3 overflow-x-auto no-scrollbar">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-1.5 text-xs uppercase tracking-widest border transition-all duration-200 ${activeCategory === cat
                  ? 'bg-stone-900 text-luxury-50 border-stone-900'
                  : 'bg-transparent text-stone-600 border-stone-300 hover:border-stone-600'
                  }`}
              >
                {cat}
              </button>
            ))}
            <div className="ml-auto flex-shrink-0">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs border border-stone-300 bg-stone-50 focus:outline-none focus:border-stone-600 w-40 md:w-56 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Products grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
          {activeCategory === 'All' ? (
            Object.entries(grouped).map(([cat, items]) => (
              <div key={cat} className="mb-14">
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="font-serif text-2xl md:text-3xl text-stone-900">{cat} Furniture</h2>
                  <div className="flex-1 h-px bg-stone-200" />
                  <button
                    onClick={() => setActiveCategory(cat)}
                    className="text-xs uppercase tracking-widest text-stone-500 hover:text-stone-900 transition-colors whitespace-nowrap"
                  >
                    View All →
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                  <AnimatePresence>
                    {items.map(p => <ProductCard key={p.id} product={p} />)}
                  </AnimatePresence>
                </div>
              </div>
            ))
          ) : (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="font-serif text-2xl md:text-3xl text-stone-900">{activeCategory} Furniture</h2>
                <div className="flex-1 h-px bg-stone-200" />
                <span className="text-xs text-stone-400 uppercase tracking-wider">{filtered.length} products</span>
              </div>
              {filtered.length === 0 ? (
                <div className="text-center py-24 text-stone-400">
                  <p className="font-serif text-2xl mb-2">No products found</p>
                  <p className="text-sm">Try adjusting your search or filter</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                  <AnimatePresence>
                    {filtered.map(p => <ProductCard key={p.id} product={p} />)}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </div>

        {/* CTA Strip */}
        <div className="bg-stone-900 py-14 px-6 text-center">
          <p className="text-luxury-50/60 text-xs uppercase tracking-[0.3em] mb-3">Custom Orders Welcome</p>
          <h3 className="font-serif text-3xl md:text-4xl text-stone-50 mb-4">Need something bespoke?</h3>
          <p className="text-stone-400 text-sm max-w-md mx-auto mb-6">
            Every piece can be customized to your exact specifications. Reach out and let's build something together.
          </p>
          <a href="/#contact" className="inline-block bg-luxury-50 text-stone-900 px-8 py-3 text-xs uppercase tracking-widest hover:bg-stone-100 transition-colors">
            Get in Touch
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Shop;
