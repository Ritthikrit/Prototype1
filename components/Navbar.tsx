// components/Navbar.tsx (Prototype Version)
'use client';
import Link from 'next/link';

export default function Navbar() {
  // ปรับตรงนี้เพื่อทดสอบ UI: true = ล็อกอินแล้ว, false = ยังไม่ล็อกอิน
  const IS_LOGGED_IN_PREVIEW = true; 

  return (
    <nav className="sticky top-0 z-50 bg-white/90 border-b-2 border-purple-100 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white font-black">X</div>
          <span className="text-xl font-black tracking-tighter italic">XDNZ.STORE</span>
        </Link>

        {/* Desktop Menu - Wireframe Style */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-500">
          <Link href="/" className="hover:text-purple-600 transition-colors">HOME</Link>
          <Link href="#products" className="hover:text-purple-600 transition-colors">CATALOG</Link>
          <div className="h-4 w-px bg-gray-200"></div> {/* Separator */}
          <Link href="/topup" className="hover:text-purple-600 transition-colors">TOP-UP</Link>
        </div>

        <div className="flex items-center gap-4">
          {IS_LOGGED_IN_PREVIEW ? (
            <div className="flex items-center gap-3 bg-gray-50 p-1 pr-4 rounded-full border border-gray-200">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs">JD</div>
              <span className="text-sm font-bold text-gray-700">$1,250.00</span>
            </div>
          ) : (
            <button className="px-6 py-2 bg-black text-white rounded-full text-sm font-bold hover:bg-gray-800">
              LOGIN
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}