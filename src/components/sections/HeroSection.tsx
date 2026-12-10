import React, { useEffect, useState } from 'react';
import { Section } from '../../types/cms';
import { motion } from 'framer-motion';
import { WHATSAPP_LINK } from '../../constants/contacts';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';

interface HeroSectionProps {
  section?: Section;
  navigate?: (path: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ navigate }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleNavigate = (path: string) => {
    if (navigate) {
      navigate(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo(0, 0);
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden bg-background text-text-primary pt-24 md:pt-32 pb-12 z-10 transition-colors duration-300">
      
      {/* 🌌 COSMIC BACKGROUND ENGINE */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        
        {/* Dynamic Deep Nebula Layer */}
        <motion.div 
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,rgba(245,158,11,0.03)_40%,transparent_70%)]"
        />
        <motion.div 
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[20%] -right-[10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06)_0%,rgba(139,92,246,0.03)_50%,transparent_70%)]"
        />

        {/* Ambient Dark Stars */}
        <div className="absolute inset-0 opacity-40">
          {[...Array(24)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-[2px] bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.1, 0.8, 0.1],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Floating Golden Particles */}
        <div className="absolute inset-0 opacity-50">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
                backgroundColor: '#D4AF37',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                boxShadow: '0 0 8px #FFD700',
              }}
              animate={{
                y: [0, -40 - Math.random() * 60],
                x: [0, (Math.random() - 0.5) * 30],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 6 + Math.random() * 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 6,
              }}
            />
          ))}
        </div>

        {/* ⚛️ FLOATING SACRED GEOMETRY */}
        <motion.div 
          style={{ x: mousePosition.x * 0.5, y: mousePosition.y * 0.5 }}
          className="absolute right-[5%] top-[10%] w-[400px] h-[400px] opacity-10 pointer-events-none"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-amber-500 animate-[spin_100s_linear_infinite]">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.2" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.15" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="0.1" />
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x2 = 50 + 45 * Math.cos(angle);
              const y2 = 50 + 45 * Math.sin(angle);
              return (
                <line key={i} x1="50" y1="50" x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.15" />
              );
            })}
          </svg>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-center max-w-7xl">
        
        {/* 🔥 MAIN GRID */}
        <div className="grid grid-cols-1 gap-12 items-center my-auto">
          
          {/* ==================== LEFT SIDE: LEO FAMILY PRIMARY HERO ==================== */}
          <div className="max-w-4xl mx-auto flex flex-col text-center items-center space-y-6">
            
            {/* Tagline / Eyebrow */}
            <div className="inline-flex items-center gap-2.5 bg-surface/50 border border-primary/30 px-4 py-2 rounded-full w-fit backdrop-blur-md shadow-sm">
              <div className="relative">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <div className="absolute inset-0 bg-primary/30 blur-[4px] rounded-full animate-ping opacity-75" />
              </div>
              <span className="text-[10px] sm:text-xs font-cinzel font-bold tracking-[0.25em] text-primary uppercase">
                India's Leading Spiritual Ecosystem
              </span>
            </div>

            {/* HERO TITLE & SUBTITLE */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-cinzel tracking-tight leading-[1.1] text-text-primary">
                LEO FAMILY
              </h1>

              {/* Subtitle */}
              <div className="space-y-1 font-cinzel font-bold text-lg sm:text-xl text-amber-400">
                <p>One Platform • Multiple Expert Mentors • One Mission</p>
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed max-w-xl font-sans">
                Discover authentic Numerology, Astrology, Vastu, Gemstones, Spiritual Science and AI-powered learning from India's leading experts under ONE unified organization.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-7 py-4 bg-primary text-background font-extrabold uppercase tracking-[0.15em] text-xs rounded-xl text-center shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer hover:brightness-110 flex items-center justify-center gap-2"
                style={{ boxShadow: '0 10px 25px rgba(212, 175, 55, 0.3)' }}
              >
                <span>Book Personal Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={() => handleNavigate('/academy')}
                className="group px-7 py-4 bg-card hover:bg-surface border border-primary/30 hover:border-primary text-text-primary font-bold uppercase tracking-[0.15em] text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Compass className="w-4 h-4 text-primary" />
                <span>Explore Academies</span>
              </button>
            </div>


          </div>



        </div>

      </div>


    </section>
  );
};

export default HeroSection;

