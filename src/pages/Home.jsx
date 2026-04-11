// import { motion, useScroll, useTransform } from "framer-motion";
// import { Link } from "react-router-dom";

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.15,
//       delayChildren: 0.1,
//     },
//   },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 24 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// const cardData = [
//   {
//     title: "Bespoke Artistry",
//     description:
//       "Tailored handcrafted cakes designed to your exquisite taste, color palette, and event narratives.",
//   },
//   {
//     title: "Premium Lagos Delivery",
//     description:
//       "Same-day white-glove delivery across the city, with packaged elegance and guaranteed freshness.",
//   },
//   {
//     title: "Professional Masterclasses",
//     description:
//       "Learn from French-trained pastry chefs in curated sessions that elevate your baking craft.",
//   },
// ];

// const testimonials = [
//   {
//     quote: "LuxeBake transformed our wedding into a masterpiece. The attention to detail was unparalleled.",
//     name: "Mrs. Adebayo, Lekki Phase 1",
//   },
//   {
//     quote: "Their masterclasses are a game-changer. I learned techniques I never thought possible.",
//     name: "Mr. Okafor, Victoria Island",
//   },
//   {
//     quote: "The flavors are exquisite, and the presentation is always stunning. Highly recommend!",
//     name: "Ms. Ibrahim, Ikoyi",
//   },
// ];

