
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy loading pages for better performance
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const BookAppointment = lazy(() => import('./pages/BookAppointment'));
const Blog = lazy(() => import('./pages/Blog'));

// Loading skeleton for suspense
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-700 rounded-full animate-spin mb-4" />
      <p className="text-slate-500 font-bold animate-pulse">Vision Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Toaster position="bottom-right" />
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/book" element={<BookAppointment />} />
              <Route path="/blog" element={<Blog />} />
              {/* Add other routes as needed */}
            </Routes>
          </Suspense>
        </main>
        <Footer />
        
        {/* Mobile Bottom Navigation (Persistent CTA for booking) */}
        <div className="md:hidden sticky bottom-4 mx-4 z-40">
          <a 
            href="#/book" 
            className="blue-gradient text-white flex items-center justify-center py-4 rounded-2xl shadow-2xl font-black space-x-2 border-2 border-white/20"
          >
            <span className="text-sm">BOOK FREE CHECKUP</span>
          </a>
        </div>
      </div>
    </Router>
  );
}

export default App;
