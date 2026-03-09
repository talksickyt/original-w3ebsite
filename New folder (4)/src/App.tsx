import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  TrendingUp, 
  Zap, 
  ShieldCheck, 
  Instagram, 
  Mail, 
  MessageSquare,
  ArrowRight,
  Sparkles,
  Layers,
  Video,
  PenTool,
  Globe,
  Award,
  BarChart3,
  CheckCircle,
  XCircle,
  CheckSquare
} from 'lucide-react';

// --- Components ---

const ScribbleUnderline = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <span className={`relative inline-block ${className}`}>
    {children}
    <svg className="absolute -bottom-2 left-0 w-full h-3 opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
      <motion.path
        d="M1 8.5C15 4.5 35 2 50 2.5C65 3 85 6 99 8.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </svg>
  </span>
);

const SectionHeading = ({ title, subtitle, centered = false }: { title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-2xl md:text-4xl font-black mb-3 tracking-tighter uppercase italic"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-zinc-500 text-base md:text-lg max-w-xl mx-auto font-medium"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const CreatorCard = ({ name, niche, image }: { name: string, niche: string, image: string }) => (
  <motion.div 
    whileHover={{ y: -10, scale: 1.02 }}
    className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5"
  >
    <img 
      src={image} 
      alt={name} 
      className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
    <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
      <div className="text-brand text-[10px] font-bold tracking-widest uppercase mb-1 glow-text">Exclusive Talent</div>
      <h3 className="text-xl font-black mb-1 italic uppercase">{name}</h3>
      <div className="text-zinc-400 text-[11px] font-bold tracking-tighter">{niche}</div>
    </div>
  </motion.div>
);

const MarqueeText = ({ text }: { text: string }) => (
  <div className="overflow-hidden whitespace-nowrap py-3 border-y border-white/5 bg-zinc-950/50">
    <motion.div 
      animate={{ x: [0, -1000] }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="inline-block"
    >
      {[...Array(10)].map((_, i) => (
        <span key={i} className="text-lg md:text-2xl font-black italic uppercase mx-6 text-white/10 hover:text-brand/20 transition-colors cursor-default">
          {text}
        </span>
      ))}
    </motion.div>
  </div>
);

// --- Main App ---

export default function App() {
  const [formType, setFormType] = useState<'Brand' | 'Creator'>('Brand');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-brand selection:text-white bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand rounded-sm flex items-center justify-center rotate-3 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <Zap className="text-white w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-black tracking-tighter italic">FAMELEE</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[10px] font-black tracking-widest uppercase text-zinc-500">
            <a href="#roster" className="hover:text-brand transition-colors">Talent</a>
            <a href="#strategy" className="hover:text-brand transition-colors">Strategy</a>
            <a href="#contact" className="px-5 py-2 bg-brand text-white rounded-sm hover:bg-white hover:text-black transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]">Partner</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[900px] bg-brand/20 blur-[200px] rounded-full opacity-20 animate-pulse" />
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand/5 blur-[100px] rounded-full"
          />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 text-brand text-xs font-black mb-12 tracking-[0.4em] uppercase shadow-[0_0_20px_rgba(168,85,247,0.2)]"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              Elite Talent Management
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl md:text-[6rem] lg:text-[7rem] font-black tracking-tighter mb-8 leading-[0.85] uppercase italic"
            >
              Go <ScribbleUnderline className="text-brand glow-text">Viral</ScribbleUnderline>. <br />
              <span className="text-zinc-800 drop-shadow-2xl">No Nonsense.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-zinc-500 text-base md:text-xl max-w-2xl mb-16 font-bold leading-tight tracking-tight px-4"
            >
              We skip the corporate fluff. We find the right creators. We deliver high-performance content that actually moves the needle.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-8 md:gap-20"
            >
              <div className="text-center group cursor-default">
                <div className="text-3xl md:text-5xl font-black text-brand glow-text uppercase italic group-hover:scale-110 transition-transform duration-500">Massive</div>
                <div className="text-[9px] uppercase tracking-[0.5em] text-zinc-600 mt-3 font-black group-hover:text-brand transition-colors">Reach</div>
              </div>
              <div className="text-center group cursor-default">
                <div className="text-3xl md:text-5xl font-black text-white uppercase italic group-hover:scale-110 transition-transform duration-500">Exclusive</div>
                <div className="text-[9px] uppercase tracking-[0.5em] text-zinc-600 mt-3 font-black group-hover:text-white transition-colors">Roster</div>
              </div>
              <div className="text-center group cursor-default">
                <div className="text-3xl md:text-5xl font-black text-white uppercase italic group-hover:scale-110 transition-transform duration-500">Direct</div>
                <div className="text-[9px] uppercase tracking-[0.5em] text-zinc-600 mt-3 font-black group-hover:text-white transition-colors">Access</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <MarqueeText text="Skip the nonsense • Go viral • Find right creators • Skip the nonsense • Go viral • Find right creators" />

      {/* To-Do List Section */}
      <section id="strategy" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent" />
        
        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-zinc-900/40 p-6 md:p-12 rounded-[2rem] border border-white/5 relative group"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand shadow-[0_0_30px_rgba(168,85,247,0.6)] rounded-l-[2rem]" />
              <h3 className="text-2xl md:text-3xl font-black uppercase italic mb-8 tracking-tighter flex items-center gap-4">
                <CheckSquare className="text-brand w-6 h-6" />
                The Strategy
              </h3>
              <div className="space-y-6">
                {[
                  { title: "Find right creators", checked: true },
                  { title: "Skip the nonsense", checked: true },
                  { title: "Go viral", checked: true },
                  { title: "High-quality content", checked: true },
                  { title: "Direct brand trust", checked: true }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full border border-brand/30 flex items-center justify-center bg-brand/5">
                        <motion.div 
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: i * 0.1 + 0.2, type: "spring" }}
                        >
                          <Zap className="text-brand w-4 h-4 fill-current" />
                        </motion.div>
                      </div>
                    </div>
                    <span className="text-lg md:text-xl font-black uppercase italic tracking-tight text-white/90">
                      {item.title}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center p-6 md:p-12 bg-brand/5 border border-brand/10 rounded-[2rem]"
            >
              <div className="text-brand font-hand text-2xl md:text-3xl mb-6 italic">"Quality over everything."</div>
              <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-6 leading-[0.9]">
                Exclusive & <br />
                <span className="text-brand glow-text">High-Quality</span>
              </h2>
              <p className="text-zinc-400 text-base md:text-lg font-bold leading-tight mb-8 tracking-tight">
                Our roster isn't for everyone. We hand-pick creators who define their niche. No filler, no fluff—just elite talent that brands actually trust.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="px-6 py-3 bg-black border border-brand/20 rounded-full text-[9px] font-black uppercase tracking-widest text-brand italic hover:bg-brand hover:text-white transition-all cursor-default">Premium Talent Only</div>
                <div className="px-6 py-3 bg-black border border-brand/20 rounded-full text-[9px] font-black uppercase tracking-widest text-white italic hover:bg-white hover:text-black transition-all cursor-default">Verified Impact</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            <div>
              <SectionHeading 
                title="Proven Trust"
                subtitle="Brands keep coming back because our creators deliver results that matter."
              />
              <div className="space-y-8">
                <div className="p-8 rounded-2xl bg-zinc-900/50 border border-white/5 border-l-4 border-brand">
                  <h3 className="text-2xl font-black uppercase italic mb-3">Multi-Talent Campaigns</h3>
                  <p className="text-zinc-500 font-bold text-base leading-tight">
                    Visionary brands integrate into our entire roster. They don't just pick one; they leverage the collective influence of our high-quality creators to dominate their niche.
                  </p>
                </div>
                <div className="p-8 rounded-2xl bg-zinc-900/50 border border-white/5">
                  <h3 className="text-2xl font-black uppercase italic mb-3">Consistent Sponsorships</h3>
                  <p className="text-zinc-500 font-bold text-base leading-tight">
                    Our creators are constantly working. If you're a creator looking for a lead, know that everyone under our management gets sponsored regularly. We handle the business, you handle the viral content.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-3 gap-6">
                {[
                  'tech', 'fashion', 'gaming', 
                  'fitness', 'travel', 'food', 
                  'luxury', 'app', 'software'
                ].map((seed, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="aspect-square rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center p-3 group hover:border-brand/30 transition-all overflow-hidden"
                  >
                    <img 
                      src={`https://picsum.photos/seed/${seed}/200/200`} 
                      alt="Brand Partner" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all opacity-50 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Slider Section */}
      <section className="py-16 overflow-hidden bg-black border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 mb-10">
          <h2 className="text-3xl font-black uppercase italic tracking-tighter flex items-center gap-4">
            <Video className="text-brand w-6 h-6" />
            Previous Collaborations
          </h2>
        </div>
        <div className="relative flex">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {[...Array(10)].map((_, i) => (
              <div key={i} className="w-48 md:w-64 aspect-video rounded-lg overflow-hidden border border-white/10 bg-zinc-900 relative group">
                <img 
                  src={`https://picsum.photos/seed/collab-${i}/400/225`} 
                  alt="Collaboration" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
              </div>
            ))}
          </motion.div>
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {[...Array(10)].map((_, i) => (
              <div key={i} className="w-48 md:w-64 aspect-video rounded-lg overflow-hidden border border-white/10 bg-zinc-900 relative group">
                <img 
                  src={`https://picsum.photos/seed/collab-${i + 10}/400/225`} 
                  alt="Collaboration" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Roster Section */}
      <section id="roster" className="py-24 px-6 bg-zinc-950/50">
        <div className="max-w-6xl mx-auto">
          <SectionHeading 
            title="The Roster"
            subtitle="Elite creators getting sponsored by the world's most visionary brands."
          />
          
          <div className="mb-10 p-6 bg-brand/5 border border-brand/10 rounded-xl text-center">
            <span className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
              Over <span className="text-brand glow-text">75+</span> creators <span className="bg-brand text-white px-2 py-0.5 rounded-sm">HAND PICKED</span> exclusively.
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Alex Rivera", niche: "AI & Automation", image: "https://picsum.photos/seed/alex/600/800" },
              { name: "Sarah Chen", niche: "Cinematic Editing", image: "https://picsum.photos/seed/sarah/600/800" },
              { name: "Marcus Vane", niche: "Tech Reviews", image: "https://picsum.photos/seed/marcus/600/800" },
              { name: "Elena Frost", niche: "Future Tech", image: "https://picsum.photos/seed/elena/600/800" },
              { name: "David K.", niche: "VFX & Film", image: "https://picsum.photos/seed/david/600/800" },
              { name: "Jasmine T.", niche: "AI Artistry", image: "https://picsum.photos/seed/jasmine/600/800" },
              { name: "Leo Wright", niche: "Gadgetry", image: "https://picsum.photos/seed/leo/600/800" },
              { name: "Mina Sato", niche: "Tech Lifestyle", image: "https://picsum.photos/seed/mina/600/800" }
            ].map((creator, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <CreatorCard {...creator} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-zinc-950/30">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block px-5 py-1.5 bg-brand/10 border border-brand/20 rounded-full text-brand text-[9px] font-black uppercase tracking-widest mb-8">
            Why Us?
          </div>
          <h2 className="text-2xl md:text-4xl font-black uppercase italic tracking-tighter mb-8 leading-tight">
            We are a group of individuals, <br />
            <span className="text-zinc-500">not a big agency.</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl font-bold leading-relaxed max-w-xl mx-auto">
            That is why you don't pay for our fancy office—you save a lot of money. We focus on impact, not overhead.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-zinc-900 border border-white/10 rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand/10 blur-[100px] -mr-40 -mt-40" />
            
            <div className="relative z-10">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-4xl font-black mb-3 uppercase italic tracking-tighter">Let's Go Viral.</h2>
                <p className="text-zinc-500 font-bold text-sm">Direct access. No nonsense. High impact.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                <div className="flex p-1.5 bg-black rounded-sm border border-white/5">
                  <button 
                    type="button"
                    onClick={() => setFormType('Brand')}
                    className={`flex-1 py-4 rounded-sm text-xs font-black uppercase tracking-widest transition-all ${formType === 'Brand' ? 'bg-brand text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'text-zinc-600 hover:text-zinc-300'}`}
                  >
                    I am a Brand
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormType('Creator')}
                    className={`flex-1 py-4 rounded-sm text-xs font-black uppercase tracking-widest transition-all ${formType === 'Creator' ? 'bg-brand text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'text-zinc-600 hover:text-zinc-300'}`}
                  >
                    I am a Creator
                  </button>
                </div>

                <div className="relative">
                  <input 
                    type="email" 
                    required
                    placeholder="ENTER YOUR EMAIL"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-sm px-6 py-4 focus:outline-none focus:border-brand/50 transition-colors text-base font-black uppercase tracking-tighter"
                  />
                  <button 
                    type="submit"
                    className="md:absolute md:right-2.5 md:top-2.5 md:bottom-2.5 w-full md:w-auto mt-4 md:mt-0 px-8 py-4 md:py-0 bg-brand text-white rounded-sm font-black uppercase italic tracking-widest hover:bg-white hover:text-black transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                  >
                    Connect <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 text-center text-brand font-black uppercase italic tracking-widest flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Connecting now.
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-16 pt-16 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8">
                <a href="mailto:vikas.famelee@gmail.com" className="group flex items-center gap-4 text-zinc-500 hover:text-white transition-colors">
                  <div className="w-10 h-10 rounded-sm bg-zinc-800 flex items-center justify-center group-hover:bg-brand transition-colors">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest">Email</span>
                </a>
                <a href="#" className="group flex items-center gap-4 text-zinc-500 hover:text-white transition-colors">
                  <div className="w-10 h-10 rounded-sm bg-zinc-800 flex items-center justify-center group-hover:bg-brand transition-colors">
                    <Instagram className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest">Instagram</span>
                </a>
                <a href="#" className="group flex items-center gap-4 text-zinc-500 hover:text-white transition-colors">
                  <div className="w-10 h-10 rounded-sm bg-zinc-800 flex items-center justify-center group-hover:bg-brand transition-colors">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-6 bg-brand rounded-sm flex items-center justify-center rotate-3">
              <Zap className="text-white w-4 h-4 fill-current" />
            </div>
            <span className="text-lg font-black tracking-tighter italic">FAMELEE</span>
          </div>
          <p className="text-zinc-600 text-[9px] font-black uppercase tracking-[0.5em]">
            © Famelee Agency. Viral Impact. No Nonsense.
          </p>
        </div>
      </footer>
    </div>
  );
}

