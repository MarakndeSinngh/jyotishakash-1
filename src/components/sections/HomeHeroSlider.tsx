import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Facebook,
  Globe2,
  Play,
  Sparkles,
  Users,
  Youtube
} from 'lucide-react';
import { WHATSAPP_LINK } from '../../constants/contacts';

interface HomeHeroSliderProps {
  navigate?: (path: string) => void;
}

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@leofamilyoccultgyan';
const FACEBOOK_PAGE_URL = 'https://www.facebook.com/leofamilyoccultgyan';
const SLIDE_COUNT = 4;

const slideMotion = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -28 }
};

export default function HomeHeroSlider({ navigate }: HomeHeroSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [brightLogoSrc, setBrightLogoSrc] = useState<string | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDE_COUNT);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (activeSlide === 0 || brightLogoSrc) return;
    let cancelled = false;
    import('../../assets/leoFamilyBrightLogo')
      .then(({ default: logo }) => {
        if (!cancelled) setBrightLogoSrc(logo);
      })
      .catch((error) => console.error('Unable to load the bright LEO Family logo', error));
    return () => {
      cancelled = true;
    };
  }, [activeSlide, brightLogoSrc]);

  const goTo = (index: number) => {
    setActiveSlide((index + SLIDE_COUNT) % SLIDE_COUNT);
  };

  const openPage = (path: string) => {
    if (navigate) {
      navigate(path);
    } else {
      window.location.assign(path);
    }
  };

  return (
    <section
      aria-label="LEO Family featured introduction"
      className="relative overflow-hidden bg-background pt-3 pb-10 sm:pt-4 sm:pb-14"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-primary/20 bg-[#fbf8f1] shadow-[0_24px_70px_rgba(57,39,14,0.14)]">
          <div className="relative min-h-[620px] sm:min-h-[540px] lg:min-h-[500px]">
            <AnimatePresence mode="wait" initial={false}>
              {activeSlide === 0 && (
                <motion.div
                  key="founder"
                  variants={slideMotion}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  className="absolute inset-0 grid grid-cols-1 md:grid-cols-[0.78fr_1.22fr]"
                >
                  <div className="relative min-h-[270px] sm:min-h-[330px] md:min-h-full overflow-hidden bg-[#e9e2d5]">
                    <img
                      src="/assets/teachers/Raajeev.webp"
                      alt="Raajeev Singh Chauhann, Founder of LEO Family"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                      fetchPriority="high"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 to-transparent" />
                    <div className="absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-xl">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Award className="h-6 w-6" />
                      </span>
                      <span>
                        <span className="block text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#8d672e]">Founder & Visionary</span>
                        <span className="block text-sm font-bold text-[#2c1b09]">20+ Years Experience</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 lg:px-14 lg:py-12 text-[#2b1b0b]">
                    <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#b78c49]/35 bg-[#b78c49]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#956925]">
                      <Sparkles className="h-3.5 w-3.5" /> Founder & Visionary
                    </div>
                    <h1 className="font-cinzel text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.8rem]">
                      Raajeev Singh Chauhann
                    </h1>
                    <p className="mt-5 max-w-3xl text-sm font-light leading-7 text-[#655b4e] sm:text-base sm:leading-8">
                      Founder of LEO Family, celebrity Astro-Numerologist, Astrologer, Vastu Expert, and filmmaker. Raajeev Singh Chauhann has dedicated over two decades to decoding cosmic geometry, Chaldean numerical vibrations, and spatial energy alignment, transforming thousands of lives and top business brands globally.
                    </p>
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {[
                        ['LEO Family', 'Enterprise Founder'],
                        ['Celebrity Advisor', 'Astro-Numerology'],
                        ['Languages', 'English & Hindi'],
                        ['Vedic Science', 'Chaldean Matrix'],
                        ['Spatial Harmony', 'Vastu Architecture'],
                        ['Indian Films', 'Cinematic Media']
                      ].map(([title, caption]) => (
                        <div key={title} className="rounded-xl border border-[#e8dfcf] bg-white/90 px-3 py-3 shadow-sm">
                          <span className="block text-[11px] font-extrabold text-[#3a2914]">{title}</span>
                          <span className="mt-1 block text-[8px] font-medium uppercase tracking-[0.12em] text-[#82786b]">{caption}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openPage('/about')}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#a97527] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#93631f]"
                      >
                        Meet Our Founder <ArrowRight className="h-4 w-4" />
                      </button>
                      <span className="text-[11px] font-medium text-[#897f70]">Ancient wisdom • Modern guidance</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSlide === 1 && (
                <motion.div
                  key="brand"
                  variants={slideMotion}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  className="absolute inset-0 grid grid-cols-1 items-center gap-6 px-6 py-9 sm:px-10 md:grid-cols-[0.72fr_1.28fr] md:gap-10 lg:px-16"
                >
                  <div className="flex justify-center md:justify-start">
                    <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#d6b16a] bg-white p-2 shadow-[0_14px_45px_rgba(166,112,29,0.22)] sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                      <div className="absolute inset-2 rounded-full border border-[#ead4a8]" />
                      <img
                        src={brightLogoSrc || "/gemstone-assets/leo-family-logo.webp"}
                        alt="LEO Family Occult Gyan golden sun logo"
                        className="relative z-10 h-full w-full rounded-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="text-center md:text-left">
                    <div className="mx-auto mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#bd9553]/35 bg-[#bd9553]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#956925] md:mx-0">
                      <Sparkles className="h-3.5 w-3.5" /> India's Leading Spiritual Ecosystem
                    </div>
                    <h2 className="font-cinzel text-4xl font-extrabold tracking-tight text-[#2a1a09] sm:text-5xl lg:text-6xl">
                      LEO FAMILY
                    </h2>
                    <p className="mt-3 font-cinzel text-base font-bold text-[#765329] sm:text-xl">
                      One Platform • Multiple Expert Mentors • One Mission
                    </p>
                    <p className="mx-auto mt-5 max-w-2xl text-sm font-light leading-7 text-[#665b4c] sm:text-base sm:leading-8 md:mx-0">
                      Discover authentic Numerology, Astrology, Vastu, Gemstones, Spiritual Science and AI-powered learning from India's leading experts under ONE unified organization.
                    </p>
                    <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#a97527] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#93631f]"
                      >
                        Book Personal Consultation <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => openPage('/academy')}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d8c8ad] bg-white px-6 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#38250e] shadow-sm transition hover:-translate-y-0.5 hover:border-[#b78c49]"
                      >
                        <Compass className="h-4 w-4 text-[#a97527]" /> Explore Academies
                      </button>
                    </div>
                    <div className="mt-8 flex flex-wrap justify-center gap-2 md:justify-start">
                      {['Numerology', 'Astrology', 'Vastu', 'Gemstones', 'Spiritual Science'].map((item) => (
                        <span key={item} className="rounded-full border border-[#e6dac5] bg-white/80 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#7b684c]">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSlide === 2 && (
                <motion.div
                  key="youtube"
                  variants={slideMotion}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  className="absolute inset-0 grid grid-cols-1 items-center gap-8 px-6 py-9 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:px-14"
                >
                  <div className="text-center lg:text-left">
                    <div className="mx-auto mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-red-700 lg:mx-0">
                      <Youtube className="h-4 w-4" /> Official YouTube Channel
                    </div>
                    <h2 className="font-cinzel text-3xl font-extrabold leading-tight text-[#2b1b0b] sm:text-4xl lg:text-5xl">
                      LEO FAMILY
                      <span className="mt-1 block text-[#a97527]">OCCULT GYAN</span>
                    </h2>
                    <p className="mt-4 text-sm font-light leading-7 text-[#665b4c] sm:text-base sm:leading-8">
                      Explore spiritual knowledge, Numerology, Astrology, Vastu and learning insights from the LEO Family mentor community.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                      {['Masterclasses', 'Numerology', 'Astrology & Vastu'].map((label) => (
                        <span key={label} className="rounded-full border border-[#e8d7bd] bg-white/80 px-3 py-1.5 text-[10px] font-semibold text-[#80623a]">
                          {label}
                        </span>
                      ))}
                    </div>
                    <a
                      href={YOUTUBE_CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#d9232e] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#bb1c26]"
                    >
                      <Play className="h-4 w-4 fill-current" /> Visit YouTube Channel <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <p className="mt-3 text-[10px] font-medium text-[#978b79]">youtube.com/@leofamilyoccultgyan</p>
                  </div>

                  <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-[1.7rem] border border-[#e6d8c1] bg-white shadow-[0_18px_50px_rgba(62,42,15,0.16)]">
                    <div className="relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-r from-[#4b2d0c] via-[#d79d27] to-[#fff0a5] sm:h-40">
                      <div className="absolute -left-14 -top-20 h-56 w-56 rounded-full border border-white/25" />
                      <div className="absolute -right-8 -bottom-28 h-64 w-64 rounded-full border border-white/30" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,247,207,0.8),transparent_48%)]" />
                      <div className="relative flex items-center gap-3 rounded-full border border-white/60 bg-white/75 px-4 py-2 shadow-xl backdrop-blur">
                        <img
                          src={brightLogoSrc || "/gemstone-assets/leo-family-logo.webp"}
                          alt=""
                          className="h-14 w-14 rounded-full object-cover sm:h-16 sm:w-16"
                        />
                        <div className="text-left">
                          <span className="block font-cinzel text-xs font-extrabold tracking-wide text-[#3d2309] sm:text-sm">LEO FAMILY</span>
                          <span className="block text-[9px] font-bold tracking-[0.18em] text-[#80521c] sm:text-[10px]">OCCULT GYAN</span>
                        </div>
                      </div>
                      <Sparkles className="absolute right-6 top-5 h-6 w-6 text-white drop-shadow" />
                    </div>

                    <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                      <img
                        src={brightLogoSrc || "/gemstone-assets/leo-family-logo.webp"}
                        alt="LEO Family Occult Gyan channel profile"
                        className="h-20 w-20 rounded-full border border-[#e5d1aa] bg-white object-contain shadow-md sm:h-24 sm:w-24"
                      />
                      <div className="min-w-0 flex-1 text-center sm:text-left">
                        <h3 className="font-sans text-xl font-extrabold text-[#171717] sm:text-2xl">LEO Family Occult Gyan</h3>
                        <p className="mt-1 text-xs text-[#656565]">@leofamilyoccultgyan</p>
                        <p className="mt-2 text-xs leading-5 text-[#6f6f6f]">Welcome to LEO FAMILY — spiritual learning, expert insights and more.</p>
                      </div>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#333]"
                      >
                        <Youtube className="h-4 w-4" /> Open Channel
                      </a>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#eee7dd] bg-[#faf8f4] px-5 py-3 text-[10px] font-semibold text-[#8a8174]">
                      <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /> Spiritual learning library</span>
                      <span className="inline-flex items-center gap-1.5"><Globe2 className="h-3.5 w-3.5" /> Official channel</span>
                    </div>
                  </div>
                </motion.div>
              )}
              {activeSlide === 3 && (
                <motion.div
                  key="facebook"
                  variants={slideMotion}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#fff2a7] via-[#ffc629] to-[#ed9900]"
                >
                  <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: 'radial-gradient(circle at 50% 35%, rgba(255,255,255,.95), transparent 48%)' }} />
                  <div className="relative flex h-full flex-col gap-2 p-3 sm:gap-3 sm:p-4 lg:p-5">
                    <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 sm:gap-3 md:grid-cols-[1fr_0.78fr_1fr]">
                      <div className="order-2 flex min-h-0 flex-col gap-1.5 md:order-1">
                        <h3 className="rounded-full border border-[#f7d77a] bg-[#76130b] px-2 py-1.5 text-center font-cinzel text-[10px] font-extrabold tracking-wide text-[#fff0ad] shadow sm:py-2 sm:text-sm">
                          हमारी सेवाएँ
                        </h3>
                        {[
                          ['3 · 6 · 9', 'Bollywood Numerology', 'Name · DOB · Career · Business · Success'],
                          ['☼', 'Astrology Consultation', 'Kundli · Dasha · Remedies · Life Guidance'],
                          ['✥', 'Vastu Consultancy', 'Home · Office · Factory · Energy Alignment'],
                          ['ॐ', 'Meditation & Rajyog', 'Mind · Health · Emotional Balance · Inner Peace']
                        ].map(([symbol, title, detail]) => (
                          <div key={title} className="flex min-h-0 flex-1 items-center gap-2 rounded-lg border border-[#e8bb53] bg-gradient-to-r from-[#fffdf0] to-[#ffe5a0] px-2 py-1.5 shadow-sm sm:gap-3 sm:rounded-xl sm:px-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d69c28] bg-[#7d170e] text-[9px] font-black text-[#ffe9a1] sm:h-9 sm:w-9 sm:text-xs">{symbol}</span>
                            <span className="min-w-0">
                              <span className="block text-[9px] font-extrabold leading-tight text-[#68140d] sm:text-xs lg:text-sm">{title}</span>
                              <span className="mt-0.5 hidden text-[8px] leading-tight text-[#3b2514] sm:block sm:text-[9px] lg:text-[10px]">{detail}</span>
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="col-span-2 order-1 flex min-h-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-[#f1cf70] bg-[#fff8dd]/55 px-3 py-2 text-center shadow-inner md:col-span-1 md:order-2">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-[#be8620] bg-gradient-to-br from-[#fff8d4] to-[#f4c34b] p-1 shadow-[0_0_24px_rgba(150,67,5,.28)] sm:h-28 sm:w-28 lg:h-36 lg:w-36">
                          <img src={brightLogoSrc || "/gemstone-assets/leo-family-logo.webp"} alt="LEO Family Occult Gyan golden sun logo" className="h-full w-full rounded-full object-contain" />
                        </div>
                        <h2 className="font-cinzel text-sm font-black tracking-wide text-[#68120b] sm:text-xl lg:text-2xl">LEO FAMILY</h2>
                        <p className="font-cinzel text-[10px] font-extrabold tracking-[0.12em] text-[#81190d] sm:text-xs lg:text-sm">OCCULT GYAN</p>
                        <span className="rounded-full border border-[#c78f27] bg-[#fff8df] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#7e5117] sm:text-[9px]">One Platform · One Mission</span>
                      </div>

                      <div className="order-3 flex min-h-0 flex-col gap-1.5">
                        <h3 className="rounded-full border border-[#f7d77a] bg-[#76130b] px-2 py-1.5 text-center font-cinzel text-[10px] font-extrabold tracking-wide text-[#fff0ad] shadow sm:py-2 sm:text-sm">
                          हमारी विशेषज्ञता
                        </h3>
                        {[
                          ['▣', 'Film & Creative Consultancy', 'Acting · Direction · Production · Career Guidance'],
                          ['↗', 'Life & Business Coaching', 'Goal · Growth · Leadership · Success'],
                          ['♥', 'Health & Energy Healing', 'Chakra Balancing · Stress Relief · Wellness'],
                          ['✧', 'Personal Transformation', 'Self Discovery · Relationship Harmony · Life Purpose']
                        ].map(([symbol, title, detail]) => (
                          <div key={title} className="flex min-h-0 flex-1 items-center gap-2 rounded-lg border border-[#e8bb53] bg-gradient-to-r from-[#fffdf0] to-[#ffe5a0] px-2 py-1.5 shadow-sm sm:gap-3 sm:rounded-xl sm:px-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d69c28] bg-[#7d170e] text-[12px] font-black text-[#ffe9a1] sm:h-9 sm:w-9">{symbol}</span>
                            <span className="min-w-0">
                              <span className="block text-[9px] font-extrabold leading-tight text-[#68140d] sm:text-xs lg:text-sm">{title}</span>
                              <span className="mt-0.5 hidden text-[8px] leading-tight text-[#3b2514] sm:block sm:text-[9px] lg:text-[10px]">{detail}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#ffdf83] bg-gradient-to-r from-[#79120c] via-[#a31b10] to-[#79120c] px-3 py-2 text-center text-[#fff1b1] shadow-md sm:py-2.5">
                      <p className="font-cinzel text-sm font-extrabold italic sm:text-lg lg:text-2xl" style={{ color: "#fff6d5", textShadow: "0 1px 2px rgba(40, 8, 0, 0.65)" }}>India’s First & Most Trustable Brand</p>
                      <p className="mt-0.5 text-[8px] font-semibold tracking-wide sm:text-[10px] lg:text-xs" style={{ color: "#ffedc4", textShadow: "0 1px 1px rgba(40, 8, 0, 0.45)" }}>Numerology · Astrology · Vastu · Occult & Spiritual Sciences</p>
                    </div>

                    <div className="grid grid-cols-3 divide-x divide-[#b87919] overflow-hidden rounded-lg border border-[#e5b449] bg-gradient-to-r from-[#fff8db] via-[#ffe29a] to-[#fff8db] text-center shadow-sm">
                      <div className="px-1.5 py-1.5 sm:px-3 sm:py-2">
                        <p className="text-[8px] font-extrabold text-[#70140d] sm:text-[10px] lg:text-xs">100% Practical Knowledge</p>
                        <p className="hidden text-[8px] text-[#54351b] sm:block sm:text-[9px]">सीखें और जीवन में लागू करें</p>
                      </div>
                      <div className="px-1.5 py-1.5 sm:px-3 sm:py-2">
                        <p className="text-[8px] font-extrabold text-[#70140d] sm:text-[10px] lg:text-xs">95%+ Accuracy*</p>
                        <p className="hidden text-[8px] text-[#54351b] sm:block sm:text-[9px]">Consultancy claim</p>
                      </div>
                      <div className="px-1.5 py-1.5 sm:px-3 sm:py-2">
                        <p className="text-[8px] font-extrabold text-[#70140d] sm:text-[10px] lg:text-xs">Learn · Consult · Transform</p>
                        <p className="hidden text-[8px] text-[#54351b] sm:block sm:text-[9px]">अपने जीवन को बदलें</p>
                      </div>
                    </div>
                    <p className="text-center text-[8px] font-semibold text-[#6f3b0c]">* As stated in the supplied brand artwork.</p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[#eadfcd] bg-[#fffdf8] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold tracking-widest text-[#8b795f]">
                0{activeSlide + 1} / 04
              </span>
              <div className="hidden h-1 w-20 overflow-hidden rounded-full bg-[#ece3d5] sm:block">
                <motion.div
                  key={activeSlide}
                  initial={{ width: 0 }}
                  animate={{ width: `${((activeSlide + 1) / SLIDE_COUNT) * 100}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full rounded-full bg-[#a97527]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              {activeSlide === 3 && (
                <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noopener noreferrer" aria-label="Visit LEO Family Facebook Page" className="mr-1 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#1877f2] px-3 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm transition hover:bg-[#1264d8] sm:px-4 sm:text-xs">
                  <Facebook className="h-4 w-4" /><span className="hidden sm:inline">Facebook Page</span>
                </a>
              )}
              <div className="mr-1 flex items-center gap-1.5">
                {Array.from({ length: SLIDE_COUNT }, (_, index) => index).map((index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-pressed={activeSlide === index}
                    onClick={() => goTo(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${activeSlide === index ? 'w-8 bg-[#a97527]' : 'w-2.5 bg-[#d7c8ae] hover:bg-[#a97527]/70'}`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => goTo(activeSlide - 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e0d3be] bg-white text-[#664316] transition hover:border-[#a97527] hover:bg-[#f8f0e1]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => goTo(activeSlide + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#a97527] bg-[#a97527] text-white transition hover:bg-[#8e5e1d]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
