'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type OrderItem = {
  id: string;
  name: string;
  price: number;
};

const availableItems: OrderItem[] = [
  { id: '1', name: 'Sourdough Boule', price: 9 },
  { id: '2', name: 'Charred Leeks', price: 14 },
  { id: '3', name: 'Whole Branzino', price: 42 },
  { id: '4', name: 'Pork Chop', price: 38 },
  { id: '5', name: 'Bucatini', price: 26 },
  { id: '6', name: 'Crispy Potatoes', price: 12 },
];

export default function OrderPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cart, setCart] = useState<(OrderItem & { qty: number })[]>([]);
  
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.order-reveal', 
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 1, stagger: 0.1, ease: 'power2.out' }
      );
      
      gsap.fromTo('.receipt-reveal',
        { opacity: 0, y: 40, rotateX: 10 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: 'expo.out', delay: 0.5 }
      );
    }, containerRef.current);
    
    return () => ctx.revert();
  }, []);

  const addToCart = (item: OrderItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div ref={containerRef} className="min-h-screen pt-32 flex flex-col md:flex-row w-full font-sans bg-[#EBE6DF] selection:bg-[#9F4F3B] selection:text-[#EBE6DF]">
      
      {/* Left Axis - Selection (Bauhaus List) */}
      <div className="w-full md:w-3/5 p-8 md:p-16 border-r border-[#252422]/20 min-h-[calc(100vh-8rem)]">
        <h1 className="order-reveal text-6xl font-black uppercase mb-16 border-b border-[#252422] pb-8 tracking-tighter text-[#252422]">
          Provisions.
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableItems.map(item => (
            <button 
              key={item.id} 
              onClick={() => addToCart(item)}
              className="order-reveal group relative flex justify-between items-center p-8 border border-[#252422] bg-transparent hover:bg-[#252422] hover:text-[#EBE6DF] transition-all duration-300 text-left rounded-none overflow-hidden"
            >
              <div className="flex flex-col z-10">
                <span className="font-mono text-[10px] uppercase opacity-50 mb-2 group-hover:text-[#9F4F3B]">P-00{item.id}</span>
                <span className="font-bold text-xl uppercase tracking-wide">{item.name}</span>
              </div>
              <span className="font-mono z-10 text-lg">${item.price}</span>
              <div className="absolute right-4 translate-x-12 group-hover:translate-x-0 transition-transform duration-300 font-mono text-xs text-[#9F4F3B]">
                + ADD
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Axis - Sticky Receipt (Tactile Paper vibe) */}
      <div className="w-full md:w-2/5 p-8 md:p-16 relative bg-[#EBE6DF]">
        <div className="receipt-reveal sticky top-48 border border-[#252422] p-10 shadow-[10px_10px_0_0_#9F4F3B] bg-[#F2ECE4] min-h-[550px] flex flex-col mx-auto max-w-sm">
          {/* Receipt Header */}
          <div className="text-center border-b-2 border-dashed border-[#252422]/40 pb-8 mb-8">
            <h2 className="font-sans font-black uppercase tracking-tight text-2xl mb-1 text-[#252422]">The Daily Knead</h2>
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-60">Manifest Order // REF_TK_24</p>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto font-mono text-sm space-y-6 mb-8 pr-2">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center opacity-30 italic py-12 text-center">
                <p className="font-serif text-2xl mb-2">Cart is empty.</p>
                <p className="font-mono text-[10px] uppercase tracking-widest">Select provisions to start</p>
              </div>
            ) : (
              cart.map((item, i) => (
                <div key={item.id} className="flex justify-between items-start group">
                  <div className="flex gap-4">
                    <span className="opacity-30 font-mono text-[10px] mt-1">{String(i + 1).padStart(2, '0')}</span>
                    <div className="flex flex-col">
                      <span className="uppercase font-bold tracking-tight text-base">{item.name}</span>
                      <span className="text-[10px] opacity-60 mt-1 uppercase">Unit Price: ${item.price}</span>
                      <span className="text-[10px] font-bold text-[#9F4F3B] mt-1 uppercase">Qty: {item.qty}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="font-bold">${item.price * item.qty}</span>
                     <button onClick={() => removeFromCart(item.id)} className="text-[#9F4F3B] hover:scale-125 transition-transform p-1">✕</button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          <div className="border-t-2 border-dashed border-[#252422]/40 pt-8 mt-auto">
            <div className="flex justify-between items-end mb-8">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase opacity-60">Total Amount Due</span>
                <span className="font-sans font-black uppercase text-4xl text-[#252422] tracking-tighter">${total}</span>
              </div>
            </div>
            
            <button 
              disabled={cart.length === 0}
              className="w-full py-5 bg-[#252422] text-[#EBE6DF] font-sans font-black uppercase tracking-[0.2em] text-xs hover:bg-[#9F4F3B] disabled:bg-transparent disabled:text-[#252422] disabled:opacity-20 transition-all duration-500 border border-[#252422] relative overflow-hidden group shadow-[4px_4px_0_0_#9F4F3B]"
            >
              <span className="relative z-10">Confirm Provisions</span>
              <div className="absolute inset-0 bg-[#9F4F3B] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </div>
      
    </div>
  )
}
