"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="fixed top-0 w-full flex justify-between items-center px-6 h-16 bg-neutral-950/80 backdrop-blur-md z-50 border-b border-neutral-800 shadow-[0_0_20px_rgba(255,107,74,0.05)]">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="flex items-center justify-center p-1 hover:bg-neutral-800 rounded-md transition-colors">
          <span className="material-symbols-outlined text-primary-container">menu</span>
        </button>
        <span className="text-primary-container font-space tracking-tighter uppercase font-bold text-lg">CODE_ARCHITECT</span>
      </div>
      
      <nav className="hidden md:flex gap-8 items-center font-space tracking-tighter uppercase font-bold">
        <Link className="text-primary-container hover:text-primary transition-colors" href="/">Home</Link>
        <Link className="text-neutral-400 hover:text-primary-container transition-colors" href="#work">Work</Link>
        <Link className="text-neutral-400 hover:text-primary-container transition-colors" href="#stack">Stack</Link>
        <Link className="text-neutral-400 hover:text-primary-container transition-colors" href="#contact">Contact</Link>
      </nav>
      
      <div className="w-10 h-10 rounded-full overflow-hidden border border-neutral-800">
        <Image 
          alt="User profile avatar" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqlgLgi8kK2hSe8HDQQm25eQk_8hdoFrJO9FNlHOkNN11i2qJgyBOVMMv0eAx40I5DhHe3SUEP2LfxvUHzZ3s2L6orl_x3ibknF_Ck5AGHs3XpDJC-fclgQHr3pWzqDPXWK90DKI8a3r0mZC9L2h61BqJedaITChfDxMsIE62j-qiK80u4a1R4oVbPXiX2BjCMQRA6MOJxUl8yYYyZpOXaAnbra8LYxCyRyhPTICvbazVyX2jMdDtSY1higIdbCdonPD8C5smfO4Hu"
          width={40}
          height={40}
        />
      </div>
    </header>
  );
}
