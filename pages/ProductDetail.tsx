
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Shield, ArrowLeft, Plus, Minus, ShoppingBag, Heart, Check, Camera, Box } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { formatCurrency } from '../lib/utils';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';
import ThreeDViewer from '../components/ThreeDViewer';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'3d' | 'image' | 'tryon'>('3d');
  
  const addToCart = useStore(state => state.addToCart);
  const toggleWishlist = useStore(state => state.toggleWishlist);
  const wishlist = useStore(state => state.wishlist);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/shop" className="text-blue-600 font-bold">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize);
    toast.success('Added to cart!');
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center space-x-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Visual Section */}
          <div className="space-y-6">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 border border-slate-200">
              {activeTab === '3d' && (
                <ThreeDViewer className="w-full h-full bg-slate-100" />
              )}
              {activeTab === 'image' && (
                <motion.img 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              )}
              {activeTab === 'tryon' && (
                <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center p-10 text-center text-white">
                  <Camera className="w-12 h-12 mb-4 text-blue-400" />
                  <h3 className="text-xl font-bold mb-2">Virtual Try-On</h3>
                  <p className="text-slate-400 mb-6">See how these frames look on your face using your webcam.</p>
                  <button className="blue-gradient px-8 py-3 rounded-xl font-bold">Enable Camera</button>
                  <p className="mt-4 text-xs text-slate-500">Your video is processed locally and never uploaded.</p>
                </div>
              )}
              
              {/* Tab Selector */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex bg-white/80 backdrop-blur shadow-lg rounded-full p-1.5 border border-white/50">
                <button 
                  onClick={() => setActiveTab('3d')}
                  className={`flex items-center space-x-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === '3d' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-white'}`}
                >
                  <Box className="w-4 h-4" />
                  <span>3D View</span>
                </button>
                <button 
                  onClick={() => setActiveTab('image')}
                  className={`flex items-center space-x-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'image' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-white'}`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Image</span>
                </button>
                <button 
                  onClick={() => setActiveTab('tryon')}
                  className={`flex items-center space-x-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'tryon' ? 'bg-amber-500 text-white shadow-md' : 'text-slate-600 hover:bg-white'}`}
                >
                  <Camera className="w-4 h-4" />
                  <span>Try-On</span>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {product.gallery.length > 0 ? product.gallery.map((img, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden border-2 border-slate-100 hover:border-blue-500 transition-all cursor-pointer">
                  <img src={img} className="w-full h-full object-cover" />
                </div>
              )) : (
                [1,2,3,4].map(i => (
                  <div key={i} className="aspect-square rounded-xl bg-slate-100 animate-pulse" />
                ))
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">{product.category}</span>
                <h1 className="text-4xl font-extrabold text-slate-900 mt-2">{product.name}</h1>
              </div>
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-full border border-slate-200 transition-all ${wishlist.includes(product.id) ? 'bg-red-50 text-red-500 border-red-100' : 'hover:bg-slate-50'}`}
              >
                <Heart className={`w-6 h-6 ${wishlist.includes(product.id) ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                ))}
              </div>
              <span className="text-slate-500 font-medium">{product.rating} ({product.reviewsCount} Reviews)</span>
            </div>

            <div className="flex items-center space-x-4 mb-10">
              <span className="text-4xl font-black text-slate-900">{formatCurrency(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xl text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
              )}
              <div className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold">
                Tax Included
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed mb-10 text-lg">
              {product.description}
            </p>

            <div className="space-y-8 mb-12">
              {/* Color Selector */}
              <div>
                <h3 className="font-bold text-slate-900 mb-4">Select Frame Color: <span className="text-blue-600 font-medium ml-2">{selectedColor}</span></h3>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all ${selectedColor === color ? 'border-blue-600 scale-110 shadow-lg' : 'border-transparent hover:border-slate-200'}`}
                      title={color}
                    >
                      <div className="w-full h-full rounded-full border border-white/20" style={{ backgroundColor: color.toLowerCase() }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <h3 className="font-bold text-slate-900 mb-4">Select Frame Size: <span className="text-blue-600 font-medium ml-2">{selectedSize}</span></h3>
                <div className="flex space-x-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-xl border-2 font-bold text-sm transition-all ${selectedSize === size ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-100 hover:border-slate-300'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="font-bold text-slate-900 mb-4">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-slate-100 rounded-xl px-4 py-2">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-blue-600">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-6 font-bold text-lg">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-blue-600">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={handleAddToCart}
                className="blue-gradient text-white py-5 rounded-2xl font-extrabold text-lg flex items-center justify-center space-x-3 hover:shadow-2xl hover:scale-[1.02] transition-all"
              >
                <ShoppingBag className="w-6 h-6" />
                <span>Add to Cart</span>
              </button>
              <button className="bg-slate-900 text-white py-5 rounded-2xl font-extrabold text-lg hover:bg-slate-800 transition-all">
                Buy It Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-100 pt-10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-700">1-Year Comprehensive Warranty</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-700">ISO Certified Lab Lenses</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section Teaser */}
        <div className="mt-24">
          <h2 className="text-2xl font-bold mb-10">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map(i => (
              <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex text-amber-400 mb-1">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <p className="font-bold">Amazing clarity!</p>
                  </div>
                  <span className="text-xs text-slate-400">2 months ago</span>
                </div>
                <p className="text-slate-600 mb-6 italic">"Really happy with the rimless frame. It feels like I'm not wearing anything. Definitely recommend Dr. Satyam."</p>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-slate-300"></div>
                  <span className="text-sm font-bold text-slate-900">Vikram S.</span>
                  <span className="text-xs text-green-600 flex items-center font-bold">
                    <Check className="w-3 h-3 mr-1" /> Verified Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
