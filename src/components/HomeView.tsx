import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ASSETS, PRODUCTS, ACCESSORIES_PRODUCTS, formatINR } from '../data/catalog';
import { PageRoute, Product } from '../types/store';
import { HypericeMark, ProductVisual } from './ProductVisual';

gsap.registerPlugin(ScrollTrigger);

interface HomeViewProps {
  onNavigate: (route: PageRoute, productId?: string, prefilter?: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenEmi: () => void;
}

const HERO_SLIDES = [
  {
    id: 'winter-sale',
    title: 'WINTER SALE',
    subtitle: 'UPTO 30% OFF',
    tagline: 'Beat the Cold. Boost Your Recovery.',
    ctaLabel: 'SHOP NOW',
    targetRoute: 'therapy' as PageRoute,
    bgClass: 'from-[#e5eef6] via-[#f4f8fb] to-[#dbe8f4]',
    darkText: true,
    image: ASSETS.heroLineup,
  },
  {
    id: 'normatec-premier',
    title: 'NORMATEC 3',
    subtitle: 'DYNAMIC AIR COMPRESSION',
    tagline: 'Trusted by Elite Athletes. Revive Legs Faster.',
    ctaLabel: 'EXPLORE RECOVERY',
    targetRoute: 'recovery' as PageRoute,
    bgClass: 'from-[#111317] via-[#1c2026] to-[#0d0f12]',
    darkText: false,
    image: ASSETS.athleteLifestyle,
  },
  {
    id: 'hypervolt-pro',
    title: 'HYPERVOLT 2 PRO',
    subtitle: 'SAVE UPTO 29% OFF',
    tagline: 'Our Strongest Percussion Therapy Device.',
    ctaLabel: 'SHOP HYPERVOLT',
    targetRoute: 'product' as PageRoute,
    productId: 'hypervolt-2-pro',
    bgClass: 'from-[#f2f2f2] via-[#fafafa] to-[#e7e7e7]',
    darkText: true,
    image: ASSETS.heroLineup,
  },
];

const EMI_BANKS = [
  { name: 'HDFC BANK', color: '#004c8f' },
  { name: 'ICICI Bank', color: '#b02a30' },
  { name: 'AXIS BANK', color: '#97144d' },
  { name: 'RBLBANK', color: '#1b3c87' },
  { name: 'SBI', color: '#22409a' },
  { name: 'AMERICAN EXPRESS', color: '#006fcf' },
  { name: 'kotak', color: '#ed1c24' },
  { name: 'FEDERAL BANK', color: '#004b87' },
  { name: 'Standard Chartered', color: '#0f7b3e' },
  { name: 'HSBC', color: '#db0011' },
  { name: 'YES BANK', color: '#005196' },
  { name: 'Bank of Baroda', color: '#f26522' },
  { name: 'IDFC FIRST', color: '#9d1d27' },
  { name: 'IndusInd Bank', color: '#98272a' },
];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onAddToCart, onOpenEmi }) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [emiSlide, setEmiSlide] = useState(0);
  const [accOffset, setAccOffset] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  const trainingKitProducts = [
    PRODUCTS.find((p) => p.id === 'hypervolt-3-pro')!,
    PRODUCTS.find((p) => p.id === 'venom-2-back')!,
    PRODUCTS.find((p) => p.id === 'hypervolt-go-2-black')!,
    PRODUCTS.find((p) => p.id === 'venom-go')!,
  ].filter(Boolean);

  const popularPicks = [
    PRODUCTS.find((p) => p.id === 'hypervolt-go-2-black')!,
    PRODUCTS.find((p) => p.id === 'hypervolt-2-pro')!,
    PRODUCTS.find((p) => p.id === 'hypervolt-2-black')!,
    PRODUCTS.find((p) => p.id === 'hypersphere-go-black')!,
  ].filter(Boolean);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.gsap-stagger-grid').forEach((grid) => {
        const children = grid.querySelectorAll('.gsap-stagger-item');
        if (!children.length) return;
        gsap.fromTo(
          children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroContentRef.current) return;
    gsap.fromTo(
      heroContentRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
    );
  }, [heroIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroIndex];
  const visibleAccessories = [
    ...ACCESSORIES_PRODUCTS.slice(accOffset),
    ...ACCESSORIES_PRODUCTS.slice(0, accOffset),
  ].slice(0, 5);

  return (
    <div ref={rootRef} className="w-full bg-white text-[#141414]">
      {/* 1. HERO CAROUSEL */}
      <section className="relative w-full overflow-hidden border-b border-zinc-200">
        <div
          className={`relative w-full min-h-[360px] sm:min-h-[420px] lg:min-h-[470px] bg-gradient-to-r ${currentSlide.bgClass} transition-colors duration-500`}
        >
          {currentSlide.id === 'winter-sale' && (
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 400"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35 text-[#8cb3d9]"
              fill="none"
            >
              <g stroke="currentColor" strokeWidth="1.5">
                <path d="M90 60v36M72 78h36M77 65l26 26M103 65L77 91" />
                <path d="M460 35v28M446 49h28M450 39l20 20M470 39l-20 20" />
                <path d="M1080 55v34M1063 72h34M1068 60l24 24M1092 60l-24 24" />
                <circle cx="240" cy="48" r="3" fill="currentColor" stroke="none" />
                <circle cx="620" cy="70" r="2.5" fill="currentColor" stroke="none" />
                <circle cx="940" cy="34" r="3" fill="currentColor" stroke="none" />
              </g>
            </svg>
          )}
          <div className="max-w-[1440px] mx-auto px-6 md:px-14 h-full min-h-[360px] sm:min-h-[420px] lg:min-h-[470px] grid grid-cols-1 lg:grid-cols-12 items-center gap-6 py-10">
            {/* Left Copy */}
            <div ref={heroContentRef} className="lg:col-span-5 z-10 text-center lg:text-left">
              <h1
                className={`font-display font-extrabold tracking-tight leading-[0.95] ${
                  currentSlide.darkText ? 'text-[#0a233d]' : 'text-white'
                } text-4xl sm:text-5xl lg:text-[56px]`}
              >
                {currentSlide.title}
              </h1>
              <p
                className={`mt-2 font-display font-bold tracking-wide text-lg sm:text-xl ${
                  currentSlide.darkText ? 'text-[#0e3963]' : 'text-zinc-200'
                }`}
              >
                {currentSlide.subtitle}
              </p>
              <p
                className={`mt-2 text-sm sm:text-[15px] italic ${
                  currentSlide.darkText ? 'text-[#1e4970]' : 'text-zinc-300'
                }`}
              >
                {currentSlide.tagline}
              </p>
              <div className="mt-6 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => onNavigate(currentSlide.targetRoute, currentSlide.productId)}
                  className="px-7 py-2.5 bg-[#a80f3c] hover:bg-[#8c0b31] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  {currentSlide.ctaLabel}
                </button>
              </div>
            </div>

            {/* Right Hardware Lineup Image */}
            <div className="lg:col-span-7 relative flex items-center justify-center">
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[330px] lg:max-h-[400px] object-cover rounded-[4px] shadow-sm"
              />
            </div>
          </div>

          {/* Left / Right Arrows */}
          <button
            type="button"
            onClick={() => setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* 2. YOUR TRAINING KIT */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 pt-10 pb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-[#141414] mb-5">
          Your training kit
        </h2>
        <div className="gsap-stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trainingKitProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onNavigate('product', product.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate('product', product.id)}
              className="gsap-stagger-item group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#f4f4f4] overflow-hidden">
                <ProductVisual
                  visualType={product.visualType}
                  alt={product.name}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                {product.isFsaEligible && (
                  <span className="absolute top-2.5 left-3 text-[10px] font-medium text-zinc-600">
                    FSA/HSA eligible
                  </span>
                )}
                {product.isNew && (
                  <span className="absolute bottom-2 right-2 bg-[#c23b16] text-white text-[10px] font-bold px-2 py-0.5 tracking-wider">
                    NEW
                  </span>
                )}
              </div>
              <div className="pt-3 flex-1 flex flex-col">
                <h3 className="text-[15px] font-bold text-[#141414] group-hover:text-[#a80f3c] transition-colors">
                  {product.name}
                </h3>
                <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                  <span className="text-xs font-semibold text-[#c23b16]">
                    Rs. {product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-zinc-400 line-through">
                    Rs. {product.mrp.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-2 text-xs text-zinc-600 leading-relaxed line-clamp-4">
                  {product.shortDesc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. POPULAR PICKS */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-center text-[#141414] mb-6">
          Popular Picks
        </h2>
        <div className="gsap-stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularPicks.map((product) => (
            <div
              key={product.id}
              className="gsap-stagger-item group relative overflow-hidden bg-[#18181b] flex flex-col justify-between aspect-[3/4]"
            >
              <div
                onClick={() => onNavigate('product', product.id)}
                className="relative flex-1 overflow-hidden cursor-pointer"
              >
                <img
                  src={ASSETS.athleteLifestyle}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />

                {/* Bottom Product Overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-center text-white">
                  <h3 className="font-display font-bold text-lg">{product.name}</h3>
                  <div className="mt-1 flex items-center justify-center gap-2 text-xs tabular-nums">
                    <span className="text-zinc-300 line-through">{formatINR(product.mrp)}</span>
                    <span className="font-bold text-white text-sm">{formatINR(product.price)}</span>
                  </div>
                  <div className="mt-2 inline-block bg-[#991b1b] text-white text-[10px] font-bold px-2.5 py-0.5 tracking-wider">
                    {product.discountPercent}% OFF
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('product', product.id)}
                className="w-full py-2.5 bg-[#3f3f46] hover:bg-black text-white text-[11px] font-semibold tracking-wider uppercase transition-colors cursor-pointer"
              >
                SHOP NOW
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ACCELERATE RECOVERY & WRAP WITH WARMTH SPLIT BANNERS */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Card: Normatec */}
          <div className="relative min-h-[420px] md:min-h-[480px] bg-[#141414] overflow-hidden group">
            <img
              src={ASSETS.athleteLifestyle}
              alt="Accelerate your recovery time with Normatec"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-black/85" />
            <div className="relative z-10 h-full min-h-[420px] md:min-h-[480px] p-6 md:p-8 flex flex-col justify-between text-white">
              <div className="max-w-md">
                <h3 className="font-display font-bold text-xl md:text-2xl">
                  Accelerate your recovery time
                </h3>
                <p className="mt-1.5 text-xs text-zinc-200 leading-relaxed">
                  Trusted by the worlds most elite athletes. Increase your circulation and reduce
                  swelling with Normatec.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('recovery')}
                  className="mt-4 px-5 py-1.5 bg-white text-[#141414] hover:bg-zinc-200 text-xs font-semibold rounded-full transition-colors cursor-pointer"
                >
                  Shop
                </button>
              </div>

              <div className="space-y-1.5 text-xs font-semibold">
                {[
                  { label: 'Normatec Premier', id: 'normatec-premier' },
                  { label: 'Normatec 3 Hip', id: 'normatec-3-hip-attachment' },
                  { label: 'Normatec Go', id: 'normatec-go' },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => onNavigate('product', link.id)}
                    className="flex items-center gap-1.5 text-white hover:underline cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card: Venom */}
          <div className="relative min-h-[420px] md:min-h-[480px] bg-[#141414] overflow-hidden group">
            <img
              src={ASSETS.heroLineup}
              alt="Wrap with warmth Venom heat and vibration"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/35 to-black/85" />
            <div className="relative z-10 h-full min-h-[420px] md:min-h-[480px] p-6 md:p-8 flex flex-col justify-between text-white">
              <div className="max-w-md">
                <h3 className="font-display font-bold text-xl md:text-2xl">Wrap with warmth</h3>
                <p className="mt-1.5 text-xs text-zinc-200 leading-relaxed">
                  Reduce soreness and increase your range motion with the power of heat and
                  vibration massage.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('therapy', undefined, 'Venom')}
                  className="mt-4 px-5 py-1.5 bg-white text-[#141414] hover:bg-zinc-200 text-xs font-semibold rounded-full transition-colors cursor-pointer"
                >
                  Shop
                </button>
              </div>

              <div className="space-y-1.5 text-xs font-semibold">
                {[
                  { label: 'Venom 2 Back', id: 'venom-2-back' },
                  { label: 'Venom 2 Shoulder', id: 'venom-2-shoulder' },
                  { label: 'Venom 2 Leg', id: 'venom-2-leg' },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => onNavigate('product', link.id)}
                    className="flex items-center gap-1.5 text-white hover:underline cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHOP BY THERAPY */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-[#141414] mb-5">
          Shop by therapy
        </h2>
        <div className="gsap-stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: 'Air compression',
              desc: 'Dynamic air compression flushes fatigue, boosts circulation, and accelerates recovery between and after training.',
              cta: 'Shop Normatec',
              visual: 'normatec-boots' as Product['visualType'],
              route: 'recovery' as PageRoute,
            },
            {
              title: 'Percussion',
              desc: 'Rapid, targeted pulses drive deep into muscle to release tension, increase circulation, and help you move more freely.',
              cta: 'Shop Hypervolt',
              visual: 'hypervolt-pro' as Product['visualType'],
              route: 'therapy' as PageRoute,
              filter: 'Hypervolt',
            },
            {
              title: 'Heat',
              desc: 'Consistent, controlled heat loosens tight muscles and increases blood flow to prep the body for movement.',
              cta: 'Shop Venom',
              visual: 'venom-back' as Product['visualType'],
              route: 'therapy' as PageRoute,
              filter: 'Venom',
            },
            {
              title: 'Vibration',
              desc: 'High-frequency vibration wakes up muscles, improves activation, and enhances range of motion before and after activity.',
              cta: 'Shop Hypersphere',
              visual: 'hypersphere-go' as Product['visualType'],
              route: 'therapy' as PageRoute,
              filter: 'Hypersphere',
            },
          ].map((card) => (
            <div
              key={card.title}
              onClick={() => onNavigate(card.route, undefined, card.filter)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate(card.route, undefined, card.filter)}
              className="gsap-stagger-item group grid grid-cols-12 gap-3 items-start cursor-pointer"
            >
              <div className="col-span-6 relative aspect-[4/5] bg-[#f4f4f4] overflow-hidden">
                <ProductVisual
                  visualType={card.visual}
                  alt={card.title}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#141414] text-white text-[10px] font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                  {card.cta}
                </span>
              </div>
              <div className="col-span-6 pt-1">
                <h3 className="text-sm font-bold text-[#141414] group-hover:text-[#a80f3c] transition-colors">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[11px] text-zinc-600 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. ZERO COST EMI BANNER */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-4">
        <div className="relative bg-gradient-to-r from-[#0e3468] via-[#13468a] to-[#1a56a8] text-white px-6 md:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 overflow-hidden">
          <button
            type="button"
            onClick={() => setEmiSlide((s) => (s === 0 ? 1 : 0))}
            aria-label="Previous EMI offer"
            className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/35 hover:bg-black/60 items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="lg:col-span-5 text-center lg:text-left pl-0 sm:pl-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-100">
              SHOP EASY AT
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mt-0.5">
              ZERO COST EMI
            </h2>
            <p className="text-sm font-semibold tracking-wide text-blue-50 mt-0.5">
              ON ALL CREDIT CARDS
            </p>
            <p className="text-[10px] italic text-blue-200 mt-2 leading-relaxed">
              HDFC, ICICI, Axis, State Bank of India, American express, Rbl bank, Kotak, IndusInd
              bank, HSBC, Standard bank, Yes Bank, Bob Bank, Federal Bank, Idfc bank
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[3px] p-4 shadow-sm">
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 items-center">
              {(emiSlide === 0 ? EMI_BANKS : [...EMI_BANKS].reverse()).map((bank) => (
                <button
                  key={bank.name}
                  type="button"
                  onClick={onOpenEmi}
                  className="h-9 px-2 border border-zinc-200 rounded-[2px] flex items-center justify-center text-[10px] font-extrabold tracking-tight hover:border-blue-500 transition-colors cursor-pointer truncate"
                  style={{ color: bank.color }}
                >
                  {bank.name}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEmiSlide((s) => (s === 0 ? 1 : 0))}
            aria-label="Next EMI offer"
            className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/35 hover:bg-black/60 items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 7. SPECIAL OFFERS 2-COLUMN BANNERS */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Save up to 6000 */}
          <div className="relative h-56 md:h-64 bg-[#18181b] overflow-hidden group">
            <img
              src={ASSETS.venomWrap}
              alt="Save up to ₹6,000 on Venom"
              referrerPolicy="no-referrer"
              className="absolute right-0 top-0 h-full w-3/5 object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#18181b] via-[#18181b]/90 to-transparent" />
            <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-center text-white">
              <span className="inline-block w-fit bg-[#b91c1c] text-[10px] font-bold px-2.5 py-0.5 tracking-widest uppercase">
                SPECIAL OFFER
              </span>
              <p className="mt-3 text-lg font-display font-bold">SAVE UPTO</p>
              <p className="font-display font-extrabold text-3xl md:text-4xl tabular-nums">
                ₹6,000
              </p>
              <button
                type="button"
                onClick={() => onNavigate('therapy', undefined, 'Venom')}
                className="mt-4 w-fit px-5 py-1.5 bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[11px] font-bold tracking-wider uppercase cursor-pointer transition-colors"
              >
                SHOP NOW
              </button>
            </div>
          </div>

          {/* Save up to 4000 */}
          <div className="relative h-56 md:h-64 bg-[#18181b] overflow-hidden group">
            <img
              src={ASSETS.hypervoltPro}
              alt="Save up to ₹4,000 on Hypervolt"
              referrerPolicy="no-referrer"
              className="absolute right-0 top-0 h-full w-3/5 object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#18181b] via-[#18181b]/90 to-transparent" />
            <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-center text-white">
              <span className="inline-block w-fit bg-[#b91c1c] text-[10px] font-bold px-2.5 py-0.5 tracking-widest uppercase">
                SPECIAL OFFER
              </span>
              <p className="mt-3 text-lg font-display font-bold">SAVE UPTO</p>
              <p className="font-display font-extrabold text-3xl md:text-4xl tabular-nums">
                ₹4,000
              </p>
              <button
                type="button"
                onClick={() => onNavigate('therapy', undefined, 'Hypervolt')}
                className="mt-4 w-fit px-5 py-1.5 bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[11px] font-bold tracking-wider uppercase cursor-pointer transition-colors"
              >
                SHOP NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EXPLORE BY PRODUCTS BENTO GRID */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-[#141414] mb-5">
          Explore By Products
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Tall Left Hero Card: Built Different / Hypervolt */}
          <button
            type="button"
            onClick={() => onNavigate('therapy', undefined, 'Hypervolt')}
            className="lg:col-span-5 relative min-h-[380px] lg:min-h-[500px] bg-[#18181b] overflow-hidden group text-left cursor-pointer flex flex-col justify-between"
          >
            <img
              src={ASSETS.athleteLifestyle}
              alt="Hypervolt Built Different"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80" />
            <div className="relative z-10 p-6 flex items-start justify-between w-full text-white">
              <HypericeMark className="w-12 h-8 text-white" />
              <span className="font-display font-bold text-2xl md:text-3xl leading-tight text-right">
                Built
                <br />
                different
              </span>
            </div>
            <div className="relative z-10 w-full bg-[#3f3f46]/95 group-hover:bg-black transition-colors py-2.5 px-4 flex items-center justify-center gap-2 text-white text-xs font-semibold">
              <span>Hypervolt</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Right 2x2 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Normatec', route: 'recovery' as PageRoute, img: ASSETS.normatecBoots, pos: 'object-center' },
              { label: 'Venom', route: 'therapy' as PageRoute, filter: 'Venom', img: ASSETS.venomWrap, pos: 'object-center' },
              { label: 'Vyper', route: 'therapy' as PageRoute, filter: 'Vyper', img: ASSETS.vyperSphere, pos: 'object-left' },
              { label: 'Hypersphere', route: 'therapy' as PageRoute, filter: 'Hypersphere', img: ASSETS.vyperSphere, pos: 'object-[82%_62%] scale-125' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.route, undefined, item.filter)}
                className="relative min-h-[220px] lg:min-h-[242px] bg-[#f4f4f4] overflow-hidden group cursor-pointer flex flex-col justify-end"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${item.pos} group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="relative z-10 w-full bg-[#3f3f46]/95 group-hover:bg-black transition-colors py-2.5 px-4 flex items-center justify-center gap-2 text-white text-xs font-semibold">
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ACCESSORIES CAROUSEL */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-[#141414] mb-5">
          Accessories
        </h2>
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setAccOffset((prev) => (prev - 1 + ACCESSORIES_PRODUCTS.length) % ACCESSORIES_PRODUCTS.length)
            }
            aria-label="Previous accessories"
            className="hidden md:flex absolute -left-3 top-1/3 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {visibleAccessories.map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate('product', item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate('product', item.id)}
                className="group border border-zinc-200 bg-white p-3 hover:shadow-md transition-shadow cursor-pointer flex flex-col"
              >
                <div className="aspect-square bg-[#f4f4f4] overflow-hidden mb-3">
                  <ProductVisual
                    visualType={item.visualType}
                    alt={item.name}
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-center flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                      HYPERICE
                    </p>
                    <h3 className="mt-1 text-xs font-semibold text-[#141414] line-clamp-2">
                      {item.name}
                    </h3>
                  </div>
                  <div className="mt-2 flex items-center justify-center gap-1.5 text-xs tabular-nums">
                    <span className="text-zinc-400 line-through">
                      {formatINR(item.mrp)}/-
                    </span>
                    <span className="font-bold text-[#c23b16]">
                      {formatINR(item.price)}/-
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAccOffset((prev) => (prev + 1) % ACCESSORIES_PRODUCTS.length)}
            aria-label="Next accessories"
            className="hidden md:flex absolute -right-3 top-1/3 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 10. WHAT ARE MASSAGE GUNS BEST FOR? BANNER */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-6">
        <div className="bg-black text-white rounded-xl grid grid-cols-1 lg:grid-cols-12 items-center overflow-hidden">
          <div className="lg:col-span-7 p-8 md:p-14">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-tight uppercase">
              WHAT ARE MASSAGE GUNS BEST FOR?
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('learn-more')}
              className="mt-6 px-5 py-2 border border-[#8b7355] text-[#d6c2a3] hover:bg-[#8b7355] hover:text-white text-xs font-medium rounded-[4px] transition-colors cursor-pointer"
            >
              Know More
            </button>
          </div>
          <div className="lg:col-span-5 h-60 lg:h-72 relative overflow-hidden">
            <img
              src={ASSETS.hypervoltPro}
              alt="Hypervolt Percussion Therapy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-90"
            />
          </div>
        </div>
      </section>

      {/* 11. OUR TRENDING PRODUCT: NORMATEC 3 LEGS */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <p className="text-xs font-bold text-[#c23b16]">Our Trending Product</p>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-[#141414]">
              Normatec 3 Legs
            </h2>
            <p className="text-xs md:text-sm text-zinc-600 leading-relaxed max-w-xl">
              Normatec 3 is the next evolution of the iconic Normatec series, using dynamic air
              compression to advance your wellness, recover faster, improve your training, and
              maximize your performance. Normatec&apos;s patented precision pulse technology helps to
              increase circulation, revive muscles, and reduce swelling and has long been the choice
              of elite athletes and consumers throughout the globe.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('product', 'normatec-3-leg-package')}
                className="px-6 py-2.5 bg-[#0e747a] hover:bg-[#0a5a5f] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
              >
                SHOP NOW
              </button>
              <button
                type="button"
                onClick={() => {
                  const p = PRODUCTS.find((item) => item.id === 'normatec-3-leg-package');
                  if (p) onAddToCart(p);
                }}
                className="px-5 py-2.5 border border-zinc-300 hover:border-black text-xs font-semibold transition-colors cursor-pointer"
              >
                Quick Add to Bag
              </button>
            </div>
          </div>

          <div
            onClick={() => onNavigate('product', 'normatec-3-leg-package')}
            className="lg:col-span-6 bg-[#f4f4f4] aspect-[16/10] overflow-hidden cursor-pointer group"
          >
            <img
              src={ASSETS.normatecBoots}
              alt="Normatec 3 Legs Compression Boots"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* 12. AMBASSADOR SECTION */}
      <section className="gsap-reveal max-w-[1440px] mx-auto px-4 md:px-8 pt-6 pb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-[#141414] mb-5">
          Ambassador
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              name: 'Virat Kohli',
              discipline: 'Cricket · Team Hyperice India',
              quote: 'Recovery is just as critical as every hour spent in the nets.',
              action: () => onNavigate('virat-kohli'),
            },
            {
              name: 'Naomi Osaka',
              discipline: 'Championship Tennis · Global Ambassador',
              quote: 'Hypervolt and Normatec keep me court-ready through back-to-back tournaments.',
              action: () => onNavigate('recovery'),
            },
            {
              name: 'Erling Haaland',
              discipline: 'Elite Football · Performance Partner',
              quote: 'Consistent compression and percussion keep my legs explosive match after match.',
              action: () => onNavigate('therapy'),
            },
          ].map((athlete, idx) => (
            <div
              key={athlete.name}
              onClick={athlete.action}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && athlete.action()}
              className="group relative h-72 bg-[#141414] overflow-hidden cursor-pointer"
            >
              <img
                src={idx === 1 ? ASSETS.heroLineup : ASSETS.athleteLifestyle}
                alt={athlete.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[11px] text-zinc-300">{athlete.discipline}</p>
                <h3 className="font-display font-bold text-xl mt-0.5">{athlete.name}</h3>
                <p className="mt-1 text-xs text-zinc-200 line-clamp-2">{athlete.quote}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
