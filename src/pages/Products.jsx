// // import React from 'react';
// // import { Link } from 'react-router-dom'; // Added for Footer Navigation
// // import { motion } from 'framer-motion';
// // import { ArrowRight, Crown, Star, ShieldCheck } from 'lucide-react';

// // // --- CONSTANTS & UTILS ---
// // const WHATSAPP_NUMBER = "2347018075711";

// // const getWhatsAppURL = (message) => {
// //   return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
// // };

// // const products = [
// //   {
// //     id: 1,
// //     title: "The Grand Commission: Wedding Artistry",
// //     category: "Haute Couture",
// //     description: "Architectural tiers meeting classical French floristry. A centerpiece designed for Lagos' most prestigious celebrations.",
// //     price: "From ₦750,000",
// //     image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1200", 
// //     featured: true,
// //     badge: "Most Requested"
// //   },
// //   {
// //     id: 2,
// //     title: "Executive Patisserie Masterclass",
// //     category: "Elite Mentorship",
// //     description: "A 48-hour intensive dive into the science of tempering and sugar artistry for the professional aspirant.",
// //     price: "₦350,000",
// //     image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200",
// //     featured: false,
// //     badge: "Limited Entry"
// //   },
// //   {
// //     id: 3,
// //     title: "The Noir Collection: Gala Series",
// //     category: "Signature Series",
// //     description: "Hand-painted truffles and gilded macarons curated for corporate boardrooms and private galleries.",
// //     price: "Invitation Only",
// //     image: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=1200", 
// //     featured: false,
// //   },
// //   {
// //     id: 4,
// //     title: "Architectural Sugar Sculptures",
// //     category: "Bespoke Sculpting",
// //     description: "Gravity-defying edible installations designed to mirror the structural elegance of modern luxury homes.",
// //     price: "Custom Quote",
// //     image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=1200",
// //     featured: true,
// //   }
// // ];

// // // --- SUB-COMPONENT: PRODUCT CARD ---
// // const ProductCard = ({ item, index }) => {
// //   const contactMessage = `Hello Marshal Pâtisserie, I am interested in inquiring about "${item.title}". Please provide more details.`;

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 30 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true }}
// //       transition={{ duration: 0.8, delay: index * 0.1 }}
// //       className={`group relative overflow-hidden bg-[#0F0F0F] rounded-sm border border-white/5 ${
// //         item.featured ? 'md:col-span-2' : 'col-span-1'
// //       }`}
// //     >
// //       <div className="relative h-[500px] w-full overflow-hidden">
// //         <motion.img
// //           whileHover={{ scale: 1.1 }}
// //           transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
// //           src={item.image}
// //           alt={item.title}
// //           className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000"
// //         />
// //         <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
// //       </div>

// //       {item.badge && (
// //         <div className="absolute top-6 left-6 z-20">
// //           <span className="flex items-center gap-2 bg-[#D4AF37] text-black text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 shadow-xl">
// //             <Star size={10} fill="currentColor" /> {item.badge}
// //           </span>
// //         </div>
// //       )}

// //       <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-12">
// //         <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold">
// //           {item.category}
// //         </span>
        
// //         <h3 className="text-3xl md:text-4xl font-serif text-white mb-4 leading-tight">
// //           {item.title}
// //         </h3>

// //         <div className="max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-700 ease-in-out overflow-hidden">
// //           <p className="text-white/50 font-light text-sm md:text-base leading-relaxed mb-6 max-w-md">
// //             {item.description}
// //           </p>
// //         </div>

// //         <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-2">
// //           <span className="text-white font-serif italic text-sm tracking-widest">
// //             {item.price}
// //           </span>
// //           <a
// //             href={getWhatsAppURL(contactMessage)}
// //             target="_blank"
// //             rel="noopener noreferrer"
// //             className="flex items-center gap-3 text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:text-[#D4AF37] transition-colors group/btn"
// //           >
// //             Request Consultation 
// //             <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
// //           </a>
// //         </div>
// //       </div>

