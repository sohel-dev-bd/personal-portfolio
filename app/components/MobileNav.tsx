import Link from "next/link";

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 bg-neutral-950/90 backdrop-blur-lg flex justify-around items-center px-4 py-2 border-t border-neutral-800 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <Link className="flex flex-col items-center justify-center text-primary-container bg-primary-container/10 rounded-lg py-1 px-3" href="/">
        <span className="material-symbols-outlined">terminal</span>
        <span className="font-space text-[10px] uppercase font-medium">Terminal</span>
      </Link>
      <Link className="flex flex-col items-center justify-center text-neutral-500 hover:bg-neutral-800/50 transition-transform active:scale-90" href="#work">
        <span className="material-symbols-outlined">account_tree</span>
        <span className="font-space text-[10px] uppercase font-medium">Projects</span>
      </Link>
      <Link className="flex flex-col items-center justify-center text-neutral-500 hover:bg-neutral-800/50 transition-transform active:scale-90" href="#about">
        <span className="material-symbols-outlined">analytics</span>
        <span className="font-space text-[10px] uppercase font-medium">Intel</span>
      </Link>
      <Link className="flex flex-col items-center justify-center text-neutral-500 hover:bg-neutral-800/50 transition-transform active:scale-90" href="#contact">
        <span className="material-symbols-outlined">contact_support</span>
        <span className="font-space text-[10px] uppercase font-medium">Signal</span>
      </Link>
    </nav>
  );
}
