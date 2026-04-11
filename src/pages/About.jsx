// import React from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import { Award, ShieldCheck, Crown, ArrowRight } from 'lucide-react';

// const About = ({ loading = false }) => {
//   const fadeInUp = {
//     initial: { opacity: 0, y: 30 },
//     whileInView: { opacity: 1, y: 0 },
//     viewport: { once: true },
//     transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
//   };

//   const whatsappLink = "https://wa.me/2347018075711?text=I%20would%20like%20to%20inquire%20about%20a%20private%20commission%20with%20Marshal%20Pâtisserie.";

//   return (
//     <div className="bg-[#0A0A0A] text-white selection:bg-[#D4AF37] selection:text-black min-h-screen flex flex-col">
      
//       <div className="flex-grow">
//         {/* --- HERO SECTION --- */}
//         <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
//           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1612203985729-7072695438d3?q=80&w=2000')] bg-cover bg-center opacity-20 grayscale" />
//           <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
          
//           <motion.div 
//             className="relative z-10 max-w-4xl text-center"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1.2 }}
//           >
//             <span className="text-[#D4AF37] tracking-[0.5em] uppercase text-[10px] mb-6 block font-bold">
//               Est. 2024
//             </span>
//             <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
//               A Private <span className="italic text-[#D4AF37]">Atelier</span> of <br /> Culinary Excellence.
//             </h1>
//             <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mx-auto">
//               Marshal Pâtisserie is not a bakery; it is a luxury maison where classical French technique meets an uncompromising vision of modern artistry.
//             </p>
//           </motion.div>
//         </section>

//         {/* --- BRAND PHILOSOPHY --- */}
//         {/* --- BRAND PHILOSOPHY --- */}
// <section className="py-32 px-6 max-w-7xl mx-auto">
//   <div className="grid lg:grid-cols-2 gap-20 items-center">
//     <motion.div {...fadeInUp} className="space-y-8">
//       <h2 className="text-[11px] uppercase tracking-[0.4em] text-[#D4AF37] font-bold">The Philosophy</h2>
//       <h3 className="text-4xl md:text-5xl font-serif leading-snug">
//         Where Precision <br /> Meets <span className="italic">Proportion.</span>
//       </h3>
//       <p className="text-white/50 leading-loose">
//         Our process is an obsession with the finite. From the humidity-controlled tempering of rare chocolate to the hand-applied 24k gold leaf, every creation at Marshal Pâtisserie is composed with the rigor of a fine art gallery. 
//       </p>
//       <p className="text-white/50 leading-loose border-l border-[#D4AF37]/30 pl-6 italic font-serif text-lg">
//         We merge a disciplined heritage of pastry arts with an audacious pursuit of perfection, creating an experience that is as much a status symbol as it is a culinary delight.
//       </p>
//     </motion.div>
    
//     <motion.div 
//       {...fadeInUp} 
//       className="relative aspect-[4/5] bg-zinc-900 border border-white/10 overflow-hidden rounded-sm group"
//     >
//       {/* Updated Image Link and Overlay Logic */}
//       <img 
//         src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1000" 
//         alt="Masterpiece Detail" 
//         className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out" 
//       />
//       {/* Aesthetic Overlay Border */}
//       <div className="absolute inset-0 border-[20px] border-black/20 pointer-events-none" />
//     </motion.div>
//   </div>
// </section>

//         {/* --- EXCLUSIVITY CTA --- */}
//         <section className="py-40 px-6 text-center">
//           <motion.div {...fadeInUp} className="max-w-3xl mx-auto space-y-12">
//             <div className="inline-block border border-[#D4AF37]/30 px-6 py-2 rounded-full mb-4">
//               <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.4em] font-bold">By Appointment Only</span>
//             </div>
//             <h2 className="text-4xl md:text-6xl font-serif leading-tight text-white">
//               For Those Who <br /> Understand <span className="italic text-[#D4AF37]">True Luxury.</span>
//             </h2>
//             <div className="pt-10">
//               <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 bg-[#D4AF37] text-black px-12 py-5 rounded-full font-bold uppercase text-xs tracking-[0.2em] hover:bg-white transition-all duration-500 group">
//                 Request a Consultation
//                 <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
//               </a>
//             </div>
//           </motion.div>
//         </section>
//       </div>

//       {/* --- INTEGRATED FOOTER --- */}
// {!loading && (
//   <footer className="relative border-t border-white/5 bg-[#0B0B0B] pt-32 pb-12">
//     <div className="mx-auto max-w-7xl px-6">
//       <div className="grid gap-16 lg:grid-cols-2">
//         <div className="space-y-8">
//           <h2 className="font-serif text-4xl tracking-widest text-[#D4AF37]"> MARSHAL PÂTISSERIE</h2>
//           <p className="max-w-md text-sm leading-loose tracking-wide text-white/40">
//             A private patisserie dedicated to the intersection of contemporary art and classical French technique.
//           </p>
//         </div>
//         <div className="grid grid-cols-2 gap-8">
//           <div className="space-y-6">
//             <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Navigation</h3>
//             <ul className="space-y-4">
//               {[
//                 { name: "Cake", path: "/products" },
//                 { name: "Story", path: "/about" },
//                 { name: "Contact", path: "/contact" },
//                 { name: "Gallery", path: "/gallery" }
//               ].map((item) => (
//                 <li key={item.name}>
//                   <Link 
//                     to={item.path} 
//                     className="font-serif text-lg text-white/70 hover:text-[#D4AF37] transition-colors"
//                   >
//                     {item.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div className="space-y-6">
//             <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
//             <div className="flex flex-col gap-4">
//               <a href="#" className="text-xs text-[#D4AF37] hover:underline transition-all">Instagram</a>
//               <a href="#" className="text-xs text-[#D4AF37] hover:underline transition-all">LinkedIn</a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* --- ADDED CREATOR CREDIT SECTION --- */}
//       <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
//         <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
//           © {new Date().getFullYear()}  MARSHAL PÂTISSERIE
//         </p>
//         <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">
//           DESIGNED & ENGINEERED BY <span className="text-[#D4AF37]">MARSHAL</span>
//         </p>
//       </div>
//     </div>
//   </footer>
// )}
//     </div>
//   );
// };

