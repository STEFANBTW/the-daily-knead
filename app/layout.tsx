import type {Metadata} from 'next';
import { Inter, Cormorant_Garamond, IBM_Plex_Mono } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({ weight: ['400', '600', '700'], style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-cormorant' });
const mono = IBM_Plex_Mono({ weight: ['400'], subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'The Daily Knead | Uncomplicated Dining',
  description: 'Artisan carbs and seasonal plates.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable} ${mono.variable} antialiased bg-[#EBE6DF] text-[#252422] overflow-x-hidden`} suppressHydrationWarning>
        <div className="organic-noise" />
        
        {/* Global Navigation - Bauhaus structure */}
        <nav className="fixed top-0 left-0 w-full z-[100] bg-[#EBE6DF] border-b border-[#252422] font-mono text-xs uppercase tracking-widest flex">
          <div className="w-1/4 border-r border-[#252422] hover:bg-[#252422] hover:text-[#EBE6DF] transition-colors relative group">
            <Link href="/" className="block w-full py-3 text-center">Home</Link>
          </div>
          <div className="w-1/4 border-r border-[#252422] hover:bg-[#252422] hover:text-[#EBE6DF] transition-colors relative group">
            <Link href="/about" className="block w-full py-3 text-center">About</Link>
          </div>
          <div className="w-1/4 border-r border-[#252422] hover:bg-[#252422] hover:text-[#EBE6DF] transition-colors">
            <Link href="/menu" className="block w-full py-3 text-center">Menu</Link>
          </div>
          <div className="w-1/4 hover:bg-[#252422] hover:text-[#EBE6DF] transition-colors">
            <Link href="/order" className="block w-full py-3 text-center">Order</Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
