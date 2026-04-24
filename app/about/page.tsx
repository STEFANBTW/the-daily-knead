'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.reveal', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out' }
      );
      
      gsap.fromTo('.line-reveal',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.5, ease: 'power4.inOut', stagger: 0.3 }
      );
    }, containerRef.current);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#EBE6DF] pt-32 pb-64 px-8 md:px-16 selection:bg-[#9F4F3B] selection:text-[#EBE6DF]">
      
      {/* Header Section */}
      <header className="max-w-7xl mx-auto mb-32">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
          <h1 className="reveal text-[12vw] md:text-[8vw] font-sans font-black uppercase leading-[0.8] tracking-widest text-[#252422]">
            Our<br />Obsession.
          </h1>
          <div className="reveal w-full md:w-1/3 text-right">
            <p className="font-mono text-xs uppercase tracking-[0.2em] mb-4 text-[#9F4F3B]">Established // 2024</p>
            <p className="font-serif italic text-2xl text-[#252422]">&quot;Moderation is for the timid. We deal in the absolute.&quot;</p>
          </div>
        </div>
        <div className="line-reveal w-full h-[1px] bg-[#252422] origin-left" />
      </header>

      {/* Philosophy Section */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 mb-64">
        <div className="md:col-span-5 reveal">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#9F4F3B] mb-8">01 / The Mandate</h2>
          <p className="font-serif text-3xl md:text-4xl leading-tight text-[#252422] mb-12">
            The Daily Knead was born from a singular frustration: the death of the appetite. 
          </p>
          <p className="font-sans text-lg text-[#252422]/70 leading-relaxed mb-8">
            In a world of micro-greens and decorative foam, we returned to the source. Massive plates. Unapologetic fats. The heat of a Lagos afternoon. We don&apos;t just feed you; we overwhelm you. 
          </p>
          <div className="w-full aspect-[4/5] relative grayscale hover:grayscale-0 transition-all duration-1000 border border-[#252422]">
            <Image 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200"
              alt="Artisan at work"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col justify-end reveal">
          <div className="w-full aspect-video relative mb-12 border border-[#252422]">
            <Image 
              src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1500"
              alt="Kitchen energy"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="max-w-xl">
             <h3 className="font-sans font-bold text-2xl uppercase mb-6 tracking-wide">The Holy Trinity</h3>
             <p className="font-serif text-xl italic text-[#252422]/80 leading-relaxed">
               Butter. Salt. Heat. These are not ingredients; they are our religion. We source our fats globally and our heat locally. Every plate is a struggle between the two.
             </p>
          </div>
        </div>
      </section>

      {/* Grid of Values */}
      <section className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#252422]">
          <div className="p-12 border-b md:border-b-0 md:border-r border-[#252422] reveal group hover:bg-[#252422] hover:text-[#EBE6DF] transition-colors duration-500">
            <span className="font-mono text-[10px] uppercase opacity-50 block mb-12">I // Proportions</span>
            <h4 className="font-sans font-black text-4xl uppercase mb-6 leading-none">Massive<br />Scales</h4>
            <p className="font-serif text-lg leading-relaxed group-hover:opacity-80">Our portions are calibrated for those who work hard and eat harder. No one leaves light.</p>
          </div>
          <div className="p-12 border-b md:border-b-0 md:border-r border-[#252422] reveal group hover:bg-[#252422] hover:text-[#EBE6DF] transition-colors duration-500">
            <span className="font-mono text-[10px] uppercase opacity-50 block mb-12">II // Texture</span>
            <h4 className="font-sans font-black text-4xl uppercase mb-6 leading-none">Bauhaus<br />Focus</h4>
            <p className="font-serif text-lg leading-relaxed group-hover:opacity-80">Design is as important as the dough. We believe functional clarity should extend from the layout to the plate.</p>
          </div>
          <div className="p-12 reveal group hover:bg-[#252422] hover:text-[#EBE6DF] transition-colors duration-500">
            <span className="font-mono text-[10px] uppercase opacity-50 block mb-12">III // Ethos</span>
            <h4 className="font-sans font-black text-4xl uppercase mb-6 leading-none">Aggressive<br />Craft</h4>
            <p className="font-serif text-lg leading-relaxed group-hover:opacity-80">We don&apos;t cook; we construct. Every flavor is an architectural decision made with obsession.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