// //       <div className="absolute inset-0 border border-transparent group-hover:border-[#D4AF37]/20 transition-colors pointer-events-none" />
// //     </motion.div>
// //   );
// // };

// // // --- MAIN PAGE COMPONENT ---
// // const Products = () => {
// //   const globalInquiryMsg = "Hello Marshal Pâtisserie, I would like to speak with your Creative Director regarding a custom project.";

// //   return (
// //     <div className="bg-[#0A0A0A] text-white min-h-screen">
      
// //       {/* 1. Cinematic Intro */}
// //       <section className="pt-40 pb-20 px-6 max-w-5xl mx-auto text-center">
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 1 }}
// //         >
// //           <div className="flex justify-center items-center gap-4 mb-8">
// //             <div className="h-[1px] w-12 bg-[#D4AF37]/40" />
// //             <Crown className="text-[#D4AF37] w-6 h-6 stroke-[1px]" />
// //             <div className="h-[1px] w-12 bg-[#D4AF37]/40" />
// //           </div>
// //           <h1 className="text-5xl md:text-7xl font-serif mb-8 tracking-tight">
// //             Couture <span className="italic text-[#D4AF37]">Collections</span>
// //           </h1>
// //           <p className="text-white/40 font-light leading-relaxed max-w-2xl mx-auto text-sm md:text-lg">
// //             An uncompromising pursuit of perfection. Every creation at Marshal Pâtisserie is a custom-commissioned masterpiece, engineered for the most discerning palates in Lagos and beyond.
// //           </p>
// //         </motion.div>
// //       </section>

// //       {/* 2. Bento Grid Section */}
// //       <section className="px-6 pb-32 max-w-7xl mx-auto">
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //           {products.map((item, index) => (
// //             <ProductCard key={item.id} item={item} index={index} />
// //           ))}
// //         </div>
// //       </section>

// //       {/* 3. Conversion Footer CTA */}
// //       <section className="py-40 border-t border-white/5 bg-white/[0.01] relative overflow-hidden">
// //         <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
        
// //         <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.95 }}
// //             whileInView={{ opacity: 1, scale: 1 }}
// //             transition={{ duration: 1 }}
// //           >
// //             <h2 className="text-4xl md:text-6xl font-serif mb-8">
// //               Work With <span className="italic text-[#D4AF37]">The Atelier.</span>
// //             </h2>
// //             <p className="text-white/40 font-light mb-12 max-w-xl mx-auto">
// //               We accept a limited number of commissions per month to maintain our standard of excellence. Secure your date via a private consultation.
// //             </p>
// //             <a
// //               href={getWhatsAppURL(globalInquiryMsg)}
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               className="inline-flex items-center gap-5 bg-[#D4AF37] text-black px-14 py-6 rounded-full font-bold uppercase text-[11px] tracking-[0.4em] hover:bg-white transition-all duration-500 shadow-2xl"
// //             >
// //               Start Your Inquiry
// //               <ArrowRight size={18} />
// //             </a>
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* 4. FOOTER INTEGRATION */}
// //       <footer className="relative border-t border-white/5 bg-[#0B0B0B] pt-32 pb-12">
// //         <div className="mx-auto max-w-7xl px-6">
// //           <div className="grid gap-16 lg:grid-cols-2">
// //             <div className="space-y-8">
// //               <h2 className="font-serif text-4xl tracking-widest text-[#D4AF37]">MARSHAL PÂTISSERIE</h2>
// //               <p className="max-w-md text-sm leading-loose tracking-wide text-white/40 font-light">
// //                 A private maison dedicated to the intersection of contemporary art and classical French pastry technique.
// //               </p>
// //             </div>
// //             <div className="grid grid-cols-2 gap-8">
// //               <div className="space-y-6">
// //                 <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Navigation</h3>
// //                 <ul className="space-y-4">
// //                   {[
// //                     { name: "Cakes", path: "/products" },
// //                     { name: "Our Story", path: "/about" },
// //                     { name: "Contact", path: "/contact" },
// //                     { name: "Gallery", path: "/gallery" }
// //                   ].map((item) => (
// //                     <li key={item.name}>
// //                       <Link to={item.path} className="font-serif text-lg text-white/70 hover:text-[#D4AF37] transition-colors">
// //                         {item.name}
// //                       </Link>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //               <div className="space-y-6">
// //                 <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
// //                 <div className="flex flex-col gap-4">
// //                   <a href="#" className="text-xs text-[#D4AF37] hover:underline">Instagram</a>
// //                   <a href="#" className="text-xs text-[#D4AF37] hover:underline">LinkedIn</a>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //           <div className="mt-24 border-t border-white/5 pt-8 text-center text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">
// //             © {new Date().getFullYear()} Marshal Pâtisserie.
// //           </div>
// //         </div>
// //       </footer>

