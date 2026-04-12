import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="relative border-b border-white/10 py-6 mb-10">
      <div className="flex items-center justify-between px-4 md:px-0">
        {/* Logo */}
        <Link to="/" className="text-xl md:text-2xl font-serif font-bold text-[#D4AF37]">
          MARSHAL <span className="text-white font-light"> PÂTISSERIE</span>
        </Link>
        
        {/* Desktop Links - Hidden on Mobile */}
        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-gray-400">
          <Link to="/products" className="hover:text-[#D4AF37] transition-colors">Cakes</Link>
          <Link to="/gallery" className="hover:text-[#D4AF37] transition-colors">Gallery</Link>
          <Link to="/about" className="hover:text-[#D4AF37] transition-colors">Story</Link>
          <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact</Link>
          <ShoppingBag size={18} className="text-[#D4AF37] cursor-pointer" />
        </div>

        {/* Mobile Icons */}
        <div className="flex md:hidden items-center gap-4">
          <ShoppingBag size={20} className="text-[#D4AF37]" />
          <button onClick={toggleMenu} className="text-gray-400 focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 z-50 md:hidden flex flex-col items-center py-8 gap-6 text-xs uppercase tracking-widest text-gray-400 animate-in fade-in slide-in-from-top-4">
          <Link to="/products" onClick={toggleMenu} className="hover:text-[#D4AF37]">Cakes</Link>
          <Link to="/gallery" onClick={toggleMenu} className="hover:text-[#D4AF37]">Gallery</Link>
          <Link to="/about" onClick={toggleMenu} className="hover:text-[#D4AF37]">Story</Link>
          <Link to="/contact" onClick={toggleMenu} className="hover:text-[#D4AF37]">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