// export default About;


import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, Crown, ArrowRight } from 'lucide-react';

const About = ({ loading = false }) => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const whatsappLink = "https://wa.me/2347018075711?text=I%20would%20like%20to%20inquire%20about%20a%20private%20commission%20with%20Marshal%20Pâtisserie.";

  return (
    <div className="bg-[#0A0A0A] text-white selection:bg-[#D4AF37] selection:text-black min-h-screen flex flex-col">
      
      <div className="flex-grow">
        {/* --- HERO SECTION --- */}
        <section className="relative min-h-[80vh] md:min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1612203985729-7072695438d3?q=80&w=2000')] bg-cover bg-center opacity-20 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
          
          <motion.div 
            className="relative z-10 max-w-4xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <span className="text-[#D4AF37] tracking-[0.4em] md:tracking-[0.5em] uppercase text-[9px] md:text-[10px] mb-6 block font-bold">
             Why Marshal Pâtisserie ?
            </span>
            <h1 className="text-4xl md:text-7xl font-serif mb-6 md:mb-8 leading-tight">
              A Private <span className="italic text-[#D4AF37]">Atelier</span> of <br className="hidden md:block" /> Culinary Excellence.
            </h1>
            <p className="text-base md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mx-auto">
              Marshal Pâtisserie is not a bakery; it is a luxury maison where classical French technique meets an uncompromising vision of modern artistry.
            </p>
          </motion.div>
        </section>

        {/* --- BRAND PHILOSOPHY --- */}
        <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto">
          {/* Changed to grid-cols-1 for mobile, lg:grid-cols-2 for desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <motion.div {...fadeInUp} className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <h2 className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-[#D4AF37] font-bold">The Philosophy</h2>
              <h3 className="text-3xl md:text-5xl font-serif leading-snug">
                Where Precision <br /> Meets <span className="italic">Proportion.</span>
              </h3>
              <p className="text-white/50 text-sm md:text-base leading-loose">
                Our process is an obsession with the finite. From the humidity-controlled tempering of rare chocolate to the hand-applied 24k gold leaf, every creation at Marshal Pâtisserie is composed with the rigor of a fine art gallery. 
              </p>
              <p className="text-white/50 leading-loose border-l border-[#D4AF37]/30 pl-6 italic font-serif text-base md:text-lg">
                We merge a disciplined heritage of pastry arts with an audacious pursuit of perfection, creating an experience that is as much a status symbol as it is a culinary delight.
              </p>
            </motion.div>
            
            <motion.div 
              {...fadeInUp} 
              className="relative aspect-square md:aspect-[4/5] bg-zinc-900 border border-white/10 overflow-hidden rounded-sm group order-1 lg:order-2"
            >
              <img 
                src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1000" 
                alt="Masterpiece Detail" 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out" 
              />
              <div className="absolute inset-0 border-[10px] md:border-[20px] border-black/20 pointer-events-none" />
            </motion.div>
          </div>
        </section>

        {/* --- EXCLUSIVITY CTA --- */}
        <section className="py-24 md:py-40 px-6 text-center">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto space-y-8 md:space-y-12">
            <div className="inline-block border border-[#D4AF37]/30 px-5 py-2 rounded-full mb-4">
              <span className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold">By Appointment Only</span>
            </div>
            <h2 className="text-3xl md:text-6xl font-serif leading-tight text-white">
              For Those Who <br /> Understand <span className="italic text-[#D4AF37]">True Luxury.</span>
            </h2>
            <div className="pt-6 md:pt-10">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 bg-[#D4AF37] text-black px-8 py-4 md:px-12 md:py-5 rounded-full font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] hover:bg-white transition-all duration-500 group">
                Request a Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </motion.div>
        </section>
      </div>

      {/* --- INTEGRATED FOOTER --- */}
      {!loading && (
        <footer className="relative border-t border-white/5 bg-[#0B0B0B] pt-20 md:pt-32 pb-12">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="space-y-6 md:space-y-8">
                <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-[#D4AF37]"> MARSHAL PÂTISSERIE</h2>
                <p className="max-w-md text-xs md:text-sm leading-loose tracking-wide text-white/40">
                  A private patisserie dedicated to the intersection of contemporary art and classical French technique.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4 md:space-y-6">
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
                          className="font-serif text-base md:text-lg text-white/70 hover:text-[#D4AF37] transition-colors"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4 md:space-y-6">
                  <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
                  <div className="flex flex-col gap-3 md:gap-4">
                    <a href="#" className="text-[11px] md:text-xs text-[#D4AF37] hover:underline">Instagram</a>
                    <a href="#" className="text-[11px] md:text-xs text-[#D4AF37] hover:underline">LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-20 md:mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/20">
                © {new Date().getFullYear()} MARSHAL PÂTISSERIE
              </p>
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">
                DESIGNED & ENGINEERED BY <span className="text-[#D4AF37]">MARSHAL</span>
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default About;
