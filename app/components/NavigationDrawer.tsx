"use client";

import Image from "next/image";
import Link from "next/link";

export default function NavigationDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <aside className="relative flex flex-col h-full w-80 bg-neutral-950 border-r border-neutral-800 shadow-2xl animate-in slide-in-from-left duration-300">
        <div className="p-8 flex items-center gap-4 border-b border-neutral-800">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-primary-container">
            <Image 
              alt="Developer Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCamcGdf3tQXdi2N5Ol3tUE7rCQFarX7QqIjBuvSJDOmKvfXFFv3Gjn911E648cfc5fGEQwn7qoin3V7_th1zJ0MZ_VhSxtgdEMs39KHMYxJ50b1zo7EQ735g_-gHZyZ6ksZSBDUDjb84qUCAgpQZlRJ4p-JWvY9VPQttoyDYo-GVUBcveC3Trm_exuDihRoQbYNik-pHI552qSwe4XKO7Gg4SBtTmGCQRxRSbqAbJTejvsDjDOhByt0dw87eMD0wITJY12UlS1iAel"
              width={48}
              height={48}
            />
          </div>
          <div>
            <h3 className="text-primary-container font-bold font-space">Sohel.DEV</h3>
            <p className="text-neutral-500 text-xs font-space">MERN-Stack Developer</p>
          </div>
        </div>
        
        <nav className="flex-1 py-8">
          <Link onClick={onClose} className="flex items-center gap-4 text-primary-container bg-neutral-900 border-l-2 border-primary-container px-6 py-4 transition-all duration-300" href="/">
            <span className="material-symbols-outlined">home</span>
            <span className="font-space font-bold uppercase tracking-widest text-sm">Home</span>
          </Link>
          <Link onClick={onClose} className="flex items-center gap-4 text-neutral-400 px-6 py-4 hover:bg-neutral-900/50 hover:text-primary-container transition-all duration-300" href="#work">
            <span className="material-symbols-outlined">code</span>
            <span className="font-space font-bold uppercase tracking-widest text-sm">Work</span>
          </Link>
          <Link onClick={onClose} className="flex items-center gap-4 text-neutral-400 px-6 py-4 hover:bg-neutral-900/50 hover:text-primary-container transition-all duration-300" href="#stack">
            <span className="material-symbols-outlined">layers</span>
            <span className="font-space font-bold uppercase tracking-widest text-sm">Stack</span>
          </Link>
        </nav>
        
        <div className="p-4 text-neutral-700 text-[10px] font-space text-center uppercase tracking-[0.2em]">v2.4.0</div>
      </aside>
    </div>
  );
}