// //       {/* Floating Luxury Action Button */}
// //       <motion.a
// //         href={getWhatsAppURL("Inquiry from the Collections page.")}
// //         target="_blank"
// //         rel="noopener noreferrer"
// //         initial={{ opacity: 0, scale: 0 }}
// //         animate={{ opacity: 1, scale: 1 }}
// //         whileHover={{ scale: 1.1 }}
// //         className="fixed bottom-10 right-10 z-50 bg-[#D4AF37] text-black p-5 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-all"
// //       >
// //         <ShieldCheck size={24} />
// //       </motion.a>

// //     </div>
// //   );
// // };

// // export default Products;












// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { ArrowRight, Crown, Star, ShieldCheck } from 'lucide-react';

// const WHATSAPP_NUMBER = "2347018075711";
// const getWhatsAppURL = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// const products = [
//   {
//     id: 1,
//     title: "The Grand Commission: Wedding Artistry",
//     category: "Haute Couture",
//     description: "Architectural tiers meeting classical French floristry. A centerpiece designed for Lagos' most prestigious celebrations.",
//     price: "From ₦750,000",
//     image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1200", 
//     featured: true,
//     badge: "Most Requested"
//   },
//   {
//     id: 2,
//     title: "Executive Masterclass",
//     category: "Elite Mentorship",
//     description: "A 48-hour intensive dive into the science of tempering and sugar artistry for the professional aspirant.",
//     price: "₦350,000",
//     image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200",
//     featured: false,
//     badge: "Limited Entry"
//   },
//   {
//     id: 3,
//     title: "The Noir Collection",
//     category: "Signature Series",
//     description: "Hand-painted truffles and gilded macarons curated for corporate boardrooms and private galleries.",
//     price: "Invitation Only",
//     image: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=1200", 
//     featured: false,
//   },
//   {
//     id: 4,
//     title: "Sugar Sculptures",
//     category: "Bespoke Sculpting",
//     description: "Gravity-defying edible installations designed to mirror the structural elegance of modern luxury homes.",
//     price: "Custom Quote",
//     image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=1200",
//     featured: true,
//   }
// ];

// const ProductCard = ({ item, index }) => {
//   const contactMessage = `Hello Marshal Pâtisserie, I am interested in inquiring about "${item.title}".`;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.8, delay: index * 0.1 }}
//       className={`group relative overflow-hidden bg-[#0F0F0F] rounded-sm border border-white/5 
//         ${item.featured ? 'lg:col-span-2' : 'col-span-1'}`} 
//     >
//       {/* Dynamic height: shorter on mobile, tall on desktop */}
//       <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
//         <motion.img
//           whileHover={{ scale: 1.05 }}
//           src={item.image}
//           alt={item.title}
//           className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent opacity-90" />
//       </div>

//       {item.badge && (
//         <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
//           <span className="flex items-center gap-2 bg-[#D4AF37] text-black text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 md:px-3 md:py-1">
//             <Star size={10} fill="currentColor" /> {item.badge}
//           </span>
//         </div>
//       )}

//       <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-12">
//         <span className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.4em] mb-2 md:mb-4 block font-bold">
//           {item.category}
//         </span>
        
//         <h3 className="text-2xl md:text-4xl font-serif text-white mb-3 leading-tight">
//           {item.title}
//         </h3>

