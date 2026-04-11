// import React from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom'; // Required for footer links
// import { Send, GraduationCap } from 'lucide-react';

// const StudentForm = ({ loading = false }) => {
//   const fadeInUp = {
//     initial: { opacity: 0, y: 20 },
//     whileInView: { opacity: 1, y: 0 },
//     viewport: { once: true },
//     transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
//   };

//   // The locked message for your brand
//   const lockedAmbition = "I have long admired the precision of Marshal Pâtisserie and I am deeply interested in learning the art of luxury baking from your brand. I am submitting this inquiry to request private mentorship.";

//   return (
//     <div className="bg-[#0A0A0A] min-h-screen flex flex-col">
//       {/* --- FORM SECTION --- */}
//       <div className="flex-grow py-24 px-6 flex items-center justify-center">
//         <motion.div 
//           className="max-w-2xl w-full bg-white/[0.02] border border-white/10 p-8 md:p-16 rounded-sm shadow-2xl"
//           {...fadeInUp}
//         >
//           {/* Header */}
//           <div className="text-center mb-12">
//             <GraduationCap className="text-[#D4AF37] w-10 h-10 mx-auto mb-6 stroke-[1px]" />
//             <h2 className="text-3xl md:text-4xl font-serif text-white mb-4 tracking-tight">
//               Masterclass <span className="italic text-[#D4AF37]">Inquiry</span>
//             </h2>
//             <p className="text-white/40 text-sm uppercase tracking-[0.2em]">
//               Apply for private mentorship in French Pâtisserie
//             </p>
//           </div>

//           {/* FormBold Integration */}
//           <form 
//             action="https://formbold.com/s/6ljEQ" 
//             method="POST" 
//             className="space-y-8"
//           >
//             <div className="grid md:grid-cols-2 gap-8">
//               {/* First Name */}
//               <div className="space-y-2">
//                 <label className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">First Name</label>
//                 <input 
//                   type="text" 
//                   name="first_name" 
//                   required
//                   className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/10"
//                   placeholder="Jean"
//                 />
//               </div>

//               {/* Last Name */}
//               <div className="space-y-2">
//                 <label className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Last Name</label>
//                 <input 
//                   type="text" 
//                   name="last_name" 
//                   required
//                   className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/10"
//                   placeholder="Dupont"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div className="space-y-2">
//               <label className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Email Address</label>
//               <input 
//                 type="email" 
//                 name="email" 
//                 required
//                 className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/10"
//                 placeholder="artistry@example.com"
//               />
//             </div>

//             {/* Message / Interest - LOCKED SECTION */}
//             <div className="space-y-2">
//               <label className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Your Ambition</label>
//               <textarea 
//                 name="ambition" 
//                 rows="4"
//                 readOnly 
//                 defaultValue={lockedAmbition} 
//                 className="w-full bg-white/[0.05] border border-white/10 p-4 text-white/60 focus:outline-none cursor-not-allowed resize-none font-light text-sm italic"
//               />
//               <p className="text-[9px] text-[#D4AF37]/50 uppercase tracking-widest mt-1">This statement is a brand requirement for all applicants.</p>
//             </div>

//             {/* Submit Button */}
//             <div className="pt-6">
//               <button 
//                 type="submit"
//                 className="w-full group flex items-center justify-center gap-3 bg-[#D4AF37] text-black py-5 rounded-full font-bold uppercase text-[11px] tracking-[0.3em] hover:bg-white transition-all duration-500"
//               >
//                 Submit Application
//                 <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//               </button>
//             </div>
//           </form>

//           <p className="mt-8 text-center text-[10px] text-white/20 uppercase tracking-[0.2em]">
//             All applications are reviewed manually by our Creative Director.
//           </p>
//         </motion.div>
//       </div>

//       {/* --- INTEGRATED FOOTER --- */}
//       {!loading && (
//         <footer className="relative border-t border-white/5 bg-[#0B0B0B] pt-32 pb-12">
//           <div className="mx-auto max-w-7xl px-6">
//             <div className="grid gap-16 lg:grid-cols-2">
//               <div className="space-y-8">
//                 <h2 className="font-serif text-4xl tracking-widest text-[#D4AF37]"> MARSHAL PÂTISSERIE</h2>
//                 <p className="max-w-md text-sm leading-loose tracking-wide text-white/40">
//                   A private patisserie dedicated to the intersection of contemporary art and classical French technique.
//                 </p>
//               </div>
//               <div className="grid grid-cols-2 gap-8">
//                 <div className="space-y-6">
//                   <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Navigation</h3>
//                   <ul className="space-y-4">
//                     {[
//                       { name: "Cake", path: "/products" },
//                       { name: "Story", path: "/about" },
//                       { name: "Contact", path: "/contact" },
//                       { name: "Gallery", path: "/gallery" }
//                     ].map((item) => (
//                       <li key={item.name}>
//                         <Link 
//                           to={item.path} 
//                           className="font-serif text-lg text-white/70 hover:text-[#D4AF37] transition-colors"
//                         >
//                           {item.name}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//                 <div className="space-y-6">
//                   <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/20">Social</h3>
//                   <div className="flex flex-col gap-4">
//                     <a href="#" className="text-xs text-[#D4AF37] hover:underline transition-all">Instagram</a>
//                     <a href="#" className="text-xs text-[#D4AF37] hover:underline transition-all">LinkedIn</a>
//                   </div>
//                 </div>
//               </div>
//             </div>
      
