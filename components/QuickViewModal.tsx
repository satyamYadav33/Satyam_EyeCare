
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Star, Shield, Check } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, calculateDiscount } from '../lib/utils';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const addToCart = useStore(state => state.addToCart);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, product.colors[0], product.sizes[0]);
    toast.success('Added to cart!');
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors text-slate-900"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left: Product Media */}
            <div className="md:w-1/2 bg-slate-50 relative aspect-square md:aspect-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.originalPrice && (
                <div className="absolute top-6 left-6 bg-amber-500 text-white font-black px-4 py-2 rounded-xl text-sm">
                  -{calculateDiscount(product.originalPrice, product.price)}% OFF
                </div>
              )}
            </div>

            {/* Right: Info */}
            <div className="md:w-1/2 p-10 flex flex-col justify-center">
              <div className="mb-8">
                <span className="text-blue-600 font-black uppercase tracking-widest text-xs">{product.category}</span>
                <h2 className="text-3xl font-extrabold text-slate-900 mt-2">{product.name}</h2>
                <div className="flex items-center space-x-2 mt-4">
                  <div className="flex text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-slate-400 text-sm font-bold">({product.reviewsCount} Reviews)</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-8">
                <span className="text-4xl font-black text-slate-900">{formatCurrency(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-xl text-slate-300 line-through font-bold">{formatCurrency(product.originalPrice)}</span>
                )}
              </div>

              <p className="text-slate-500 leading-relaxed mb-10 line-clamp-3">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="flex items-center space-x-3 text-xs font-bold text-slate-700">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span>1-Year Warranty</span>
                </div>
                <div className="flex items-center space-x-3 text-xs font-bold text-slate-700">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>ISO Certified</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 blue-gradient text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 hover:shadow-xl transition-all"
                >
                  <ShoppingBag className="w-6 h-6" />
                  <span>Add to Cart</span>
                </button>
                <a
                  href={`#/product/${product.id}`}
                  className="px-8 py-5 border-2 border-slate-100 rounded-2xl font-black text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-all text-center"
                >
                  Full Details
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
