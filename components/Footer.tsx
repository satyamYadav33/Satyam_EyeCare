
import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Facebook, Twitter, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Eye className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                SATYAM <span className="text-blue-400 font-medium">EyeCare</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Premium quality eyewear and professional eye care services in Ludhiana. 
              We believe in making clear vision accessible to everyone without the luxury price tag.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop" className="hover:text-blue-400 transition-colors">Shop Eyeglasses</Link></li>
              <li><Link to="/shop" className="hover:text-blue-400 transition-colors">Sunglasses</Link></li>
              <li><Link to="/book" className="hover:text-blue-400 transition-colors">Free Eye Checkup</Link></li>
              <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Eye Care Tips</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">Founder's Story</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-white font-bold mb-6">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Return & Refund</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Warranty Info</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-bold mb-6">Visit Our Clinic</h3>
            <div className="flex items-start space-x-3 text-sm">
              <MapPin className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
              <span>123 Civil Lines, Near Fountain Chowk, Ludhiana, Punjab - 141001</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Phone className="w-5 h-5 text-blue-400 shrink-0" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Mail className="w-5 h-5 text-blue-400 shrink-0" />
              <span>care@satyameyecare.com</span>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Satyam EyeCare. All rights reserved. Designed with love in Ludhiana.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