//             {/* --- ADDED CREATOR CREDIT SECTION --- */}
//             <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
//               <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
//                 © {new Date().getFullYear()}  MARSHAL PÂTISSERIE
//               </p>
//               <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">
//                 DESIGNED & ENGINEERED BY <span className="text-[#D4AF37]">MARSHAL</span>
//               </p>
//             </div>
//           </div>
//         </footer>
//       )}
//     </div>
//   );
// };

// export default StudentForm;





import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Send, GraduationCap } from 'lucide-react';

const StudentForm = ({ loading = false }) => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const lockedAmbition = "I have long admired the precision of Marshal Pâtisserie and I am deeply interested in learning the art of luxury baking from your brand. I am submitting this inquiry to request private mentorship.";

  return (
    <div className="bg-[#0A0A0A] min-h-screen flex flex-col selection:bg-[#D4AF37] selection:text-black">
      {/* --- FORM SECTION --- */}
      <div className="flex-grow py-16 md:py-24 px-4 md:px-6 flex items-center justify-center">
        <motion.div 
          className="max-w-2xl w-full bg-white/[0.02] border border-white/10 p-6 md:p-16 rounded-sm shadow-2xl"
          {...fadeInUp}
        >
          {/* Header */}
          <div className="text-center mb-10 md:mb-12">
            <GraduationCap className="text-[#D4AF37] w-8 h-8 md:w-10 md:h-10 mx-auto mb-4 md:mb-6 stroke-[1px]" />
            <h2 className="text-2xl md:text-4xl font-serif text-white mb-3 md:mb-4 tracking-tight">
              Masterclass <span className="italic text-[#D4AF37]">Inquiry</span>
            </h2>
            <p className="text-white/40 text-[9px] md:text-xs uppercase tracking-[0.2em]">
              Apply for private mentorship in French Pâtisserie
            </p>
          </div>

          {/* FormBold Integration */}
          <form 
            action="https://formbold.com/s/6ljEQ" 
            method="POST" 
            className="space-y-6 md:space-y-8"
          >
            {/* Grid stacks on mobile (cols-1) and splits on tablets+ (md:cols-2) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* First Name */}
              <div className="space-y-2">
                <label className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">First Name</label>
                <input 
                  type="text" 
                  name="first_name" 
                  required
                  className="w-full bg-transparent border-b border-white/10 py-2 md:py-3 text-sm md:text-base text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/5"
                  placeholder="Jean"
                />
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Last Name</label>
                <input 
                  type="text" 
                  name="last_name" 
                  required
                  className="w-full bg-transparent border-b border-white/10 py-2 md:py-3 text-sm md:text-base text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/5"
                  placeholder="Dupont"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Email Address</label>
              <input 
                type="email" 
                name="email" 
                required
                className="w-full bg-transparent border-b border-white/10 py-2 md:py-3 text-sm md:text-base text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/5"
                placeholder="artistry@example.com"
              />
            </div>

            {/* Message / Interest - LOCKED SECTION */}
            <div className="space-y-2">
              <label className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Your Ambition</label>
              <textarea 
                name="ambition" 
                rows="5"
                readOnly 
                defaultValue={lockedAmbition} 
                className="w-full bg-white/[0.04] border border-white/10 p-4 text-white/50 focus:outline-none cursor-not-allowed resize-none font-light text-xs md:text-sm italic leading-relaxed"
              />
              <p className="text-[8px] md:text-[9px] text-[#D4AF37]/50 uppercase tracking-widest mt-2">This statement is a brand requirement for all applicants.</p>
            </div>

            {/* Submit Button */}
            <div className="pt-4 md:pt-6">
              <button 
                type="submit"
                className="w-full group flex items-center justify-center gap-3 bg-[#D4AF37] text-black py-4 md:py-5 rounded-full font-bold uppercase text-[10px] md:text-[11px] tracking-[0.3em] hover:bg-white transition-all duration-500 shadow-xl"
              >
                Submit Application
                <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-[8px] md:text-[10px] text-white/20 uppercase tracking-[0.2em]">
            All applications are reviewed manually by our Creative Director.
          </p>
        </motion.div>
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
                    {[{ name: "Cake", path: "/products" }, { name: "Story", path: "/about" }, { name: "Contact", path: "/contact" }, { name: "Gallery", path: "/gallery" }].map((item) => (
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
                  <div className="flex flex-col gap-3 md:gap-4">
                    <a href="#" className="text-[11px] md:text-xs text-[#D4AF37] hover:underline">Instagram</a>
                    <a href="#" className="text-[11px] md:text-xs text-[#D4AF37] hover:underline">LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 md:mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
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

export default StudentForm;