//         {/* Improved Hover Reveal for Touch Devices */}
//         <div className="hidden md:block max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-700 ease-in-out overflow-hidden">
//           <p className="text-white/50 font-light text-sm md:text-base leading-relaxed mb-6 max-w-md">
//             {item.description}
//           </p>
//         </div>
        
//         {/* Mobile-only description (always visible but shorter) */}
//         <p className="md:hidden text-white/50 text-xs mb-4 line-clamp-2">
//           {item.description}
//         </p>

//         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-white/10 pt-4 md:pt-6 mt-2 gap-4">
//           <span className="text-white font-serif italic text-sm tracking-widest">
//             {item.price}
//           </span>
//           <a
//             href={getWhatsAppURL(contactMessage)}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center gap-3 text-[#D4AF37] md:text-white text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold hover:text-[#D4AF37] transition-colors group/btn"
//           >
//             Inquire <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
//           </a>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// const Products = () => {
//   return (
//     <div className="bg-[#0A0A0A] text-white min-h-screen selection:bg-[#D4AF37] selection:text-black">
      
//       {/* 1. Cinematic Intro - Scaled for Mobile */}
//       <section className="pt-32 pb-12 md:pt-40 md:pb-20 px-6 max-w-5xl mx-auto text-center">
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
//           <div className="flex justify-center items-center gap-3 md:gap-4 mb-6 md:mb-8">
//             <div className="h-[1px] w-8 md:w-12 bg-[#D4AF37]/40" />
//             <Crown className="text-[#D4AF37] w-5 h-5 md:w-6 md:h-6 stroke-[1px]" />
//             <div className="h-[1px] w-8 md:w-12 bg-[#D4AF37]/40" />
//           </div>
//           <h1 className="text-4xl md:text-7xl font-serif mb-6 md:mb-8 tracking-tight leading-tight">
//             Couture <span className="italic text-[#D4AF37]">Collections</span>
//           </h1>
//           <p className="text-white/40 font-light leading-relaxed max-w-2xl mx-auto text-xs md:text-lg">
//             Every creation is a custom-commissioned masterpiece, engineered for the most discerning palates in Lagos.
//           </p>
//         </motion.div>
//       </section>

//       {/* 2. Bento Grid Section - Responsive Columns */}
//       <section className="px-4 md:px-6 pb-20 md:pb-32 max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//           {products.map((item, index) => (
//             <ProductCard key={item.id} item={item} index={index} />
//           ))}
//         </div>
//       </section>

//       {/* 3. Conversion Footer - Scaled for Mobile */}
//       <section className="py-24 md:py-40 border-t border-white/5 bg-white/[0.01] relative overflow-hidden">
//         <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
//           <h2 className="text-3xl md:text-6xl font-serif mb-6 md:mb-8">
//             Work With <span className="italic text-[#D4AF37]">The Atelier.</span>
//           </h2>
//           <a
//             href={getWhatsAppURL("General Inquiry")}
//             className="inline-flex items-center gap-4 bg-[#D4AF37] text-black px-8 py-4 md:px-14 md:py-6 rounded-full font-bold uppercase text-[9px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] hover:bg-white transition-all duration-500 shadow-2xl"
//           >
//             Start Inquiry <ArrowRight size={16} />
//           </a>
//         </div>
//       </section>

