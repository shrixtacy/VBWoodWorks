import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Package, Tag, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../products';
import Navbar from './Navbar';
import Footer from './Footer';

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: 'easeOut' },
};

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === productId);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-luxury-50">
        <Navbar />
        <p className="font-serif text-3xl text-stone-500 mt-32">Product not found.</p>
        <Link to="/shop" className="mt-6 text-xs uppercase tracking-widest text-stone-600 underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  // Related products: same category, excluding current
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-luxury-50">

        {/* ── Hero Banner ─────────────────────────────────────────── */}
        <div className="relative h-[40vh] md:h-[52vh] overflow-hidden bg-stone-900">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-16 pb-10 z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-stone-400 text-xs uppercase tracking-widest mb-4">
              <Link to="/shop" className="hover:text-luxury-50 transition-colors">Shop</Link>
              <ChevronRight size={12} />
              <span className="hover:text-luxury-50 transition-colors cursor-pointer" onClick={() => navigate('/shop')}>
                {product.category}
              </span>
              <ChevronRight size={12} />
              <span className="text-luxury-50">{product.name}</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-serif text-3xl md:text-5xl lg:text-6xl text-stone-50 leading-tight max-w-3xl"
            >
              {product.name}
            </motion.h1>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-3 inline-block bg-stone-800/70 text-luxury-50 text-xs uppercase tracking-widest px-3 py-1 self-start"
            >
              {product.category} Furniture
            </motion.span>
          </div>
        </div>

        {/* ── Main Content ─────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 md:px-10 lg:px-16 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Left: Image Gallery */}
            <motion.div {...fadeUp}>
              {/* Main Image */}
              <div className="relative overflow-hidden bg-stone-100 aspect-[4/3] mb-3">
                <img
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                {product.qty <= 10 && (
                  <span className="absolute top-4 left-4 bg-amber-700 text-white text-[10px] uppercase tracking-wider px-3 py-1">
                    Limited Stock
                  </span>
                )}
              </div>
              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`w-20 h-16 overflow-hidden border-2 transition-all duration-200 ${activeImg === i ? 'border-stone-900' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Right: Info */}
            <motion.div {...fadeUp} transition={{ duration: 0.55, delay: 0.1 }}>
              {/* Category tag */}
              <p className="text-xs uppercase tracking-[0.25em] text-stone-400 mb-2">{product.category} Collection</p>
              <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4 leading-snug">{product.name}</h2>

              {/* Availability */}
              <div className="flex items-center gap-2 mb-6">
                <Package size={14} className="text-stone-500" />
                <span className="text-sm text-stone-600">
                  Available Qty: <span className="font-medium text-stone-900">{product.qty} units</span>
                </span>
              </div>

              {/* Short spec pill */}
              <div className="flex items-center gap-2 mb-6 flex-wrap">
                <Tag size={13} className="text-stone-400" />
                {product.shortSpec.split('|').map((s, i) => (
                  <span key={i} className="text-[11px] uppercase tracking-wider bg-stone-200 text-stone-700 px-2.5 py-1">
                    {s.trim()}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-8 border-l-2 border-stone-300 pl-4">
                {product.description}
              </p>

              {/* Highlights */}
              <div className="mb-8">
                <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">Key Highlights</p>
                <ul className="space-y-2">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-stone-700">
                      <CheckCircle size={15} className="text-stone-500 mt-0.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/#contact"
                  className="flex-1 text-center bg-stone-900 text-luxury-50 py-3.5 text-xs uppercase tracking-widest hover:bg-stone-800 transition-colors"
                >
                  Request a Quote
                </a>
                <Link
                  to="/shop"
                  className="flex-1 text-center border border-stone-300 text-stone-700 py-3.5 text-xs uppercase tracking-widest hover:border-stone-900 hover:text-stone-900 transition-colors"
                >
                  ← Back to Shop
                </Link>
              </div>
            </motion.div>
          </div>

          {/* ── Specifications Table ─────────────────────────────── */}
          <motion.div {...fadeUp} className="mt-16 md:mt-24">
            <div className="flex items-center gap-4 mb-8">
              <h3 className="font-serif text-2xl md:text-3xl text-stone-900">Specifications</h3>
              <div className="flex-1 h-px bg-stone-200" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  {product.specTable.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-stone-50'}>
                      <td className="py-3.5 px-5 text-xs uppercase tracking-widest text-stone-500 font-medium w-1/3 border-b border-stone-100">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-5 text-stone-800 border-b border-stone-100">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* ── Related Products ─────────────────────────────────── */}
          {related.length > 0 && (
            <motion.div {...fadeUp} className="mt-16 md:mt-24">
              <div className="flex items-center gap-4 mb-8">
                <h3 className="font-serif text-2xl md:text-3xl text-stone-900">You May Also Like</h3>
                <div className="flex-1 h-px bg-stone-200" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {related.map(p => (
                  <Link
                    key={p.id}
                    to={`/shop/product/${p.id}`}
                    className="group bg-white border border-stone-200 overflow-hidden hover:shadow-md hover:border-stone-300 transition-all duration-300"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3">
                      <h4 className="font-serif text-stone-900 text-sm leading-snug mb-1 line-clamp-2">{p.name}</h4>
                      <p className="text-stone-400 text-[11px] line-clamp-1">{p.shortSpec}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* ── CTA Strip ────────────────────────────────────────────── */}
        <div className="bg-stone-900 py-14 px-6 text-center mt-16">
          <p className="text-luxury-50/60 text-xs uppercase tracking-[0.3em] mb-3">Custom Orders Welcome</p>
          <h3 className="font-serif text-3xl md:text-4xl text-stone-50 mb-4">Need it customised?</h3>
          <p className="text-stone-400 text-sm max-w-md mx-auto mb-6">
            Every product can be tailored to your exact dimensions and requirements.
          </p>
          <a
            href="/#contact"
            className="inline-block bg-luxury-50 text-stone-900 px-8 py-3 text-xs uppercase tracking-widest hover:bg-stone-100 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProductDetailPage;
