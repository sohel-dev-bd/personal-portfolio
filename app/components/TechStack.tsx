export default function TechStack() {
  const techs = [
    { name: "HTML5", icon: "html" },
    { name: "CSS3", icon: "css" },
    { name: "Javascript", icon: "javascript" },
    { name: "Node.js", icon: "terminal" },
    { name: "React", icon: "deployed_code" },
    { name: "Next.js", icon: "next_plan" },
    { name: "Tailwind", icon: "format_paint" },
    { name: "Git", icon: "account_tree" },
    { name: "Github", icon: "code" },
    { name: "TypeScript", icon: "data_object" }
  ];
  
  return (
    <section id="stack" className="py-20 border-y border-neutral-800 bg-neutral-950/20 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 mb-10">
        <h2 className="text-xs font-bold text-primary-container uppercase tracking-[0.3em] mb-4">Core Stack</h2>
        <div className="flex justify-between items-end">
          <h3 className="text-3xl md:text-4xl font-bold text-on-surface font-space">Technologies I Master</h3>
          <p className="text-secondary text-sm hidden md:block max-w-xs text-right">
            Building robust solutions using the industry's most powerful and modern tools.
          </p>
        </div>
      </div>

      <div className="relative">
        {/* First Row: Marquee */}
        <div className="flex gap-4 animate-marquee whitespace-nowrap py-4">
          {[...techs, ...techs].map((tech, i) => (
            <div 
              key={`${tech.name}-${i}`}
              className="flex items-center gap-3 bg-neutral-900/50 border border-neutral-800 px-8 py-4 rounded-2xl group hover:border-primary-container/50 transition-all cursor-default"
            >
              <span className="material-symbols-outlined text-primary-container group-hover:scale-110 transition-transform">{tech.icon}</span>
              <span className="font-space font-bold text-lg text-tertiary group-hover:text-on-surface transition-colors">{tech.name}</span>
            </div>
          ))}
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>
      </div>
    </section>
  );
}