// const Home = () => {
//   const { scrollY } = useScroll();
//   const y = useTransform(scrollY, [0, 500], [0, -50]);

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-[#080808] via-[#0c0c0c] to-[#101010] text-white">
//       <section className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 py-14">
//         <motion.div
//           className="grid gap-10 lg:grid-cols-2 items-center"
//           variants={staggerContainer}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.3 }}
//         >
//           <motion.div variants={fadeUp}>
//             <div className="rounded-2xl border border-white/10 bg-white/6 backdrop-blur-2xl p-8 shadow-luxury">
//               <motion.h1
//                 className="font-heading text-4xl md:text-5xl xl:text-6xl leading-tight tracking-tight text-white"
//                 variants={fadeUp}
//               >
//                 Mastering the Art of Patisserie in Lagos
//               </motion.h1>
//               <motion.p
//                 className="mt-5 max-w-xl text-sm md:text-base text-gray-300"
//                 variants={fadeUp}
//               >
//                 Experience a refined luxury bakery studio focused on flavor precision, visual drama, and cultural excellence. Every creation is a piece of edible couture.
//               </motion.p>

//               <motion.div
//                 className="mt-8 flex flex-wrap gap-4"
//                 variants={fadeUp}
//               >
//                 <Link
//                   to="/products"
//                   className="rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#d8b84c] px-6 py-3 text-sm font-semibold text-black shadow-soft transition hover:shadow-[0_0_20px_rgba(212,175,55,0.55)]"
//                 >
//                   Order a Signature Cake
//                 </Link>
//                 <Link
//                   to="/about"
//                   className="rounded-2xl border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:text-black hover:bg-gradient-to-r from-[#D4AF37] to-[#c0a33f] transition"
//                 >
//                   Discover Our Story
//                 </Link>
//                 <a
//                   href="https://wa.me/234XXXXXXXXXX?text=Hello!%20I%20am%20interested%20in%20your%20luxury%20cakes/classes."
//                   target="_blank"
//                   rel="noreferrer"
//                   className="rounded-2xl bg-gradient-to-r from-[#00C853] via-[#00E676] to-[#D4AF37] px-6 py-3 text-sm font-semibold text-black shadow-soft transition hover:shadow-[0_0_20px_rgba(0,200,83,0.45)]"
//                 >
//                   WhatsApp Us
//                 </a>
//               </motion.div>
//             </div>
//           </motion.div>

//           <motion.div
//             className="flex items-center justify-center"
//             variants={fadeUp}
//           >
//             <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-white/8 p-4 shadow-luxury backdrop-blur-2xl">
//               <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.18),_transparent)] pointer-events-none" />
//               <motion.img
//                 src="https://images.unsplash.com/photo-1622628371015-8b18f5f70a3a?auto=format&fit=crop&w=900&q=80"
//                 alt="Luxurious cake artistry"
//                 className="relative h-72 w-full rounded-2xl object-cover"
//                 loading="lazy"
//                 style={{ y }}
//               />
//               <div className="absolute inset-x-6 bottom-6 rounded-xl border border-white/20 bg-black/30 p-3 backdrop-blur-lg">
//                 <p className="text-xs uppercase tracking-wider text-gray-100">Limited Edition</p>
//                 <h3 className="mt-1 text-lg font-heading text-white">Lagos Royal Celebration Cake</h3>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>
//       </section>

//       <section className="bg-secondary/40 border-t border-white/10 py-14">
//         <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true, amount: 0.3 }}
//           >
//             <motion.h2 className="font-heading text-3xl md:text-4xl" variants={fadeUp}>
//               Why Choose Us
//             </motion.h2>
//             <motion.p className="mt-3 max-w-2xl text-gray-300" variants={fadeUp}>
//               Our dedication to quality, expertise in luxury catering, and tailored customer experience is what sets us apart.
//             </motion.p>

//             <motion.div className="mt-8 grid gap-6 md:grid-cols-3" variants={staggerContainer}>
//               {cardData.map((card) => (
//                 <motion.article
//                   key={card.title}
//                   variants={fadeUp}
//                   className="rounded-2xl border border-white/15 bg-white/5 p-6 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-luxury"
//                 >
//                   <h3 className="font-heading text-xl text-white">{card.title}</h3>
//                   <p className="mt-3 text-sm text-gray-300">{card.description}</p>
//                 </motion.article>
//               ))}
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="py-14">
//         <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true, amount: 0.3 }}
//           >
//             <motion.h2 className="font-heading text-3xl md:text-4xl" variants={fadeUp}>
//               What Our Clients Say
//             </motion.h2>
//             <motion.div className="mt-8 overflow-hidden" variants={fadeUp}>
//               <motion.div
//                 className="flex gap-6"
//                 animate={{ x: ["0%", "-50%"] }}
//                 transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
//                 style={{ width: `${testimonials.length * 2 * 320}px` }} // approximate width for seamless
//               >
//                 {[...testimonials, ...testimonials].map((testimonial, index) => (
//                   <article
//                     key={index}
//                     className="flex-shrink-0 w-80 rounded-2xl border border-white/15 bg-white/5 p-6 shadow-soft backdrop-blur-xl"
//                   >
//                     <p className="text-sm text-gray-300 italic">"{testimonial.quote}"</p>
//                     <p className="mt-4 text-accent font-semibold">{testimonial.name}</p>
//                   </article>
//                 ))}
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;



// import React, { useState, useEffect } from 'react';
// import { motion, useScroll, useTransform } from 'framer-motion';

// const featureCards = [
//   {
//     title: 'Bespoke Artistry',
//     description: 'Custom couture cakes sculpted to your vision, blending modern luxury with classic French technique.',
//   },
//   {
//     title: 'White-Glove Delivery',
//     description: 'Lekki Phase 1 private delivery with in-home setup and ceremonial presentation on Ivory platters.',
//   },
//   {
//     title: 'Private Masterclasses',
//     description: 'Intimate sessions with our pastry director in a Victoria Island salon, with limited yearly enrollment.',
//   },
// ];

// const testimonials = [
//   {
//     quote: '"An unforgettable epicurean experience. The design and taste are peerless in Lagos."',
//     name: 'Chimamanda, Victoria Island',
//   },
//   {
//     quote: '"Every cake arrived as an artwork. The delivery team is impeccable, we felt VIP service all the way."',
//     name: 'Alex, Ikoyi',
//   },
//   {
//     quote: '"From pastries to masterclasses, this is a luxury label in patisserie form. Essential for any high-society event."',
//     name: 'Victoria, Lekki Phase 1',
//   },
// ];

// const Home = () => {
//   const [isLoaded, setIsLoaded] = useState(false);
//   const { scrollY } = useScroll();
//   const heroY = useTransform(scrollY, [0, 500], [0, -50]);
//   const cardY = useTransform(scrollY, [0, 300], [0, -20]);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoaded(true), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   if (!isLoaded) {
//     return (
//       <motion.div
//         initial={{ opacity: 1 }}
//         animate={{ opacity: 0 }}
//         transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
//         className="fixed inset-0 z-50 flex items-center justify-center bg-black"
//       >
//         <motion.h1
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//           className="text-6xl font-serif font-bold text-[#D4AF37]"
//         >
//           Bespoke
//         </motion.h1>
//       </motion.div>
//     );
//   }

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-[#121212] text-white">
//       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523987355537-4ecb4b63f89a?auto=format&fit=crop&w=1800&q=90')] bg-cover bg-center opacity-30" />
//       <div className="absolute inset-0 bg-black/75" />
//       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498607608486-5f7786f5a6af?auto=format&fit=crop&w=1200&q=100')] bg-repeat opacity-10 mix-blend-overlay" style={{ backgroundSize: '500px 500px' }} />

//       <main className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-28 md:px-12">
//         <section className="rounded-3xl border border-white/10 bg-[#1e1e1e] p-10 shadow-[0_10px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
//           <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
//             <motion.div
//               initial={{ opacity: 0, y: 25 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
//             >
//               <h1 className="text-4xl font-serif font-black tracking-wide text-[#D4AF37] md:text-6xl">
//                 The Private Patisserie of Lekki Phase 1
//               </h1>
//               <p className="mt-6 max-w-xl text-base text-gray-300 md:text-lg">
//                 A sanctuary for dark, moody gold-leaf cakes and tailored culinary narratives. Access is by invitation only.
//               </p>
//               <button className="mt-8 inline-flex cursor-pointer items-center rounded-xl border border-[#D4AF37] bg-white/5 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-[#F8ECCE] transition hover:bg-[#D4AF37]/20 hover:text-white">
//                 Request an Invitation
//               </button>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
//               className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl"
//             >
//               <motion.img
//                 src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=90"
//                 alt="Gold leaf moody cake"
//                 className="h-80 w-full rounded-xl object-cover"
//                 loading="lazy"
//                 style={{ y: heroY }}
//               />
//               <div className="absolute inset-0 rounded-xl bg-black/50" />
//               <div className="absolute bottom-6 left-6 text-white">
//                 <p className="text-xs uppercase tracking-widest text-gray-300">Limited Release</p>
//                 <p className="mt-1 text-2xl font-semibold">Noir Gold Gateau</p>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         <section className="mt-20">
//           <motion.div
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.25 }}
//             transition={{ staggerChildren: 0.2 }}
//             className="space-y-6"
//           >
//             <motion.h2
//               variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
//               transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//               className="text-center text-3xl font-semibold text-[#F5E5B8] md:text-4xl"
//             >
//               Signature Experiences
//             </motion.h2>
//             <motion.p
//               variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
//               transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//               className="mx-auto max-w-2xl text-center text-gray-300"
//             >
//               Every offering is curated for connoisseurs. Discover craftsmanship, delivery, and learning at a new echelon of indulgence.
//             </motion.p>
//           </motion.div>

