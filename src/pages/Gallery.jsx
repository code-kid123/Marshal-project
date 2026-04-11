import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Added for the footer links
import { db } from '../firebase'; 
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { MessageCircle } from 'lucide-react'; // Ensure you have lucide-react installed

const Gallery = () => {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCakes = async () => {
      try {
        // Grab only the first 20 for performance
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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-[#D4AF37] text-2xl animate-pulse font-serif italic">
          Fetching Marshal's Masterpieces...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      {/* Main Content Wrapper */}
      <div className="p-6 md:p-10 pb-20">
        <h2 className="text-center text-[#D4AF37] text-4xl mb-10 font-serif uppercase tracking-widest">
          The Archive 
          <span className="text-white/20 text-sm block normal-case font-light mt-2 italic tracking-normal">
            Selected 20 Silhouettes
          </span>
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {cakes.map((cake) => (
            <div 
              key={cake.id} 
              className="group bg-zinc-900/50 border border-white/5 rounded-sm overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-500 shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-800">
                <img 
                  src={cake.image} 
                  alt={cake.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
                  loading="lazy" 
                />
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg text-white font-serif">{cake.name}</h3>
                  <span className="text-[#D4AF37] font-mono text-sm">
                    {cake.price}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-6">
                  <div className={`h-1.5 w-1.5 rounded-full ${cake.available ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" : "bg-red-500"}`}></div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">
                    {cake.available ? "Ready for Commission" : "Fully Committed"}
                  </p>
                </div>

                <button 
                  onClick={() => handleBooking(cake.name)}
                  disabled={!cake.available}
                  className={`w-full py-3 text-[10px] tracking-[0.2em] font-bold transition-all duration-300 border flex items-center justify-center gap-2 ${
                    cake.available 
                      ? "border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black" 
                      : "border-white/10 text-white/20 cursor-not-allowed"
                  }`}
                >
                  <MessageCircle size={14} />
                  {cake.available ? "REQUEST COMMISSION" : "WAITLIST ONLY"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <footer className="relative border-t border-white/5 bg-[#0B0B0B] pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <h2 className="font-serif text-4xl tracking-widest text-[#D4AF37]">Marshal</h2>
              <p className="max-w-md text-sm leading-loose tracking-wide text-white/40">
                A private patisserie dedicated to the intersection of contemporary art and classical French technique.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Navigation</h3>
                <ul className="space-y-4">
                  {[
                    { name: "Cake", path: "/products" },
                    { name: "Story", path: "/about" },
                    { name: "Contact", path: "/contact" },
                    { name: "Gallery", path: "/gallery" }
                  ].map((item) => (
                    <li key={item.name}>
                      <Link 
                        to={item.path} 
                        className="font-serif text-lg text-white/70 hover:text-[#D4AF37] transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
                <div className="flex flex-col gap-4">
                  <a href="#" className="text-xs text-[#D4AF37] hover:underline transition-all">Instagram</a>
                  <a href="#" className="text-xs text-[#D4AF37] hover:underline transition-all">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 text-center">
             <p className="text-[9px] text-white/20 uppercase tracking-[0.5em]">© 2026 Marshal Pâtisserie</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Gallery;