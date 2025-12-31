
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Truck, Clock, IndianRupee, Play, Star, Eye, Sparkles } from 'lucide-react';
import ThreeDViewer from '../components/ThreeDViewer';
import { PRODUCTS } from '../constants';
import { formatCurrency, calculateDiscount } from '../lib/utils';
import { useStore } from '../store/useStore';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 4);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="overflow-hidden" ref={containerRef}>
      {/* Cinematic Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1511499767350-a1590fdb2863?auto=format&fit=crop&q=80&w=1200"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-optician-testing-a-patients-vision-with-a-machine-42414-large.mp4" type="video/mp4" />
          </video>
          {/* Enhanced Overlay for blending and readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/40 to-slate-950/80 backdrop-blur-[1px]" />
        </div>

        <motion.div 
          style={{ y: y1, opacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 px-5 py-2 rounded-full text-xs font-black mb-10 uppercase tracking-[0.3em] shadow-2xl"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Ludhiana's #1 Premium Eyewear</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black leading-none mb-10 tracking-tighter text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
          >
            VISION FOR <br />
            <span className="text-cyan-300">EVERYONE.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-100 mb-12 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md"
          >
            "From myopia strain to crystalline clarity — I built Satyam EyeCare to redefine quality vision at local prices."
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link to="/shop" className="blue-gradient text-white px-12 py-5 rounded-2xl font-black text-xl flex items-center justify-center space-x-3 hover:shadow-[0_0_50px_-12px_rgba(6,182,212,0.5)] transition-all hover:scale-[1.05]">
              <span>Shop Collection</span>
              <ArrowRight className="w-6 h-6" />
            </Link>
            <Link to="/book" className="bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white px-12 py-5 rounded-2xl font-black text-xl flex items-center justify-center space-x-3 hover:bg-white hover:text-slate-900 transition-all hover:scale-[1.05]">
              <Play className="w-6 h-6" />
              <span>Book Appointment</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-cyan-200/50 flex flex-col items-center"
        >
          <span className="text-[10px] font-black uppercase tracking-widest mb-2">Scroll Down</span>
          <div className="w-1 h-12 bg-gradient-to-b from-cyan-400 to-transparent rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
        </motion.div>
      </section>

      {/* Stats Section with Parallax */}
      <section className="relative py-32 bg-white z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: IndianRupee, title: "Unbeatable Value", desc: "Premium specs from ₹799." },
              { icon: ShieldCheck, title: "1-Year Warranty", desc: "No questions asked repairs." },
              { icon: Truck, title: "Ludhiana Express", desc: "Same-day lens fitting." },
              { icon: Clock, title: "Quick Checkup", desc: "Precision exam in 15 mins." }
            ].map((pillar, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-2xl"
              >
                <div className="w-20 h-20 bg-blue-100 text-blue-700 rounded-3xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-0 transition-all">
                  <pillar.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black mb-4">{pillar.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
            <div className="text-center md:text-left">
              <span className="text-blue-600 font-black uppercase tracking-[0.2em] text-sm">Curated Styles</span>
              <h2 className="text-5xl font-black text-slate-900 mt-2 tracking-tight">Trending in Punjab</h2>
            </div>
            <Link to="/shop" className="group bg-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-3 shadow-xl hover:shadow-blue-100 transition-all">
              <span>View Full Gallery</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredProducts.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -15 }}
                className="group bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <Link to={`/product/${product.id}`}>
                  <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                  </div>
                </Link>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-slate-900 text-xl leading-tight">{product.name}</h3>
                    <div className="flex items-center space-x-1 text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-black">{product.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 mb-8">
                    <span className="text-2xl font-black text-blue-900">{formatCurrency(product.price)}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-slate-300 line-through font-bold">{formatCurrency(product.originalPrice)}</span>
                    )}
                  </div>
                  <button className="w-full py-4 rounded-2xl border-2 border-slate-50 bg-slate-50 font-black text-sm text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-all">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Teaser Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div style={{ y: y2 }} className="relative h-[600px] flex items-center justify-center bg-blue-50 rounded-[4rem] overflow-hidden">
             <div className="absolute top-10 left-10 z-10">
                <p className="text-blue-600 font-black uppercase text-xs tracking-widest mb-2">Next-Gen Shopping</p>
                <h3 className="text-3xl font-black">Interactive 3D Engine</h3>
             </div>
             <ThreeDViewer className="w-full h-full cursor-grab active:cursor-grabbing" />
             <div className="absolute bottom-10 right-10 bg-white p-6 rounded-3xl shadow-xl max-w-[200px] animate-bounce">
                <p className="text-xs font-medium text-slate-500">Drag to rotate and inspect frames from every angle.</p>
             </div>
          </motion.div>

          <div>
             <span className="text-amber-500 font-black uppercase tracking-[0.2em] text-sm">Tech Driven Care</span>
             <h2 className="text-5xl font-black text-slate-900 mt-4 mb-8 leading-tight">We're not just a shop. <br /> We're your <span className="text-blue-600">Vision Partner.</span></h2>
             <p className="text-lg text-slate-500 leading-relaxed mb-12">
               Traditional eyewear shopping is broken. We use aerospace-grade 3D modeling and AI-driven eye tests to ensure your prescription and frame fit are mathematically perfect.
             </p>
             <div className="grid grid-cols-2 gap-8 mb-12">
                <div>
                   <h4 className="text-4xl font-black text-slate-900 mb-2">99.9%</h4>
                   <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Accuracy Rate</p>
                </div>
                <div>
                   <h4 className="text-4xl font-black text-slate-900 mb-2">24h</h4>
                   <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Avg. Turnaround</p>
                </div>
             </div>
             <Link to="/about" className="inline-flex items-center space-x-3 text-blue-600 font-black text-xl group">
               <span>Read the Satyam Story</span>
               <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