//           <div className="mt-10 grid gap-6 md:grid-cols-3">
//             {featureCards.map((feature, index) => (
//               <motion.article
//                 key={feature.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
//                 className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
//                 style={{ y: cardY }}
//               >
//                 <div className="absolute inset-0 rounded-2xl bg-black/30" />
//                 <h3 className="relative z-10 text-xl font-serif font-bold text-[#D4AF37]">{feature.title}</h3>
//                 <p className="relative z-10 mt-3 text-sm text-gray-200">{feature.description}</p>
//               </motion.article>
//             ))}
//           </div>
//         </section>

//         <section className="mt-20">
//           <motion.h2
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//             className="text-center text-3xl font-semibold text-[#F5E5B8] md:text-4xl"
//           >
//             The Registry
//           </motion.h2>
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
//             className="mx-auto mt-4 max-w-2xl text-center text-gray-300"
//           >
//             We maintain an exclusive registry, accepting only a limited number of bespoke commissions each month. This ensures unparalleled quality and personalized attention for our discerning clientele in Lekki and Ikoyi.
//           </motion.p>
//         </section>

//         <section className="mt-20">
//           <motion.h2
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//             className="text-center text-3xl font-semibold text-[#F5E5B8] md:text-4xl"
//           >
//             Elite Testimonials
//           </motion.h2>
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
//             className="mx-auto mt-4 max-w-2xl text-center text-gray-300"
//           >
//             Voices from Victoria Island and Ikoyi emphasizing our private luxury standard.
//           </motion.p>

//           <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
//             <motion.div
//               className="flex w-max gap-4"
//               animate={{ x: ['0%', '-50%'] }}
//               transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
//             >
//               {[...testimonials, ...testimonials].map((testimonial, index) => (
//                 <motion.article
//                   key={`${testimonial.name}-${index}`}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
//                   className="w-80 flex-shrink-0 rounded-2xl border border-white/15 bg-white/10 p-6 shadow-[0_5px_25px_rgba(0,0,0,0.45)] backdrop-blur-xl"
//                 >
//                   <p className="text-sm italic text-gray-100">{testimonial.quote}</p>
//                   <p className="mt-4 font-semibold text-[#D4AF37]">{testimonial.name}</p>
//                 </motion.article>
//               ))}
//             </motion.div>
//           </div>
//         </section>

