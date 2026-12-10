import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react';
import { programService } from '../../services/programService';
import { Program } from '../../models/program';
import { WHATSAPP_LINK } from '../../constants/contacts';
import SmartImage from './SmartImage';

interface HomepageFeaturedProgramsProps {
  navigate?: (path: string) => void;
}

const getMentorLabel = (mentorId: string) => {
  switch (mentorId?.toLowerCase()) {
    case 'shaunak':
      return 'Shaunak Academy';
    case 'sannjoy':
      return 'Sannjoy Academy';
    default:
      return 'LEO Academy';
  }
};

export default function HomepageFeaturedPrograms({ navigate }: HomepageFeaturedProgramsProps) {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    programService.getFeaturedPrograms()
      .then((items) => {
        if (!isCancelled) {
          setPrograms(items
            .filter((program) => program.visible && program.id !== 'prog-navratri-numerology')
            .sort((a, b) => a.order - b.order)
            .slice(0, 6));
        }
      })
      .catch((error) => console.error('Failed to load homepage featured programs:', error))
      .finally(() => {
        if (!isCancelled) setLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <section id="homepage-programs" className="relative py-20 sm:py-24 bg-background text-text-primary overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LEO Family Learning Programs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-cinzel tracking-tight text-text-primary">
              Explore Our Programs
            </h2>
            <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
              Discover structured learning programmes in Numerology, Astrology and Vastu.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate ? navigate('/programs') : window.location.assign('/programs')}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-card border border-border/30 hover:border-primary/40 text-text-primary text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
          >
            View All Programs <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-[390px] rounded-3xl bg-card border border-border/20 animate-pulse" />
            ))}
          </div>
        ) : programs.length === 0 ? (
          <div className="rounded-2xl border border-border/20 bg-card/50 p-8 text-center text-sm text-text-secondary">
            Our featured programmes will appear here shortly.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
            {programs.map((course, index) => (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                className="group bg-card border border-border/30 hover:border-primary/50 rounded-3xl overflow-hidden flex flex-col h-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[16/10] bg-background overflow-hidden">
                  <SmartImage
                    src={course.image || '/gemstone-assets/logo.jpg'}
                    alt={course.title}
                    className="w-full h-full object-contain object-center bg-background transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 z-10 bg-card/90 border border-border/30 px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider text-text-primary shadow-sm">
                    {getMentorLabel(course.mentorId)}
                  </div>
                  {course.featured && (
                    <div className="absolute top-3 right-3 z-10 bg-primary text-background px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-extrabold shadow-sm">
                      Featured
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 z-10 flex flex-wrap gap-2">
                    <span className="bg-card/90 border border-border/20 px-2.5 py-1 rounded-lg text-[9px] text-text-secondary flex items-center gap-1 backdrop-blur-md">
                      <Clock className="w-3 h-3 text-primary" /> {course.duration || 'Flexible'}
                    </span>
                    <span className="bg-card/90 border border-border/20 px-2.5 py-1 rounded-lg text-[9px] text-text-secondary flex items-center gap-1 backdrop-blur-md">
                      <BookOpen className="w-3 h-3 text-emerald-500" /> Certification
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold font-cinzel text-text-primary line-clamp-2 min-h-[3.25rem] group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-text-secondary font-light leading-relaxed line-clamp-3">
                      {course.description || course.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-text-secondary mb-1">
                        Tuition Fee
                      </span>
                      {course.discountPrice ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-base sm:text-lg font-extrabold text-primary font-cinzel">
                            ₹{course.discountPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[10px] text-text-secondary line-through">
                            ₹{course.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      ) : (
                        <span className="text-base sm:text-lg font-extrabold text-primary font-cinzel">
                          ₹{course.price.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`I am interested in enrolling for the program: ${course.title}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 px-4 py-3 bg-primary text-background text-[10px] font-extrabold uppercase tracking-wider rounded-xl shadow-md hover:opacity-90 transition-opacity"
                    >
                      Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
