import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../firebase'; 
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { MessageCircle } from 'lucide-react';

const Gallery = () => {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCakes = async () => {
      try {
        const cakesQuery = query(collection(db, "cakes"), limit(20));
        const querySnapshot = await getDocs(cakesQuery);
        const cakeData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCakes(cakeData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching cakes: ", error);
        setLoading(false);
      }
    };
    fetchCakes();
  }, []);

  const handleBooking = (cakeName) => {
    const phoneNumber = "2347018075711"; 
    const message = encodeURIComponent(`Hello Marshal Pâtisserie! I would like to book the "${cakeName}" from your gallery.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6 text-center">
        <div className="text-[#D4AF37] text-xl md:text-2xl animate-pulse font-serif italic">
          Fetching Marshal's Masterpieces...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen selection:bg-[#D4AF37] selection:text-black">
      {/* Main Content Wrapper */}
      <div className="py-12 md:py-20 px-4 md:px-10">
        <header className="mb-12 md:mb-20 text-center">
          <h2 className="text-[#D4AF37] text-3xl md:text-5xl font-serif uppercase tracking-[0.2em] md:tracking-[0.4em]">
            The Archive 
          </h2>
          <span className="text-white/20 text-[10px] md:text-xs uppercase tracking-[0.3em] block mt-4 font-bold">
            Selected Silhouettes — Vol. I
          </span>
        </header>
        
        {/* Responsive Grid: 1 col (mobile), 2 col (tablet), 3 col (laptop), 4 col (desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10 max-w-[1400px] mx-auto">
          {cakes.map((cake) => (
            <div 
              key={cake.id} 
              className="group bg-zinc-900/30 border border-white/5 rounded-sm overflow-hidden hover:border-[#D4AF37]/40 transition-all duration-700"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-800">
                <img 
                  src={cake.image} 
                  alt={cake.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transform group-hover:scale-110 transition-all duration-[1.5s] ease-out" 
                  loading="lazy" 
                />
                {/* Visual Overlay for Mobile Touch */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-5 md:p-6">
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="text-base md:text-lg text-white font-serif tracking-wide">{cake.name}</h3>
                  <span className="text-[#D4AF37] font-mono text-xs md:text-sm ml-2">
                    {cake.price}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-6">
                  <div className={`h-1 w-1 rounded-full ${cake.available ? "bg-green-500" : "bg-red-500"}`}></div>
                  <p className="text-white/30 text-[9px] uppercase tracking-[0.2em] font-bold">
                    {cake.available ? "Available for Commission" : "Reserved"}
                  </p>
                </div>

                <button 
                  onClick={() => handleBooking(cake.name)}
                  disabled={!cake.available}
                  className={`w-full py-4 text-[9px] md:text-[10px] tracking-[0.3em] font-bold transition-all duration-500 border flex items-center justify-center gap-3 ${
                    cake.available 
                      ? "border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37]" 
                      : "border-white/5 text-white/10 cursor-not-allowed"
                  }`}
                >
                  <MessageCircle size={14} className={cake.available ? "animate-pulse" : ""} />
                  {cake.available ? "REQUEST COMMISSION" : "FULLY COMMITTED"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- INTEGRATED RESPONSIVE FOOTER --- */}
      <footer className="relative border-t border-white/5 bg-[#0B0B0B] pt-20 md:pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6 md:space-y-8 text-center lg:text-left">
              <h2 className="font-serif text-3xl md:text-4xl tracking-[0.3em] text-[#D4AF37]">MARSHAL</h2>
              <p className="max-w-md mx-auto lg:mx-0 text-xs md:text-sm leading-loose tracking-wide text-white/40 italic">
                A private atelier dedicated to the intersection of contemporary art and classical French technique.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 text-center lg:text-left">
              <div className="space-y-6">
                <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Navigation</h3>
                <ul className="space-y-3 md:space-y-4">
                  {[
                    { name: "Cake", path: "/products" },
                    { name: "Story", path: "/about" },
                    { name: "Contact", path: "/contact" },
                    { name: "Gallery", path: "/gallery" }
                  ].map((item) => (
                    <li key={item.name}>
                      <Link 
                        to={item.path} 
                        className="font-serif text-base md:text-lg text-white/60 hover:text-[#D4AF37] transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
                <div className="flex flex-col gap-3 md:gap-4">
                  <a href="#" className="text-[11px] md:text-xs text-[#D4AF37] hover:tracking-widest transition-all">Instagram</a>
                  <a href="#" className="text-[11px] md:text-xs text-[#D4AF37] hover:tracking-widest transition-all">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-white/5 text-center">
            <p className="text-[8px] md:text-[10px] text-white/20 uppercase tracking-[0.5em]">
              © {new Date().getFullYear()} Marshal Pâtisserie
            </p>
            <p className="text-[8px] text-white/10 uppercase tracking-[0.3em] mt-2">
              Designed & Engineered by <span className="text-white/30">Marshal</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Gallery;