//       {/* 4. FOOTER - Responsive Grid */}
//       <footer className="border-t border-white/5 bg-[#0B0B0B] pt-20 md:pt-32 pb-12">
//         <div className="mx-auto max-w-7xl px-6">
//           <div className="grid gap-12 lg:grid-cols-2">
//             <div className="space-y-6 md:space-y-8">
//               <h2 className="font-serif text-2xl md:text-4xl tracking-widest text-[#D4AF37]">MARSHAL PÂTISSERIE</h2>
//               <p className="max-w-md text-xs md:text-sm leading-loose text-white/40 font-light uppercase tracking-widest">
//                 Designed & Engineered by Marshal
//               </p>
//             </div>
//             <div className="grid grid-cols-2 gap-8">
//               <div className="space-y-4 md:space-y-6">
//                 <h3 className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Navigation</h3>
//                 <ul className="space-y-2 md:space-y-4">
//                   {[{ name: "Cakes", path: "/products" }, { name: "Our Story", path: "/about" },  { name: "Contact", path: "/contact" }, { name: "Gallery", path: "/gallery" }].map((item) => (
//                     <li key={item.name}>
//                       <Link to={item.path} className="font-serif text-base md:text-lg text-white/70 hover:text-[#D4AF37] transition-colors">
//                         {item.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//               <div className="space-y-4 md:space-y-6">
//                 <h3 className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
//                 <div className="flex flex-col gap-2 md:gap-4 text-xs text-[#D4AF37]">
//                   <a href="#" className="hover:underline">Instagram</a>
//                   <a href="#" className="hover:underline">LinkedIn</a>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="mt-20 border-t border-white/5 pt-8 text-center text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-white/20">
//             © {new Date().getFullYear()} Marshal Pâtisserie.
//           </div>
//         </div>
//       </footer>

//       {/* Floating Action Button - Smaller on Mobile */}
//       <motion.a
//         href={getWhatsAppURL("Floating Inquiry")}
//         className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 bg-[#D4AF37] text-black p-4 md:p-5 rounded-full shadow-2xl"
//       >
//         <ShieldCheck size={20} md:size={24} />
//       </motion.a>
//     </div>
//   );
// };

// export default Products;







import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Crown, Star, ShieldCheck } from 'lucide-react';

const WHATSAPP_NUMBER = "2347018075711";
const getWhatsAppURL = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const products = [
  {
    id: 1,
    title: "The Grand Commission: Wedding Artistry",
    category: "Haute Couture",
    description: "Architectural tiers meeting classical French floristry. A centerpiece designed for Lagos' most prestigious celebrations.",
    price: "From ₦750,000",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1200", 
    featured: true,
    badge: "Most Requested"
  },
  {
    id: 2,
    title: "Executive Masterclass",
    category: "Elite Mentorship",
    description: "A 48-hour intensive dive into the science of tempering and sugar artistry for the professional aspirant.",
    price: "₦350,000",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200",
    featured: false,
    badge: "Limited Entry"
  },
  {
    id: 3,
    title: "The Noir Collection",
    category: "Signature Series",
    description: "Hand-painted truffles and gilded macarons curated for corporate boardrooms and private galleries.",
    price: "Invitation Only",
    image: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=1200", 
    featured: false,
  },
  {
    id: 4,
    title: "Sugar Sculptures",
    category: "Bespoke Sculpting",
    description: "Gravity-defying edible installations designed to mirror the structural elegance of modern luxury homes.",
    price: "Custom Quote",
    image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?q=80&w=1200",
    featured: true,
  }
];

