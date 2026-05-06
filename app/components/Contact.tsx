export default function Contact() {
  return (
    <section id="contact" className="py-24 max-w-2xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-on-surface mb-2 text-center">Have a project?</h2>
      <p className="font-space text-2xl text-primary-container text-center mb-12">Let's talk!</p>
      
      <form className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-secondary uppercase tracking-widest mb-2">Name</label>
          <input 
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-4 text-on-surface focus:outline-none focus:border-primary-container transition-colors font-inter" 
            placeholder="Your full name" 
            type="text"
          />
        </div>
        
        <div>
          <label className="block text-xs font-bold text-secondary uppercase tracking-widest mb-2">Email</label>
          <input 
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-4 text-on-surface focus:outline-none focus:border-primary-container transition-colors font-inter" 
            placeholder="your@email.com" 
            type="email"
          />
        </div>
        
        <div>
          <label className="block text-xs font-bold text-secondary uppercase tracking-widest mb-2">Message</label>
          <textarea 
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-4 text-on-surface focus:outline-none focus:border-primary-container transition-colors font-inter" 
            placeholder="How can I help you?" 
            rows={4}
          ></textarea>
        </div>
        
        <button 
          className="w-full bg-primary-container text-on-primary-container font-space font-bold text-lg py-4 rounded-lg hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-primary-container/20" 
          type="submit"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
