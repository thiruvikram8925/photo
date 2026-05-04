import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, ArrowRight, Instagram, Linkedin, Github, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

const PROJECTS: Project[] = [
  { id: 1, title: "Abstract Shapes", category: "Creative Work", image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop" },
  { id: 2, title: "Urban Portrait", category: "Photography", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop" },
  { id: 3, title: "Nature's Palette", category: "Editing", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop" },
  { id: 4, title: "Minimal Interiors", category: "Photography", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2067&auto=format&fit=crop" },
  { id: 5, title: "Digital Flow", category: "Creative Work", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop" },
  { id: 6, title: "Cinema Grade", category: "Editing", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop" },
];

const SERVICES = [
  { title: "Photography", description: "Capturing moments that tell a story beyond words.", icon: "01" },
  { title: "Video Editing", description: "Crafting narratives through seamless visual flow.", icon: "02" },
  { title: "Poster Design", description: "Bold visuals for brands that want to stand out.", icon: "03" },
  { title: "AI Content Creation", description: "The intersection of human creativity and machine intelligence.", icon: "04" },
];

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  return (
    <div className="min-h-screen selection:bg-white selection:text-black relative overflow-hidden">
      {/* Background Blobs */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
        <div className="container-width flex justify-between items-center py-8 px-6 md:px-12 backdrop-blur-md bg-transparent">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter"
          >
            TS STUDIO<span className="text-amber-500">.</span>
          </motion.div>
          
          <div className="flex items-center gap-10">
            <div className="hidden md:flex gap-10">
              {['Work', 'About', 'Services', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-[11px] uppercase tracking-[0.2em] font-medium opacity-60 hover:opacity-100 transition-opacity"
                >
                  {item}
                </a>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsDark(!isDark)}
                className="p-2.5 rounded-full glass hover:bg-neutral-500/10 transition-colors"
                title="Toggle Theme"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              
              <button 
                className="hidden md:block px-6 py-2.5 glass text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
              >
                Let's Talk
              </button>

              <button 
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-studio-dark flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <button 
              className="absolute top-6 right-6 text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={32} />
            </button>
            {['Work', 'About', 'Services', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl font-serif italic text-white hover:line-through"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden pt-20">
          <div className="container-width grid grid-cols-12 gap-8 items-center px-6 md:px-12">
            <div className="col-span-12 lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block px-4 py-1.5 glass rounded-full text-[10px] uppercase tracking-[0.2em] font-bold mb-8 w-fit"
              >
                Creative Agency
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-6xl md:text-8xl font-light leading-[1] tracking-tight mb-8"
              >
                We Create <span className="italic font-serif">Visual Stories</span> That Inspire
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg opacity-60 max-w-md mb-12 leading-relaxed"
              >
                TS Studio is a collective of visionaries specializing in high-end photography, cinematic video editing, and modern digital design.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-8"
              >
                <a 
                  href="#work"
                  className="px-10 py-5 bg-amber-600 text-white text-sm font-bold uppercase tracking-widest hover:bg-amber-500 transition-all shadow-xl shadow-amber-900/20"
                >
                  View Our Work
                </a>
                <button className="flex items-center gap-4 group text-[10px] uppercase tracking-widest font-bold">
                  <span className="w-12 h-[1px] bg-neutral-500 group-hover:w-16 transition-all duration-300"></span>
                  Explore Services
                </button>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="hidden lg:grid col-span-5 grid-cols-2 gap-4 h-[500px]"
            >
              <div className="relative rounded-2xl overflow-hidden glass p-1">
                <img 
                  src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop"
                  alt="Photography"
                  className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden glass p-1 translate-y-12">
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop"
                  alt="Creative"
                  className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
          
          <div className="absolute bottom-10 left-12 hidden md:flex items-center gap-4 opacity-40">
            <div className="w-[1px] h-12 bg-current"></div>
            <span className="text-[9px] uppercase tracking-[0.4em] font-bold">Scroll to explore</span>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section-padding overflow-hidden">
          <div className="container-width grid md:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-2 glass rounded-3xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
                alt="Studio Space"
                className="w-full aspect-[4/5] object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 glass rounded-full flex items-center justify-center p-8 text-center leading-none">
                <span className="text-sm font-serif italic">8+ Years Expertise</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-luxury-sm text-amber-500 mb-8 font-bold italic">About TS Studio</p>
              <h2 className="text-5xl md:text-6xl font-light mb-8 leading-[1.1] tracking-tight">
                Crafting digital experiences through <span className="italic font-serif">lens and light.</span>
              </h2>
              <div className="space-y-6 opacity-60 leading-relaxed text-lg font-light">
                <p>
                  At TS Studio, we believe every pixel should serve a purpose. We are a boutique creative agency specializing in 
                  photography, video editing, and holistic creative direction.
                </p>
                <p>
                  Our focus is on blending technical precision with raw creativity, delivering visuals that don't just look premium but effectively communicate your story.
                </p>
              </div>
              
              <div className="mt-16 grid grid-cols-2 gap-12 border-t border-neutral-500/10 pt-10">
                <div>
                  <h4 className="text-4xl font-light mb-2">150+</h4>
                  <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">Projects Delivered</p>
                </div>
                <div>
                  <h4 className="text-4xl font-light mb-2">85+</h4>
                  <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">Happy Partners</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="work" className="section-padding relative">
          <div className="container-width">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
              <div>
                <p className="text-luxury-sm text-amber-500 mb-6 font-bold italic">Selected Work</p>
                <h2 className="text-5xl md:text-7xl font-light tracking-tight">Recent <span className="italic font-serif">Masterpieces</span></h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {['All', 'Photography', 'Editing', 'Creative'].map((cat) => (
                  <button 
                    key={cat}
                    className="px-8 py-3 rounded-full glass text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl glass p-1.5">
                    <img 
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-xl transition-transform duration-1000 group-hover:scale-110"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="pt-6 flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-light mb-1">{project.title}</h3>
                      <p className="text-[10px] uppercase tracking-widest opacity-40">{project.category}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                      <ArrowRight size={18} className="-rotate-45" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-24 text-center">
              <button className="px-12 py-5 glass rounded-full text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-amber-600 hover:text-white transition-all shadow-xl shadow-amber-900/0 hover:shadow-amber-900/20">
                View All Case Studies
              </button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-padding">
          <div className="container-width">
            <div className="grid lg:grid-cols-12 gap-20">
              <div className="lg:col-span-5">
                <p className="text-luxury-sm text-amber-500 mb-8 font-bold italic">Services</p>
                <h2 className="text-5xl md:text-6xl font-light mb-10 leading-[1.1] tracking-tight">How we <span className="italic font-serif">elevate</span> your vision.</h2>
                <p className="opacity-50 text-xl font-light leading-relaxed max-w-md">
                  A comprehensive ecosystem for high-end digital storytelling. From initial concept to final post-production.
                </p>
                <div className="mt-16 flex flex-col gap-6">
                  {['01 - Strategic Planning', '02 - Content Creation', '03 - Brand Engineering'].map(label => (
                    <div key={label} className="flex items-center gap-6 font-bold tracking-widest text-[10px] uppercase opacity-40 hover:opacity-100 transition-opacity cursor-default group">
                      <span className="w-8 h-[1px] bg-current"></span>
                      {label}
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="glass rounded-[40px] p-8 md:p-16 space-y-12">
                  {SERVICES.map((service, idx) => (
                    <motion.div 
                      key={service.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex gap-8 group cursor-default"
                    >
                      <span className="text-3xl font-serif italic text-amber-500/30 group-hover:text-amber-500 transition-colors">
                        {service.icon}
                      </span>
                      <div className="flex-grow border-b border-neutral-500/10 pb-10">
                        <h3 className="text-3xl font-light mb-4 group-hover:translate-x-2 transition-transform">{service.title}</h3>
                        <p className="opacity-50 leading-relaxed text-sm max-w-lg">
                          {service.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none"></div>
          
          <div className="container-width relative z-10">
            <div className="glass rounded-[60px] overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-10 md:p-20 bg-neutral-900 shadow-inner text-white">
                  <p className="text-luxury-sm text-amber-500 mb-10 font-bold italic">Let's Connect</p>
                  <h2 className="text-6xl md:text-8xl font-light mb-12 tracking-tighter italic font-serif">Start a Project.</h2>
                  
                  <div className="space-y-10">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-3">Email Us</p>
                      <a href="mailto:thiruvikram8925@gmail.com" className="text-2xl text-white hover:text-amber-500 transition-all border-b border-white/10 pb-2 inline-block">
                        collaboration@tsstudio.com
                      </a>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-3">Office</p>
                      <p className="text-xl text-white/80 font-light">San Francisco, CA<br />Downtown Studio IX</p>
                    </div>
                    
                    <div className="flex gap-6 pt-6">
                      {[
                        { icon: <Linkedin size={20} />, url: "https://www.linkedin.com/in/thiruvikram8925" },
                        { icon: <Github size={20} />, url: "https://github.com" },
                        { icon: <Instagram size={20} />, url: "#" }
                      ].map((social, i) => (
                        <a 
                          key={i}
                          href={social.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="p-10 md:p-20">
                  <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Your Name</label>
                        <input type="text" className="w-full bg-transparent border-b border-neutral-500/20 py-3 focus:border-amber-500 outline-none transition-colors text-lg" placeholder="Alex Rivers" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Your Email</label>
                        <input type="email" className="w-full bg-transparent border-b border-neutral-500/20 py-3 focus:border-amber-500 outline-none transition-colors text-lg" placeholder="alex@rivers.com" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">The Subject</label>
                      <input type="text" className="w-full bg-transparent border-b border-neutral-500/20 py-3 focus:border-amber-500 outline-none transition-colors text-lg" placeholder="Brand Visual Identity" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Tell us more</label>
                      <textarea rows={4} className="w-full bg-transparent border-b border-neutral-500/20 py-3 focus:border-amber-500 outline-none transition-colors resize-none text-lg" placeholder="Looking for creative direction..."></textarea>
                    </div>
                    <button className="w-full py-6 bg-amber-600 text-white font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-amber-500 transition-all shadow-xl shadow-amber-900/20 flex items-center justify-center gap-4 group">
                      Initialize Contact
                      <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-16 relative z-10">
        <div className="container-width flex flex-col md:flex-row justify-between items-center gap-8 px-6 border-t border-neutral-500/10 pt-16">
          <div className="text-[9px] uppercase tracking-[0.5em] font-bold opacity-30">
            © 2024 TS Studio Collective — Premium Creative Services.
          </div>
          <div className="flex gap-12 text-[9px] uppercase tracking-[0.3em] font-bold">
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">Instagram</a>
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">Dribbble</a>
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">Vimeo</a>
            <a href="https://www.linkedin.com/in/thiruvikram8925" target="_blank" rel="noopener noreferrer" className="opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2">
              LinkedIn <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </footer>
      
      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
        }
      `}</style>
    </div>
  );
}
