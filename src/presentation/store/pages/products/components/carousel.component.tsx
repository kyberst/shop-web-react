import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Shield, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Slide {
  id: number;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  tagline: string;
  ctaText: string;
  overlayGradient: string;
  bgImage: string;
  accentIcon: React.ReactNode;
}

export const Carousel: React.FC<{ onCtaClick?: (slideId: number) => void }> = ({ onCtaClick }) => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const [isHover, setIsHover] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slides: Slide[] = [
    {
      id: 1,
      badge: t('store.carousel.slide1.badge', { defaultValue: 'LIMITED TIME DEAL' }),
      badgeColor: 'bg-gradient-to-r from-amber-500 to-orange-600 shadow-md shadow-orange-500/30',
      title: t('store.carousel.slide1.title', { defaultValue: 'Mega Sourcing Festival 2026' }),
      subtitle: t('store.carousel.slide1.subtitle', { defaultValue: 'Get up to 70% off sourcing directly from verified manufacturers. Secure payments & trade assurance on all orders.' }),
      tagline: t('store.carousel.slide1.tagline', { defaultValue: 'Trade Assurance Covered Worldwide' }),
      ctaText: t('store.carousel.slide1.ctaText', { defaultValue: 'Source Mega Deals' }),
      overlayGradient: 'from-orange-950/95 via-orange-900/85 to-transparent',
      bgImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1200&auto=format&fit=crop',
      accentIcon: <Shield className="w-20 h-20 text-orange-400/20 animate-pulse" />,
    },
    {
      id: 2,
      badge: t('store.carousel.slide2.badge', { defaultValue: 'VERIFIED NETWORK' }),
      badgeColor: 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-500/30',
      title: t('store.carousel.slide2.title', { defaultValue: 'Direct From Premium Factories' }),
      subtitle: t('store.carousel.slide2.subtitle', { defaultValue: 'Partner with top-tier suppliers audited by SGS & TÜV Rheinland. Inspect factory credentials and capacities instantly.' }),
      tagline: t('store.carousel.slide2.tagline', { defaultValue: '100% Inspected & Audited Facilities' }),
      ctaText: t('store.carousel.slide2.ctaText', { defaultValue: 'View Suppliers' }),
      overlayGradient: 'from-blue-950/95 via-slate-900/85 to-transparent',
      bgImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
      accentIcon: <CheckCircle className="w-20 h-20 text-blue-400/20 animate-pulse" />,
    },
    {
      id: 3,
      badge: t('store.carousel.slide3.badge', { defaultValue: 'INTELLIGENT TRADE' }),
      badgeColor: 'bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-md shadow-purple-500/30',
      title: t('store.carousel.slide3.title', { defaultValue: 'AI-Powered Sourcing Agent' }),
      subtitle: t('store.carousel.slide3.subtitle', { defaultValue: 'Tell our smart AI Sourcing Chat exactly what your business requires. Receive instant matching and automated custom quotes.' }),
      tagline: t('store.carousel.slide3.tagline', { defaultValue: 'Smart RFQ Matches in Seconds' }),
      ctaText: t('store.carousel.slide3.ctaText', { defaultValue: 'Launch Sourcing AI' }),
      overlayGradient: 'from-purple-950/95 via-fuchsia-950/85 to-transparent',
      bgImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop',
      accentIcon: <Sparkles className="w-20 h-20 text-purple-400/20 animate-pulse" />,
    },
  ];

  const handleNext = () => setCurrent((prev) => (prev + 1) % slides.length);
  const handlePrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (!isHover) {
      timerRef.current = setInterval(handleNext, 5000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHover]);

  return (
    <div 
      className="relative w-full rounded-[28px] overflow-hidden shadow-2xl shadow-gray-200/80 mb-10 h-[380px] sm:h-[350px] md:h-[380px] group border border-gray-100"
      onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
          style={{ backgroundImage: `url(${slides[current].bgImage})` }}
          className="absolute inset-0 bg-cover bg-center flex flex-col justify-center px-6 sm:px-12 md:px-16 lg:px-20 text-white"
        >
          <div className={`absolute inset-0 bg-gradient-to-r ${slides[current].overlayGradient} mix-blend-multiply`} />
          <div className="absolute inset-0 bg-linear-to-t from-gray-950/60 via-transparent to-transparent" />
          
          <div className="max-w-2xl z-10 flex flex-col gap-3 sm:gap-4 items-start">
            <span className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-black tracking-widest uppercase text-white ${slides[current].badgeColor}`}>
              {slides[current].badge}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight drop-shadow-md">
              {slides[current].title}
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-gray-100/95 leading-relaxed font-medium max-w-xl drop-shadow-sm">
              {slides[current].subtitle}
            </p>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-white/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{slides[current].tagline}</span>
            </div>
            <button
              onClick={() => onCtaClick?.(slides[current].id)}
              className="mt-2 px-6 sm:px-8 py-3 bg-white text-gray-900 hover:text-white hover:bg-transparent border border-white rounded-full font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 transition-all cursor-pointer"
            >
              <span>{slides[current].ctaText}</span>
              <ArrowRight size={14} className="stroke-[3px]" />
            </button>
          </div>
          <div className="absolute right-12 md:right-20 lg:right-28 bottom-1/2 translate-y-1/2 hidden md:block opacity-35 scale-125 z-10">
            {slides[current].accentIcon}
          </div>
        </motion.div>
      </AnimatePresence>

      <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/20 hover:bg-[#FF6A00] text-white flex items-center justify-center backdrop-blur-xs hover:scale-105 active:scale-95 transition-all opacity-0 group-hover:opacity-100 cursor-pointer z-20">
        <ChevronLeft size={22} className="stroke-[2.5]" />
      </button>
      <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/20 hover:bg-[#FF6A00] text-white flex items-center justify-center backdrop-blur-xs hover:scale-105 active:scale-95 transition-all opacity-0 group-hover:opacity-100 cursor-pointer z-20">
        <ChevronRight size={22} className="stroke-[2.5]" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-20 bg-black/10 px-3.5 py-1.5 rounded-full backdrop-blur-xs">
        {slides.map((_, idx) => (
          <button key={idx} onClick={() => setCurrent(idx)} className={`h-2 rounded-full transition-all duration-300 ${idx === current ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/75'}`} />
        ))}
      </div>
    </div>
  );
};