//         <section className="mt-20 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//             className="space-y-4"
//           >
//             <h3 className="text-2xl font-serif text-[#D4AF37]">Commission a Masterpiece</h3>
//             <p className="text-gray-300">Begin your bespoke journey with a private consultation.</p>
//             <div className="flex justify-center gap-4">
//               <a
//                 href="https://wa.me/2347018075711?text=Hello!%20I%20am%20interested%20in%20commissioning%20a%20masterpiece."
//                 target="_blank"
//                 rel="noreferrer"
//                 className="rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#c0a33f]"
//               >
//                 Request a Private Consultation
//               </a>
//             </div>
//           </motion.div>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default Home;


import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- Animation Variants ---
const ultraSmooth = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: ultraSmooth } 
  }
};

const textReveal = {
  hidden: { y: "100%" },
  visible: { 
    y: 0, 
    transition: { duration: 1, ease: ultraSmooth } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

// --- Components ---

const CustomCursor = () => {
  const mouseX = useSpring(0, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div 
      className="pointer-events-none fixed inset-0 z-[999] hidden lg:block"
      style={{ x: mouseX, y: mouseY }}
    >
      <div className="h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/20 blur-xl" />
    </motion.div>
  );
};

const Loader = ({ setFinished }) => (
  <motion.div 
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0B]"
  >
    <div className="overflow-hidden">
      <motion.h1 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        // THIS LINE IS CRITICAL:
        onAnimationComplete={() => setTimeout(() => setFinished(false), 500)} 
        className="font-serif text-5xl tracking-[0.2em] text-[#D4AF37] md:text-7xl"
      >
       Marshal Developed this
      </motion.h1>
    </div>
  </motion.div>
);

const Home = () => {
  const [loading, setLoading] = useState(true);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const bgY = useTransform(scrollY, [0, 1000], [0, 200]);
  const heroTextY = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-[#F5E5B8] selection:bg-[#D4AF37] selection:text-black">
      <CustomCursor />
      
      {/* Film Grain Texture Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[60] opacity-[0.03] mix-blend-screen bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Stop_Sign_Grainy_Texture.png')]" />

      <AnimatePresence>
        {loading ? (
          <Loader setFinished={setLoading} />
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            
            {/* --- HERO SECTION --- */}
            <header className="relative flex h-screen items-center justify-center overflow-hidden px-6">
              <motion.div 
                style={{ y: bgY }}
                className="absolute inset-0 z-0 scale-110 opacity-40 grayscale-[0.5]"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B] via-transparent to-[#0B0B0B]" />
                <img 
                  src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1920&q=100" 
                  className="h-full w-full object-cover"
                  alt="Atmospheric Patisserie"
                />
              </motion.div>

              <motion.div style={{ y: heroTextY }} className="relative z-10 text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.5 }}
                  className="mb-6 inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-4 py-1 text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]"
                >
                  Private Clientele Only
                </motion.div>
                
                <div className="overflow-hidden">
                  <motion.h1 
                    variants={textReveal} initial="hidden" animate="visible"
                    className="font-serif text-6xl leading-[1.1] md:text-8xl lg:text-9xl"
                  >
                    The Art of <br /> <span className="italic text-[#D4AF37]">Indulgence</span>
                  </motion.h1>
                </div>

                <motion.p 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
                  className="mx-auto mt-8 max-w-lg text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base"
                >
                  A sanctuary for dark gold-leaf couture cakes and tailored culinary narratives. 
                  Experience patisserie at the edge of contemporary art.
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
                  className="mt-12 flex flex-col items-center justify-center gap-6 md:flex-row"
                >
                  <button className="group relative overflow-hidden rounded-full border border-[#D4AF37] bg-[#D4AF37] px-10 py-4 text-[11px] font-bold uppercase tracking-widest text-black transition-all hover:bg-transparent hover:text-[#D4AF37]">
                    <span className="relative z-10">Request Invitation</span>
                    <motion.div className="absolute inset-0 z-0 bg-white opacity-0 transition-opacity group-hover:opacity-20" />
                  </button>
                </motion.div>
              </motion.div>

              {/* Scroll Indicator */}
              <motion.div 
                animate={{ y: [0, 10, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 h-12 w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent" 
              />
            </header>

            {/* --- SIGNATURE EXPERIENCE (Cards) --- */}
            <section className="relative z-10 bg-[#0B0B0B] py-32">
              <div className="mx-auto max-w-7xl px-6">
                <motion.div 
                  variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="grid gap-12 md:grid-cols-3"
                >
                  {[
                    { title: "Couture Design", desc: "Sculpted edible art tailored to your event's specific visual narrative.", img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=80" },
                    { title: "Ivory Delivery", desc: "White-glove logistical excellence ensuring freshness and ceremonial setup.", img: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=800&q=80" },
                    { title: "The Salon", desc: "Intimate masterclasses held in our private Victoria Island studio.", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80" }
                  ].map((item, i) => (
                    <motion.article 
                      key={i} variants={fadeUp}
                      whileHover={{ y: -15 }}
                      className="group relative cursor-none"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden rounded-sm grayscale transition-all duration-700 group-hover:grayscale-0">
                        <motion.img 
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 1.5, ease: ultraSmooth }}
                          src={item.img} 
                          className="h-full w-full object-cover" 
                        />
                        <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:opacity-20" />
                      </div>
                      <div className="mt-8 border-l border-[#D4AF37]/30 pl-6">
                        <h3 className="font-serif text-2xl text-[#D4AF37]">{item.title}</h3>
                        <p className="mt-2 text-xs font-light leading-relaxed text-white/50">{item.desc}</p>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* --- TESTIMONIAL CAROUSEL --- */}
            <section className="overflow-hidden bg-[#0D0D0D] py-32">
               <div className="mb-20 text-center">
                  <h2 className="font-serif text-4xl tracking-tight text-[#D4AF37]">Voices of the Registry</h2>
               </div>
               <motion.div 
                  className="flex gap-8 px-4"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
               >
                  {[1, 2, 3, 4, 5, 6].map((_, i) => (
                    <div key={i} className="relative w-[400px] shrink-0 rounded-sm border border-white/5 bg-white/5 p-12 backdrop-blur-3xl">
                      <span className="absolute left-6 top-6 font-serif text-6xl opacity-10 text-[#D4AF37]">“</span>
                      <p className="relative z-10 text-sm italic leading-loose text-white/70">
                        "The Noir Gold Gateau wasn't just a cake; it was the centerpiece of our evening. The precision of the gold leaf work is something I've only seen in high jewelry."
                      </p>
                      <div className="mt-8 h-[1px] w-12 bg-[#D4AF37]/40" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]">Lekki Phase 1 Clientele</p>
                    </div>
                  ))}
               </motion.div>
            </section>

            {/* --- FINAL CTA --- */}
            {/* --- FINAL CTA --- */}
            

       {/* --- FINAL CTA --- */}
            <section className="relative flex flex-col items-center justify-center py-40 text-center">
               <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08),_transparent_70%)]" />
               <motion.div 
                 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                 className="relative z-10"
               >
                 <h2 className="font-serif text-5xl md:text-7xl">Become Part of <br/> the <span className="text-[#D4AF37] italic">Legacy</span></h2>
                 <p className="mt-6 text-white/40">Limited availability for 2026 commissions.</p>
                 <motion.a
                    href="https://wa.me/2347018075711?text=Hello!%20I%20am%20interested%20in%20commissioning%20a%20luxury%20masterpiece."
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-12 inline-block rounded-full border border-white/20 px-12 py-5 text-[10px] font-bold uppercase tracking-[0.5em] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    Inquire Now
                  </motion.a>
               </motion.div>
            </section>

          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FANCY FOOTER --- */}
      {!loading && (
        <footer className="relative border-t border-white/5 bg-[#0B0B0B] pt-32 pb-12">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-16 lg:grid-cols-2">
              <div className="space-y-8">
                <h2 className="font-serif text-4xl tracking-widest text-[#D4AF37]"> MARSHAL PÂTISSERIE</h2>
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
      
            {/* --- ADDED CREATOR CREDIT SECTION --- */}
            <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
                © {new Date().getFullYear()}  MARSHAL PÂTISSERIE
              </p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">
                DESIGNED & ENGINEERED BY <span className="text-[#D4AF37]">MARSHAL</span>
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Home;
