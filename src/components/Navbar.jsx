import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between border-b border-white/10 py-6 mb-10">
      <Link to="/" className="text-2xl font-serif font-bold text-[#D4AF37]">
       MARSHAL <span className="text-white font-light"> PÂTISSERIE</span>
      </Link>
      
      <div className="flex gap-8 text-xs uppercase tracking-widest text-gray-400">
        <Link to="/products" className="hover:text-[#D4AF37]">Cakes</Link>
        <Link to="/gallery" className="hover:text-[#D4AF37]">Gallery</Link>
        <Link to="/about" className="hover:text-[#D4AF37]">Story</Link>
        <Link to="/contact" className="hover:text-[#D4AF37]">Contact</Link>
 
        <ShoppingBag size={18} className="text-[#D4AF37]" />
      </div>
    </nav>
  );
};

export default Navbar;


