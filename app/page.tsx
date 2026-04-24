'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Top-down plate images for the infinite footer slider
const PLATES = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800",
  "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=800",
  "https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=800",
];

export default function Page() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Initial Load Sequence
      gsap.fromTo('.hero-layer .hero-animate', 
        { opacity: 0, y: 100, filter: 'blur(20px)', skewY: 10, scale: 1.1 }, 
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)', 
          skewY: 0, 
          scale: 1,
          duration: 2.5, 
          stagger: 0.2, 
          ease: 'expo.out' 
        }
      );

      // Ken Burns Effect for Hero BG
      gsap.to('.hero-bg', {
        scale: 1.1,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        }
      });

      tl.to('.hero-layer', { 
        clipPath: 'inset(0% 50% 0% 50%)', 
        opacity: 0, 
        duration: 15, 
        ease: 'power4.inOut' 
      }, 5)
      .to('.hero-bg', { 
        scale: 1.2, 
        opacity: 0, 
        duration: 20, 
        ease: 'power2.inOut' 
      }, 0);

      tl.set('.pitch-layer', { display: 'flex' }, 18);
      
      tl.fromTo('.pitch-problem', 
         { opacity: 0, y: 60, scale: 0.95 }, 
         { opacity: 1, y: 0, scale: 1, duration: 5 }, 18)
        .to('.pitch-problem', { opacity: 0, filter: 'blur(20px)', scale: 1.05, duration: 5 }, 36);

      tl.fromTo('.pitch-image',
         { opacity: 0, scale: 1.1, filter: 'grayscale(100%)' },
         { opacity: 1, scale: 1, filter: 'grayscale(0%)', duration: 15, ease: 'power1.inOut' }, 20);

      tl.fromTo('.sol-header', { opacity: 0 }, { opacity: 1, duration: 4 }, 40)
        .fromTo('.sol-col-1', { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 6, ease: 'power3.out' }, 40)
        .fromTo('.sol-col-2', { opacity: 0, y: 150 }, { opacity: 1, y: 0, duration: 6, ease: 'power3.out' }, 41)
        .fromTo('.sol-col-3', { opacity: 0, y: 200 }, { opacity: 1, y: 0, duration: 6, ease: 'power3.out' }, 42);

      tl.to(['.sol-col-1', '.sol-col-2', '.sol-col-3', '.sol-header', '.pitch-image'], { opacity: 0, y: -50, stagger: 0.1, duration: 4 }, 52);
      
      tl.set('.gallery-layer', { display: 'flex' }, 55);
      tl.fromTo('.gallery-label-top', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 4 }, 56);
      
      tl.fromTo('.gallery-item-1', { opacity: 0, scale: 0.95, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 10, ease: 'power2.out' }, 56)
        .fromTo('.gallery-item-2', { opacity: 0, scale: 0.95, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 10, ease: 'power2.out' }, 58)
        .fromTo('.gallery-item-3', { opacity: 0, scale: 0.95, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 10, ease: 'power2.out' }, 60);

      tl.to('.gallery-layer', { opacity: 0, scale: 1.05, duration: 8, ease: 'power2.in' }, 75);

      tl.to('.world-container', {
        clipPath: 'circle(0% at 50% 50%)',
        duration: 12,
        ease: 'power3.inOut' 
      }, 83);

      tl.fromTo('.cta-form-container',
        { scale: 0.95, opacity: 0, rotateX: 5 },
        { scale: 1, opacity: 1, rotateX: 0, duration: 8, ease: 'power2.out' }, 90);

    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative bg-[#161513] text-[#252422]">
      
      {/* SVG Filters */}
      <svg className="fixed w-0 h-0 pointer-events-none" style={{ visibility: 'hidden' }}>
        <defs>
          <filter id="hero-distort">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" id="hero-distort-scale" />
          </filter>
          <filter id="morph-distort">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" id="morph-distort-scale" />
          </filter>
        </defs>
      </svg>

      {/* =======================
          1000VH TIMELINE SECTION
          ======================= */}
      <div ref={containerRef} className="relative h-[1000vh] w-full bg-[#161513]">
        <div className="sticky top-0 h-screen w-full overflow-hidden perspective-[1000px] bg-[#EBE6DF]">
          
          {/* WORLD CONTAINER */}
          <div className="absolute inset-0 world-container bg-[#EBE6DF] pt-10 origin-center z-10 w-full h-full">
            
            {/* ACT 1: THE DEEP FRAME */}
            <div className="absolute inset-0 hero-layer flex items-center justify-center overflow-hidden z-10" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
              <div className="absolute inset-0 opacity-20 hero-bg mt-10">
                <Image 
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2500"
                  alt="Flour texture"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="relative z-10 text-center flex flex-col items-center justify-center w-full px-8 leading-[0.9] tracking-tighter uppercase pt-10">
                <div className="hero-animate font-mono text-sm md:text-base tracking-widest uppercase mb-8 border border-[#252422] px-6 py-2 bg-[#EBE6DF] text-[#161513] shadow-[4px_4px_0_0_#9F4F3B]">
                  The Daily Knead
                </div>
                <h1 className="hero-animate font-sans font-black text-[10vw] whitespace-nowrap text-[#161513]">Bred for</h1>
                <h1 className="hero-animate font-serif italic font-semibold text-[14vw] whitespace-nowrap text-[#9F4F3B]">Obsession.</h1>
              </div>
            </div>

            {/* ACT 2 & 3: PITCH MORPH & PORTAL */}
            <div className="absolute inset-0 pitch-layer hidden z-20 pt-10">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-[50vw] h-[60vh] pitch-image will-change-transform">
                  <Image src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000" alt="Feature Feast" fill className="object-cover rounded-none" unoptimized />
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center pitch-problem pointer-events-none mix-blend-multiply">
                <h2 className="font-sans font-bold text-[6vw] uppercase text-center max-w-[80vw] leading-none text-[#252422]">
                  Tired of pretentious<br/>tiny portions.
                </h2>
              </div>

              <div className="absolute inset-0 p-12 pitch-solution pointer-events-none flex flex-col justify-between">
                <div className="w-full flex justify-between uppercase font-mono text-xs tracking-widest border-b border-[#252422]/20 pb-4 sol-header bg-[#EBE6DF]/80 mt-8">
                  <span>The Daily Knead</span>
                  <span>Declaration of Intent</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full border-t border-[#252422]/20 pt-8 mt-auto bg-[#EBE6DF]/90 z-10">
                  <div className="sol-col-1">
                    <h3 className="font-bold font-sans text-xl mb-4 uppercase">1 / Massive Plates</h3>
                    <p className="font-serif text-lg leading-relaxed mix-blend-multiply">We serve food meant to be eaten, not stared at through a magnifying glass. Real appetites only.</p>
                  </div>
                  <div className="sol-col-2">
                    <h3 className="font-bold font-sans text-xl mb-4 uppercase">2 / Butter-Heavy</h3>
                    <p className="font-serif text-lg leading-relaxed mix-blend-multiply">A commitment to the holy trinity of culinary satisfaction: butter, salt, and heat.</p>
                  </div>
                  <div className="sol-col-3">
                    <h3 className="font-bold font-sans text-xl mb-4 uppercase">3 / Judgment-Free</h3>
                    <p className="font-serif text-lg leading-relaxed mix-blend-multiply">No dress code. No snobbery. Just aggressive hospitality and uncompromising flavor.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ACT 3: STRUCTURED GALLERY */}
            <div className="absolute inset-0 gallery-layer hidden z-20 p-12 flex flex-col justify-center bg-[#EBE6DF]">
              <div className="w-full flex justify-between uppercase font-mono text-xs tracking-widest border-b border-[#252422]/20 pb-4 mb-8 gallery-label-top">
                <span>Menu Overview</span>
                <span>The Essentials</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full h-[65vh]">
                {/* Large Image */}
                <div className="col-span-1 md:col-span-7 relative h-full group overflow-hidden border border-[#252422] gallery-item-1 bg-[#161513]">
                  <Image src="https://images.unsplash.com/photo-1544025162-811c75cce87b?q=80&w=1200" alt="Wood fired feature" fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
                  <div className="absolute bottom-8 left-8 text-[#EBE6DF] font-sans z-10 drop-shadow-md">
                    <p className="font-mono text-xs tracking-widest uppercase mb-2 opacity-90">01 / The Char</p>
                    <h3 className="font-bold text-3xl uppercase">Wood Fired Proteins</h3>
                  </div>
                </div>
                {/* Two Stacked Images */}
                <div className="col-span-1 md:col-span-5 flex flex-col gap-8 h-full">
                  <div className="relative flex-1 group overflow-hidden border border-[#252422] gallery-item-2 bg-[#161513]">
                    <Image src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800" alt="Pasta feature" fill className="object-cover transition-transform duration-1000 group-hover:scale-105" unoptimized />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
                    <div className="absolute bottom-6 left-6 text-[#EBE6DF] font-sans z-10 drop-shadow-md">
                      <p className="font-mono text-[10px] tracking-widest uppercase mb-2 opacity-90">02 / The Dough</p>
                      <h3 className="font-bold text-xl uppercase">Hand-Pulled Pasta</h3>
                    </div>
                  </div>
                  <div className="relative flex-1 group overflow-hidden border border-[#252422] gallery-item-3 bg-[#161513]">
                    <Image src="https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=800" alt="Steak feature" fill className="object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0" unoptimized />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-700"></div>
                    <div className="absolute bottom-6 left-6 text-[#EBE6DF] font-sans z-10 drop-shadow-md">
                      <p className="font-mono text-[10px] tracking-widest uppercase mb-2 opacity-90">03 / The Cut</p>
                      <h3 className="font-bold text-xl uppercase">Dry-Aged Cuts</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* ACT 4: THE IMPLOSION FORM */}
          <div className="absolute inset-0 flex items-center justify-center z-0 pt-[50px] bg-[#161513]">
            <div className="relative cta-form-container pointer-events-auto bg-[#EBE6DF] p-10 border border-[#484542] w-[90%] max-w-[700px] shadow-[8px_8px_0_0_#9F4F3B]">
              <h2 className="font-sans font-bold uppercase text-3xl mb-8 border-b border-[#252422] pb-4 flex justify-between items-end">
                <span>Secure a Table</span>
                <span className="font-mono text-sm tracking-widest hidden md:block opacity-60">REGISTRY // A1</span>
              </h2>
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col relative group">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#252422]/60 absolute -top-4">Guest Name</label>
                  <input type="text" className="bg-transparent border-b border-[#252422] py-2 font-serif text-xl focus:outline-none focus:border-[#9F4F3B] transition-colors rounded-none w-full" placeholder="John Doe" />
                </div>
                
                <div className="grid grid-cols-2 gap-8 mt-4">
                  <div className="flex flex-col relative">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#252422]/60 absolute -top-4">Date</label>
                    <input type="date" className="bg-transparent border-b border-[#252422] py-2 font-sans font-medium focus:outline-none focus:border-[#9F4F3B] transition-colors rounded-none w-full" />
                  </div>
                  <div className="flex flex-col relative">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#252422]/60 absolute -top-4">Time</label>
                    <input type="time" className="bg-transparent border-b border-[#252422] py-2 font-sans font-medium focus:outline-none focus:border-[#9F4F3B] transition-colors rounded-none w-full" />
                  </div>
                </div>
                
                <div className="flex flex-col relative mt-4">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#252422]/60 absolute -top-4">Party Size</label>
                  <select className="bg-transparent border-b border-[#252422] py-2 font-serif text-xl focus:outline-none focus:border-[#9F4F3B] transition-colors rounded-none w-full appearance-none">
                    <option>Table for 2</option>
                    <option>Table for 4</option>
                    <option>Table for 6</option>
                    <option>Buyout (8+)</option>
                  </select>
                </div>

                <button className="mt-8 relative bg-[#9F4F3B] text-[#EBE6DF] px-8 py-4 font-sans font-bold uppercase tracking-widest hover:bg-[#252422] transition-colors rounded-none border border-[#252422] active:translate-y-1">
                  Confirm Reservation
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* =======================
          RADIAL PLATE SLIDER FOOTER (100VH)
          ======================= */}
      <footer className="relative h-screen w-full bg-[#161513] overflow-hidden flex items-center justify-center selection:bg-[#EBE6DF] selection:text-[#161513]">
        
        {/* The Sliding Plates Track */}
        <div className="absolute inset-0 flex items-center pointer-events-none z-0">
          <div className="flex animate-slide-left w-max">
            {/* Array Map 1 */}
            <div className="flex gap-16 px-8 items-center">
              {PLATES.map((src, i) => (
                <div key={`plate-a-${i}`} className="relative w-[20vw] h-[20vw] min-w-[250px] min-h-[250px] rounded-full overflow-hidden shadow-2xl shrink-0">
                  <Image src={src} alt="Plate top down" fill className="object-cover" unoptimized />
                </div>
              ))}
            </div>
            {/* Array Map 2 (to ensure seamless loop) */}
            <div className="flex gap-16 px-8 items-center">
              {PLATES.map((src, i) => (
                <div key={`plate-b-${i}`} className="relative w-[20vw] h-[20vw] min-w-[250px] min-h-[250px] rounded-full overflow-hidden shadow-2xl shrink-0">
                  <Image src={src} alt="Plate top down loop" fill className="object-cover" unoptimized />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Monolithic Text Overwriting Plates */}
        <h1 className="relative z-10 font-sans font-bold text-[12vw] uppercase text-[#EBE6DF] whitespace-nowrap drop-shadow-[0_0_40px_rgba(0,0,0,0.8)] mix-blend-difference mb-20 md:mb-0">
          The Daily Knead
        </h1>

        {/* BAUHAUS STYLE DOCKED BOTTOM FOOTER */}
        <div className="absolute bottom-0 left-0 w-full z-30 grid grid-cols-1 md:grid-cols-4 font-mono text-[10px] uppercase tracking-widest text-[#EBE6DF]">
          <div className="p-6 flex flex-col justify-between">
            <span className="opacity-50 mb-8 hidden md:block">Headquarters</span>
            <span className="font-sans font-bold text-lg md:text-xl leading-tight">404 Carbs Lane<br/>Central District</span>
          </div>
          <div className="p-6 flex flex-col justify-between hidden md:flex">
            <span className="opacity-50 mb-8">Navigation</span>
            <div className="flex flex-col gap-2 font-sans font-bold text-xl">
              <Link href="/about" className="hover:text-[#9F4F3B] hover:translate-x-1 transition-transform w-fit">About</Link>
              <Link href="/menu" className="hover:text-[#9F4F3B] hover:translate-x-1 transition-transform w-fit">Our Menu</Link>
              <Link href="/order" className="hover:text-[#9F4F3B] hover:translate-x-1 transition-transform w-fit">Reservations</Link>
            </div>
          </div>
          <div className="p-6 flex flex-col justify-between hidden md:flex">
            <span className="opacity-50 mb-8">Social Matrix</span>
            <div className="flex flex-col gap-2 font-sans font-bold text-xl">
              <a href="#" className="hover:text-[#9F4F3B] hover:translate-x-1 transition-transform w-fit">Instagram (Photos)</a>
              <a href="#" className="hover:text-[#9F4F3B] hover:translate-x-1 transition-transform w-fit">Twitter (Thoughts)</a>
              <a href="#" className="hover:text-[#9F4F3B] hover:translate-x-1 transition-transform w-fit">TikTok (Motion)</a>
            </div>
          </div>
          <div className="p-6 flex flex-col justify-between relative overflow-hidden group cursor-pointer hover:bg-white/5 transition-colors">
            <span className="opacity-80 mb-4 md:mb-8 relative z-10">Legal / Disclaimer</span>
            <span className="font-sans font-bold text-base md:text-xl leading-tight relative z-10">We Are Not<br/>Responsible For<br/>Food Comas.</span>
          </div>
        </div>
        
      </footer>

    </main>
  );
}