const ProductCard = ({ item, index }) => {
  const contactMessage = `Hello Marshal Pâtisserie, I am interested in inquiring about "${item.title}".`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`group relative overflow-hidden bg-[#0F0F0F] rounded-sm border border-white/5 
        ${item.featured ? 'lg:col-span-2' : 'col-span-1'}`} 
    >
      <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent opacity-90" />
      </div>

      {item.badge && (
        <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
          <span className="flex items-center gap-2 bg-[#D4AF37] text-black text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 md:px-3 md:py-1 shadow-xl">
            <Star size={10} fill="currentColor" /> {item.badge}
          </span>
        </div>
      )}

      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-12">
        <span className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.4em] mb-2 md:mb-4 block font-bold">
          {item.category}
        </span>
        
        <h3 className="text-2xl md:text-4xl font-serif text-white mb-3 leading-tight">
          {item.title}
        </h3>

        {/* Hover Reveal for Desktop */}
        <div className="hidden md:block max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-700 ease-in-out overflow-hidden">
          <p className="text-white/50 font-light text-sm md:text-base leading-relaxed mb-6 max-w-md">
            {item.description}
          </p>
        </div>
        
        {/* Mobile-only Static Description */}
        <p className="md:hidden text-white/50 text-[11px] mb-4 line-clamp-2 leading-relaxed font-light">
          {item.description}
        </p>

        <div className="flex flex-row items-center justify-between border-t border-white/10 pt-4 md:pt-6 mt-2">
          <span className="text-white font-serif italic text-xs md:text-sm tracking-widest">
            {item.price}
          </span>
          <a
            href={getWhatsAppURL(contactMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#D4AF37] md:text-white text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold hover:text-[#D4AF37] transition-colors group/btn"
          >
            Inquire <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Products = () => {
  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen selection:bg-[#D4AF37] selection:text-black">
      
      {/* 1. Cinematic Intro */}
      <section className="pt-32 pb-12 md:pt-48 md:pb-24 px-6 max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
          <div className="flex justify-center items-center gap-3 md:gap-4 mb-6 md:mb-8">
            <div className="h-[1px] w-8 md:w-12 bg-[#D4AF37]/40" />
            <Crown className="text-[#D4AF37] w-5 h-5 md:w-6 md:h-6 stroke-[1px]" />
            <div className="h-[1px] w-8 md:w-12 bg-[#D4AF37]/40" />
          </div>
          <h1 className="text-4xl md:text-7xl font-serif mb-6 md:mb-8 tracking-tight leading-tight">
            Couture <span className="italic text-[#D4AF37]">Collections</span>
          </h1>
          <p className="text-white/40 font-light leading-relaxed max-w-2xl mx-auto text-xs md:text-lg uppercase tracking-widest">
            Every creation is a custom-commissioned masterpiece.
          </p>
        </motion.div>
      </section>

      {/* 2. Bento Grid */}
      <section className="px-4 md:px-8 pb-24 md:pb-40 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {products.map((item, index) => (
            <ProductCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </section>

      {/* 3. Conversion Footer */}
      <section className="py-24 md:py-48 border-t border-white/5 bg-white/[0.01] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-6xl font-serif mb-8 md:mb-12">
            Work With <span className="italic text-[#D4AF37]">The Atelier.</span>
          </h2>
          <a
            href={getWhatsAppURL("General Inquiry from Collections Page")}
            className="inline-flex items-center gap-4 bg-[#D4AF37] text-black px-10 py-5 md:px-16 md:py-7 rounded-full font-bold uppercase text-[9px] md:text-[11px] tracking-[0.4em] hover:bg-white transition-all duration-500 shadow-2xl"
          >
            Start Inquiry <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer className="border-t border-white/5 bg-[#0B0B0B] pt-20 md:pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div className="space-y-6 md:space-y-8">
              <h2 className="font-serif text-2xl md:text-4xl tracking-widest text-[#D4AF37]">MARSHAL PÂTISSERIE</h2>
              <p className="max-w-sm text-[10px] md:text-xs leading-loose text-white/30 font-light uppercase tracking-[0.2em]">
                A private maison dedicated to contemporary art and French technique.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Navigation</h3>
                <ul className="space-y-3 md:space-y-4">
                  {[{ name: "Cakes", path: "/products" }, { name: "Story", path: "/about" }, { name: "Contact", path: "/contact" }, { name: "Gallery", path: "/gallery" }].map((item) => (
                    <li key={item.name}>
                      <Link to={item.path} className="font-serif text-base md:text-lg text-white/70 hover:text-[#D4AF37] transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
                <div className="flex flex-col gap-3 md:gap-4 text-[11px] md:text-xs text-[#D4AF37] font-medium">
                  <a href="#" className="hover:tracking-widest transition-all">Instagram</a>
                  <a href="#" className="hover:tracking-widest transition-all">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 border-t border-white/5 pt-8 text-center text-[8px] md:text-[10px] uppercase tracking-[0.3em] text-white/10">
            © {new Date().getFullYear()} Marshal Pâtisserie — Designed by Marshal
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.a
        href={getWhatsAppURL("Priority Inquiry")}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 bg-[#D4AF37] text-black p-4 md:p-5 rounded-full shadow-2xl"
      >
        <ShieldCheck size={20} />
      </motion.a>
    </div>
  );
};

export default Products;
