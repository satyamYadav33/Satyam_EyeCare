
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, ShoppingCart, Eye, Heart, X, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { formatCurrency, calculateDiscount } from '../lib/utils';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';
import QuickViewModal from '../components/QuickViewModal';
import { Product } from '../types';

const Shop: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(2000);
  const [sortBy, setSortBy] = useState<'featured' | 'low' | 'high'>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const addToCart = useStore(state => state.addToCart);
  const toggleWishlist = useStore(state => state.toggleWishlist);
  const wishlist = useStore(state => state.wishlist);

  const categories = ['All', 'Rimless', 'Full-Rim', 'Sunglasses', 'Computer-Glasses'];

  // Live Suggestions logic
  const suggestions = useMemo(() => {
    if (searchQuery.length < 2) return [];
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      return 0;
    });
  }, [searchQuery, selectedCategory, priceRange, sortBy]);

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    addToCart(product, product.colors[0], product.sizes[0]);
    toast.success('Added to cart!');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />

      {/* Header */}
      <div className="bg-white border-b border-slate-200 pt-10 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Eyewear Gallery</h1>
          <p className="text-slate-500 font-medium">Find the perfect frames for your style and vision.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters - Sticky on desktop */}
          <aside className="lg:w-72 space-y-10 shrink-0">
            {/* Search with Suggestions */}
            <div className="relative" ref={searchRef}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search specs..." 
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium text-slate-700"
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
              />
              <AnimatePresence>
                {showSuggestions && suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="p-2 border-b border-slate-50 bg-slate-50 flex items-center text-[10px] font-black uppercase text-slate-400 tracking-widest">
                      <Sparkles className="w-3 h-3 mr-2" /> Live Suggestions
                    </div>
                    {suggestions.map(p => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setSearchQuery(p.name);
                          setShowSuggestions(false);
                        }}
                        className="w-full text-left p-4 hover:bg-blue-50 transition-colors flex items-center space-x-4 group"
                      >
                        <img src={p.image} className="w-12 h-12 object-cover rounded-lg bg-slate-100" />
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-900 group-hover:text-blue-700">{p.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">{p.category} • {formatCurrency(p.price)}</p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Category Filter */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-6 flex items-center justify-between">
                Categories
                <Filter className="w-4 h-4 text-slate-400" />
              </h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex justify-between items-center group ${
                      selectedCategory === cat 
                        ? "bg-blue-600 text-white font-bold shadow-lg shadow-blue-200 scale-[1.02]" 
                        : "bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <Sparkles className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-6 flex justify-between">
                Max Price
                <span className="text-blue-600 font-black">₹{priceRange}</span>
              </h3>
              <input 
                type="range" 
                min="700" 
                max="2000" 
                step="100" 
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] font-black text-slate-300 mt-3 uppercase tracking-wider">
                <span>Budget</span>
                <span>Premium</span>
              </div>
            </div>

            {/* Sorting */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest text-slate-400">Sort By</h3>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 font-bold text-slate-700"
              >
                <option value="featured">✨ Recommended</option>
                <option value="low">📉 Low to High</option>
                <option value="high">📈 High to Low</option>
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center space-x-2">
                <div className="w-1 h-6 bg-blue-600 rounded-full" />
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">
                  Found <span className="text-slate-900">{filteredProducts.length}</span> Masterpieces
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-slate-50">
                      <Link to={`/product/${product.id}`}>
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                      </Link>
                      
                      {/* Hover Actions */}
                      <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="absolute top-6 right-6 space-y-3 translate-x-16 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                        <button 
                          onClick={() => toggleWishlist(product.id)}
                          className={`p-4 rounded-2xl shadow-2xl backdrop-blur-md border border-white/20 transition-all ${wishlist.includes(product.id) ? 'bg-red-500 text-white' : 'bg-white/90 text-slate-700 hover:bg-white'}`}
                        >
                          <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button 
                          onClick={() => setQuickViewProduct(product)}
                          className="p-4 bg-white/90 text-slate-700 rounded-2xl shadow-2xl backdrop-blur-md border border-white/20 hover:bg-white block transition-all"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </div>

                      <button 
                        onClick={(e) => handleAddToCart(e, product)}
                        className="absolute bottom-6 left-6 right-6 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center space-x-2"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </button>

                      {product.originalPrice && (
                        <div className="absolute top-6 left-6 bg-amber-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tighter">
                          -{calculateDiscount(product.originalPrice, product.price)}% SAVE
                        </div>
                      )}
                    </div>

                    <div className="p-8 flex-1 flex flex-col">
                      <div className="mb-4">
                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{product.category}</span>
                        <h3 className="font-bold text-slate-900 text-xl mt-1 leading-tight line-clamp-2">
                          <Link to={`/product/${product.id}`} className="hover:text-blue-700 transition-colors">
                            {product.name}
                          </Link>
                        </h3>
                      </div>
                      
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-2xl font-black text-slate-900">{formatCurrency(product.price)}</span>
                          {product.originalPrice && (
                            <span className="text-xs text-slate-300 line-through font-bold">{formatCurrency(product.originalPrice)}</span>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 text-amber-500 bg-amber-50 px-2 py-1 rounded-lg">
                          <Sparkles className="w-3 h-3 fill-current" />
                          <span className="text-xs font-black">{product.rating}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="py-32 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Search className="w-12 h-12 text-slate-200" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-4">No Matches Found</h3>
                <p className="text-slate-500 mb-10 max-w-sm mx-auto">We couldn't find any specs matching your current criteria. Try resetting your search.</p>
                <button 
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setPriceRange(2000); }}
                  className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-900 transition-all shadow-xl"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
