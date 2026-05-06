import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  isApi?: boolean;
}

function ProjectCard({ title, description, tags, imageUrl, isApi }: ProjectCardProps) {
  return (
    <div className="physics-item group bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden hover:border-primary-container transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,107,74,0.15)]">
      <div className="h-64 bg-neutral-900 relative flex items-center justify-center overflow-hidden">
        {isApi ? (
          <div className="p-6 font-mono text-sm w-full opacity-60">
            <pre className="text-primary-container"><code>{`GET /api/v1/movies/titles
{
  "status": "success",
  "data": {
    "movies": [...]
  }
}`}</code></pre>
          </div>
        ) : imageUrl ? (
          <Image 
            src={imageUrl} 
            alt={title} 
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : null}
      </div>
      
      <div className="p-8">
        <div className="flex gap-2 mb-4">
          {tags.map((tag) => (
            <span key={tag} className="bg-neutral-800 px-3 py-1 rounded text-[10px] font-bold text-tertiary uppercase tracking-wider">{tag}</span>
          ))}
        </div>
        
        <h3 className="text-2xl font-bold mb-4 text-on-surface">{title}</h3>
        <p className="text-secondary text-sm mb-8 font-inter leading-relaxed">{description}</p>
        
        <div className="flex items-center gap-6">
          <button className="bg-primary-container text-on-primary-container text-xs font-bold px-6 py-2 rounded-lg hover:brightness-110 active:scale-95 duration-200 transition-all">View Github</button>
          <a className="text-primary-container text-xs font-bold underline underline-offset-4 decoration-primary-container/30 hover:decoration-primary-container transition-all" href="#">View project</a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = [
    {
      title: "Battleship",
      description: "A strategy-based board game implementation featuring advanced AI algorithms and real-time state management.",
      tags: ["REACT", "TAILWIND"],
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpfSxgyqo0T4KOnanktOoUHAQ3ubU-LLVXh14y5RFenjsFeqFFKGnQN9UhmCBECEW4KhiRctTz-Su0Q5uf5-q9-wHNppRV_7_6A8pcaCv4TL29sbZ6GFYqyS0mSeKOTolIa8XbkS2SvhjyuE2IV3o_HkOB9vPYd7hTd2CSEamMWsdc9s7M0s_9zYoda-iBPjw1Up4hcJB3dsSW3XhAKiHQWYeryPkDKs44j5c45xz3SqDQgfRzUnvkYH317SLbFjpot2CH7CdH8euL"
    },
    {
      title: "Movie Titles API",
      description: "High-performance RESTful API serving curated movie data with sub-100ms latency and robust documentation.",
      tags: ["NODEJS", "EXPRESS"],
      isApi: true
    },
    {
      title: "Javascript Calculator",
      description: "A precision mathematical tool built with vanilla JS, featuring scientific functions and a sleek glassmorphic UI.",
      tags: ["JAVASCRIPT", "CSS3"],
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRwYa8Ht4iYe0fXeLNdaO5hOcx_jLifzSLml63a6lL8BkQy2DHkEW4K8DTGUxLVlxGHwBh1VWiKcwGvJIbKGJkVEZGepHy4jG7qwsh6cQ-FQH59IVHGXFVB1Jmree_7rcHdf69VoNU4RUVX1f8aC7GVx8jKWXwEvJ2LdJUbffB0gNn4CZONSrUqBSpV_IkkeX9nYoZ7bkNlaGWykfcsSh51JbwOT4wsoklwUns5uArkjMwn04WdciLT8VFLxvwDYf1JG9D3Dw0WEM3"
    },
    {
      title: "SaaS Landing Page",
      description: "Conversion-optimized landing page for an enterprise software platform, featuring high-fidelity animations and SEO best practices.",
      tags: ["REACT", "NEXTJS"],
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBcLvH_QTRNHmYCCjNpGOpKyVixZJhZvpb8SMu1ju83HEN9bvKg0MYoQ-V2PAxny-Aa4T-C8XaWUmmIPn09m5NGw_rQIp047Bhk7QUa5DpX-NTIBrOUe5VcTV__TKJvO2wGC0XiZqh-DIGdPzETRkjP4sURdZsZXE4QMSVvLGfX-tsoiOFxwSyUMMjk5dCEWsOBI_WwPCDgPUjbS6kyuGYBjTquHmoBFUYQwMetWRIcdXYW6kKp70CPIL_QTBGmlMZhF6913NJ3JPk"
    }
  ];

  return (
    <section id="work" className="py-24">
      <h2 className="physics-item text-4xl md:text-5xl font-bold text-on-surface mb-12 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
