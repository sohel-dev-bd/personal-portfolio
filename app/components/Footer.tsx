import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 pt-20 pb-32 md:pb-12 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="text-primary-container font-space tracking-tighter uppercase font-bold text-xl mb-6 block">
              CODE_ARCHITECT
            </Link>
            <p className="text-secondary text-sm max-w-sm mb-8 font-inter leading-relaxed">
              Designing and building high-performance digital systems with a focus on clean architecture, 
              performance, and exceptional user experience.
            </p>
          </div>
          
          <div>
            <h4 className="text-on-surface font-space font-bold uppercase tracking-widest text-xs mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="text-secondary hover:text-primary-container transition-colors">Home</Link></li>
              <li><Link href="#work" className="text-secondary hover:text-primary-container transition-colors">Work</Link></li>
              <li><Link href="#stack" className="text-secondary hover:text-primary-container transition-colors">Stack</Link></li>
              <li><Link href="#contact" className="text-secondary hover:text-primary-container transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-on-surface font-space font-bold uppercase tracking-widest text-xs mb-6">Technical</h4>
            <ul className="space-y-4 text-sm font-mono opacity-80">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-secondary">System Online</span>
              </li>
              <li className="text-secondary">v2.4.0-stable</li>
              <li className="text-secondary">React 19 / Next.js 15</li>
              <li className="text-secondary">Tailwind CSS 4.0</li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h4 className="text-on-surface font-space font-bold uppercase tracking-widest text-xs mb-6">Social</h4>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-xl text-secondary hover:text-primary-container hover:border-primary-container transition-all group">
                <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">code</span>
                <span className="text-sm font-bold">Github</span>
              </a>
              <a href="#" className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-xl text-secondary hover:text-primary-container hover:border-primary-container transition-all group">
                <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">link</span>
                <span className="text-sm font-bold">LinkedIn</span>
              </a>
              <a href="#" className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-xl text-secondary hover:text-primary-container hover:border-primary-container transition-all group">
                <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">alternate_email</span>
                <span className="text-sm font-bold">Twitter</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-neutral-600 uppercase tracking-widest font-bold font-inter">
          <p>© 2026 JENSEN OMEGA. ALL RIGHTS RESERVED.</p>
          <p className="flex items-center gap-2">
            DESIGNED WITH <span className="text-primary-container">PRECISION</span> BY CODE_ARCHITECT
          </p>
        </div>
      </div>
    </footer>
  );
}
