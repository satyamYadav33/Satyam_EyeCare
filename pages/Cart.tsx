
import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, IndianRupee, ShieldCheck } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../lib/utils';
import { toast } from 'react-hot-toast';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useStore();
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discount = subtotal > 5000 ? subtotal * 0.1 : 0; // Bulk discount
  const shipping = subtotal > 1500 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const handleCheckout = () => {
    toast.success('Redirecting to secure payment...');
    // Simulated checkout
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag className="w-12 h-12 text-slate-300" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-sm">Looks like you haven't picked any frames yet. Start shopping to find your perfect fit!</p>
        <Link to="/shop" className="blue-gradient text-white px-10 py-4 rounded-full font-extrabold hover:shadow-xl transition-all">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-12 flex items-center space-x-4">
          <ShoppingBag className="w-10 h-10 text-blue-600" />
          <span>Shopping Cart</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Item List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-8 items-center"
                >
                  <div className="w-32 h-32 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{item.name}</h3>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-slate-500 mb-4">
                      <span className="flex items-center"><div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.selectedColor.toLowerCase() }} /> {item.selectedColor}</span>
                      <span className="font-medium">Size: {item.selectedSize}</span>
                      <span className="text-blue-600 font-bold uppercase tracking-tighter text-xs">{item.category}</span>
                    </div>
                    <div className="flex items-center justify-center sm:justify-start space-x-6">
                      <div className="flex items-center bg-slate-100 rounded-xl px-3 py-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                          className="p-1 hover:text-blue-600"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                          className="p-1 hover:text-blue-600"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id, item.selectedColor, item.selectedSize)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-2xl font-black text-slate-900">{formatCurrency(item.price * item.quantity)}</p>
                    <p className="text-xs text-slate-400 font-medium">{formatCurrency(item.price)} each</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            <button 
              onClick={clearCart}
              className="text-slate-400 text-sm font-bold hover:text-slate-600 transition-colors flex items-center space-x-2"
            >
              <span>Empty my cart</span>
            </button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 sticky top-24">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-8">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">{formatCurrency(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-bold">
                    <span>Bulk Discount (10%)</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-bold" : "font-bold text-slate-900"}>
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                  <span className="text-lg font-bold text-slate-900">Total</span>
                  <div className="text-right">
                    <p className="text-3xl font-black text-blue-900">{formatCurrency(total)}</p>
                    <p className="text-[10px] text-slate-400 font-medium">Estimated taxes included</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 flex items-start space-x-3 mb-8">
                <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5" />
                <p className="text-xs text-blue-800 leading-relaxed font-medium">
                  Free 1-year manufacturing warranty and easy 14-day returns included on all items.
                </p>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full blue-gradient text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center space-x-3 hover:shadow-2xl hover:scale-[1.02] transition-all"
              >
                <span>Checkout Now</span>
                <ArrowRight className="w-6 h-6" />
              </button>

              <div className="mt-8 grid grid-cols-4 gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4 mx-auto" alt="Paypal" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 mx-auto" alt="Visa" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 mx-auto" alt="Mastercard" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" className="h-4 mx-auto" alt="UPI" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
