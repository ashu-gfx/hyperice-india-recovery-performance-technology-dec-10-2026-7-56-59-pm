import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Play, Clock, CheckCircle2 } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { PageRoute } from '../types/store';

gsap.registerPlugin(ScrollTrigger);

interface LearnMoreViewProps {
  onNavigate: (route: PageRoute, productId?: string) => void;
}

interface RoutineModalData {
  title: string;
  instructor: string;
  duration: string;
  device: string;
  productId: string;
  steps: string[];
}

export const LearnMoreView: React.FC<LearnMoreViewProps> = ({ onNavigate }) => {
  const [activeGuide, setActiveGuide] = useState<RoutineModalData | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.learn-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const openGuide = (guide: RoutineModalData) => setActiveGuide(guide);

  return (
    <div ref={rootRef} className="w-full bg-white text-[#141414]">
      {/* 1. DARK HERO: HOW TO USE YOUR HYPERICE DEVICES */}
      <section className="bg-[#18181b] text-white">
        <div className="max-w-[1280px] mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08]">
              How to use your Hyperice devices
            </h1>
            <div className="w-16 h-[1px] bg-white/30" />
            <p className="text-sm text-zinc-300 leading-relaxed max-w-md">
              Unpack some of our top products with industry experts and Hyperice Performance
              advisors, who are here to help you get the most out of your new tech.
            </p>
          </div>
          <div className="lg:col-span-7 overflow-hidden">
            <img
              src={ASSETS.athleteLifestyle}
              alt="Athletes using Hyperice recovery devices"
              referrerPolicy="no-referrer"
              className="w-full h-[280px] md:h-[360px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. TWO-COLUMN EDITORIAL: MASSAGE GUNS & HYPERSPHERE MINI */}
      <section className="learn-reveal max-w-[1280px] mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="space-y-4">
            <div className="aspect-[4/4.3] bg-[#f4f4f4] overflow-hidden">
              <img
                src={ASSETS.athleteLifestyle}
                alt="What do massage guns do?"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h2 className="font-display font-bold text-xl">What do massage guns do?</h2>
            <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
              Learn more about the Hypervolt line and how these massage guns can help you reach
              your full potential by increasing your range of motion and reducing muscle fatigue.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'What do massage guns do?',
                  instructor: 'Hyperice Performance Lab',
                  duration: '4 min guide',
                  device: 'Hypervolt 2 / 2 Pro',
                  productId: 'hypervolt-2-pro',
                  steps: [
                    'Select Speed 1 or 2 for pre-workout muscle activation (30 seconds per muscle group).',
                    'Glide the flat or ball attachment along quads, hamstrings, and calves without forcing pressure.',
                    'Watch the Pressure Sensor ring—maintain steady 1–2 LED engagement for optimal blood flow.',
                    'Post-session, use Speed 3–5 for 60–90 seconds per sore muscle to flush stiffness.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-zinc-400 hover:border-black text-xs font-medium transition-colors cursor-pointer"
            >
              Explore Now
            </button>
          </article>

          <article className="space-y-4">
            <div className="aspect-[4/4.3] bg-[#f4f4f4] overflow-hidden">
              <img
                src={ASSETS.vyperSphere}
                alt="Routine: Hypersphere Mini maintenance with Joe Holder"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h2 className="font-display font-bold text-xl">
              Routine: Hypersphere Mini maintenance with Joe Holder
            </h2>
            <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
              Give your muscles the daily relief they&apos;ve been asking for with percussion massage
              from the Hypervolt 2. With three speeds of percussion and our patented QuietGlide™
              technology.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'Hypersphere Maintenance Routine',
                  instructor: 'Joe Holder · Nike Master Trainer',
                  duration: '6 min session',
                  device: 'Hypersphere Go',
                  productId: 'hypersphere-go-black',
                  steps: [
                    'Start standing barefoot with Hypersphere Go under the arch of your foot at Level 1.',
                    'Roll slowly from heel to forefoot for 45 seconds per side to release plantar tension.',
                    'Seated on a mat, place the sphere under piriformis/glutes and breathe through trigger points.',
                    'Finish with upper-trap wall pin release for 30 seconds per shoulder.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-zinc-400 hover:border-black text-xs font-medium transition-colors cursor-pointer"
            >
              Watch Now
            </button>
          </article>
        </div>
      </section>

      {/* 3. DARK BAND: DISCOVER THE NEW HYPERVOLTS */}
      <section className="learn-reveal bg-[#18181b] text-white">
        <div className="max-w-[1280px] mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display font-bold text-3xl lg:text-[40px] leading-[1.1]">
              Discover the new Hypervolts
            </h2>
            <div className="w-14 h-[1px] bg-white/30" />
            <p className="text-sm text-zinc-300 leading-relaxed">
              Hyperice Founder, Anthony Katz, breaks down the all new Hypervolt 2 and Hypervolt 2 Pro
              explaining some of the key differences and features between each model.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'Hypervolt 2 vs Hypervolt 2 Pro Breakdown',
                  instructor: 'Anthony Katz · Hyperice Founder',
                  duration: '5 min walkthrough',
                  device: 'Hypervolt Lineup',
                  productId: 'hypervolt-2-pro',
                  steps: [
                    'Hypervolt 2 weighs 1.8 lbs with a 60W motor and 3 speeds — ideal for daily fitness.',
                    'Hypervolt 2 Pro upgrades to a 90W brushless motor, 5-speed digital dial, and removable battery.',
                    'Both sync via Bluetooth® with HyperSmart™ guided routines in the Hyperice App.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-white/40 hover:bg-white hover:text-black text-xs font-medium transition-colors cursor-pointer"
            >
              Watch Now
            </button>
          </div>
          <div className="lg:col-span-7 relative overflow-hidden">
            <img
              src={ASSETS.hypervoltPro}
              alt="Discover the new Hypervolts"
              referrerPolicy="no-referrer"
              className="w-full h-[270px] md:h-[340px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. TWO-COLUMN EDITORIAL: KELLY STARRETT & TIA-CLAIR TOOMEY-ORR */}
      <section className="learn-reveal max-w-[1280px] mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="space-y-4">
            <div className="aspect-[4/4.2] bg-[#f4f4f4] overflow-hidden">
              <img
                src={ASSETS.heroLineup}
                alt="Get the most out of your new massage gun"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h2 className="font-display font-bold text-xl">
              Get the most out of your new massage gun
            </h2>
            <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
              Hyperice Performance Advisor and Physical Therapist, Kelly Starrett, gives his advice
              on how to best use your Hypervolt to ensure you make the most out of your warm up and
              recovery sessions.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'Mobility & Tissue Prep Protocol',
                  instructor: 'Dr. Kelly Starrett · Physical Therapist',
                  duration: '7 min masterclass',
                  device: 'Hypervolt 2 Pro',
                  productId: 'hypervolt-2-pro',
                  steps: [
                    'Target tissue upstream and downstream of stiff joints rather than hammering directly on bone.',
                    'Pair percussion with active joint flexion—sweep your knee while treating the quad.',
                    'Limit single-spot holds to 10–15 seconds before sweeping broadly along muscle fibers.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-zinc-400 hover:border-black text-xs font-medium transition-colors cursor-pointer"
            >
              Learn More
            </button>
          </article>

          <article className="space-y-4">
            <div className="aspect-[4/4.2] bg-[#f4f4f4] overflow-hidden">
              <img
                src={ASSETS.normatecBoots}
                alt="Routine: Normatec recovery with Tia-Clair Toomey-Orr"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h2 className="font-display font-bold text-xl">
              Routine: Normatec recovery with Tia-Clair Toomey-Orr
            </h2>
            <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
              See how CrossFit Champion Tia-Clair Toomey-Orr uses the Normatec to stay at the top of
              her game and discover some of her top recovery tips.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'Post-Competition Leg Flush Routine',
                  instructor: 'Tia-Clair Toomey-Orr · World Champion',
                  duration: '25 min compression',
                  device: 'Normatec 3 Leg System',
                  productId: 'normatec-3-leg-package',
                  steps: [
                    'Set compression to Level 5 for 25 minutes immediately following high-volume leg sessions.',
                    'Activate ZoneBoost™ on Zone 3 (knee/upper calf) after heavy squats or track intervals.',
                    'Hydrate with electrolytes while Normatec pulses clear metabolic fatigue.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-zinc-400 hover:border-black text-xs font-medium transition-colors cursor-pointer"
            >
              Watch Now
            </button>
          </article>
        </div>
      </section>

      {/* 5. DARK BAND: HOW TO USE NORMATEC BOOTS */}
      <section className="learn-reveal bg-[#18181b] text-white">
        <div className="max-w-[1280px] mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display font-bold text-3xl lg:text-[40px] leading-[1.1]">
              How to use Normatec boots
            </h2>
            <div className="w-14 h-[1px] bg-white/30" />
            <p className="text-sm text-zinc-300 leading-relaxed">
              Here to help you get started with your first Normatec session. Head to our YouTube
              channel to see how to use your control unit and the best tips on how to get into your
              legs, arms or hips recovery system.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'First-Time Normatec Setup Guide',
                  instructor: 'HyperCare Product Specialists',
                  duration: '3 min setup',
                  device: 'Normatec 3',
                  productId: 'normatec-3-leg-package',
                  steps: [
                    'Attach the junction box tightly into the control unit until you hear a firm click.',
                    'Zip into both leg sleeves comfortably—leave no folds or twists along the hose line.',
                    'Press Power, select Level 3–5 for your first session, and relax for 20–30 minutes.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-white/40 hover:bg-white hover:text-black text-xs font-medium transition-colors cursor-pointer"
            >
              Watch Now
            </button>
          </div>
          <div className="lg:col-span-7 overflow-hidden">
            <img
              src={ASSETS.normatecBoots}
              alt="How to use Normatec boots"
              referrerPolicy="no-referrer"
              className="w-full h-[270px] md:h-[340px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. HYPERICE APP 3-COLUMN FEATURE STRIP */}
      <section className="learn-reveal max-w-[1140px] mx-auto px-6 py-14">
        <h2 className="font-display font-bold text-2xl md:text-3xl text-center text-[#141414] mb-10">
          Get more out of your tech with the Hyperice App
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Expert guidance',
              desc: 'Hear from experts like Physical Therapist Kelly Starrett and Nike Master Trainer Joe Holder on their latest wellness tips and how to best use your devices.',
              img: ASSETS.athleteLifestyle,
            },
            {
              title: 'Automated Bluetooth control',
              desc: 'Connect your Hyperice Bluetooth devices to the App for automated control and adjustment of percussion or vibration speeds via guided routines.',
              img: ASSETS.hypervoltPro,
            },
            {
              title: 'Athlete stories',
              desc: 'Explore top stories from #TeamHyperice and learn how their favorite products help keep their bodies ready for competition and success both on and off the field.',
              img: ASSETS.venomWrap,
            },
          ].map((col) => (
            <div key={col.title} className="space-y-3">
              <div className="aspect-[3/4] bg-[#f4f4f4] overflow-hidden">
                <img
                  src={col.img}
                  alt={col.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-sm">{col.title}</h3>
              <p className="text-[11px] text-zinc-600 leading-relaxed">{col.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TWO-COLUMN: KATE COURTNEY & WHY NOTHING BEATS NORMATEC */}
      <section className="learn-reveal max-w-[1280px] mx-auto px-6 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="space-y-4">
            <div className="aspect-[4/4.2] bg-[#f4f4f4] overflow-hidden">
              <img
                src={ASSETS.athleteLifestyle}
                alt="Routine: Hypervolt for leg fatigue with Kate Courtney"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-display font-bold text-xl">
              Routine: Hypervolt for leg fatigue with Kate Courtney
            </h2>
            <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
              Mountain Bike Champion, Kate Courtney, takes you through the perfect Hypervolt leg
              routine to help you cool down faster after an intense workout.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'Hypervolt Leg Fatigue Cool-Down',
                  instructor: 'Kate Courtney · Mountain Bike World Champion',
                  duration: '8 min leg sweep',
                  device: 'Hypervolt 2',
                  productId: 'hypervolt-2-black',
                  steps: [
                    'Attach the cushioned ball head and start at Speed 2 along the outer IT band and quads.',
                    'Switch to the fork attachment to gently track along either side of the Achilles tendon.',
                    'Finish with 45 seconds per calf to restore ankle dorsiflexion.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-zinc-400 hover:border-black text-xs font-medium transition-colors cursor-pointer"
            >
              Watch Now
            </button>
          </article>

          <article className="space-y-4">
            <div className="aspect-[4/4.2] bg-[#f4f4f4] overflow-hidden">
              <img
                src={ASSETS.normatecBoots}
                alt="Learn why nothing beats Normatec"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-display font-bold text-xl">Learn why nothing beats Normatec</h2>
            <p className="text-xs md:text-sm text-zinc-600 leading-relaxed">
              Explore the top benefits of Normatec massage and why top athletes, celebrities and
              consumers swear by this dynamic air compression massage.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('recovery')}
              className="px-4 py-1.5 border border-zinc-400 hover:border-black text-xs font-medium transition-colors cursor-pointer"
            >
              Learn More
            </button>
          </article>
        </div>
      </section>

      {/* 8. DARK BAND: HOW TO OPERATE YOUR VENOM BACK */}
      <section className="learn-reveal bg-[#18181b] text-white">
        <div className="max-w-[1280px] mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display font-bold text-3xl lg:text-[40px] leading-[1.1]">
              How to operate your Venom Back
            </h2>
            <div className="w-14 h-[1px] bg-white/30" />
            <p className="text-sm text-zinc-300 leading-relaxed">
              Learn how to adjust the heat and vibration settings on your new Venom product and how
              to best strap your Venom Back, Venom Shoulder or Venom Leg onto your body.
            </p>
            <button
              type="button"
              onClick={() =>
                openGuide({
                  title: 'Venom 2 Back Heat & Vibration Guide',
                  instructor: 'HyperCare Product Team',
                  duration: '4 min guide',
                  device: 'Venom 2 Back',
                  productId: 'venom-2-back',
                  steps: [
                    'Wrap snugly around the lumbar region with the control pod positioned upright on your left hip.',
                    'Tap the heat button to cycle through 45°C, 50°C, and 55°C HyperHeat™ warmth.',
                    'Add constant, pulsing, or wave vibration patterns for up to 15 minutes per session.',
                  ],
                })
              }
              className="px-4 py-1.5 border border-white/40 hover:bg-white hover:text-black text-xs font-medium transition-colors cursor-pointer"
            >
              Watch Now
            </button>
          </div>
          <div className="lg:col-span-7 overflow-hidden">
            <img
              src={ASSETS.venomWrap}
              alt="How to operate your Venom Back"
              referrerPolicy="no-referrer"
              className="w-full h-[270px] md:h-[340px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROUTINE GUIDE MODAL */}
      {activeGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <div className="bg-white text-[#141414] max-w-lg w-full p-6 shadow-2xl space-y-4 relative">
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              aria-label="Close guide"
              className="absolute top-4 right-4 p-1 text-zinc-500 hover:text-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs text-[#a80f3c] font-semibold">
              <Play className="w-4 h-4 fill-current" />
              <span>Guided Recovery Session</span>
            </div>
            <h3 className="font-display font-bold text-xl pr-6">{activeGuide.title}</h3>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
              <span>{activeGuide.instructor}</span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeGuide.duration}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeGuide.device}</span>
            </div>

            <div className="border-t border-zinc-200 pt-4 space-y-3">
              {activeGuide.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#0e747a] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex items-center justify-end gap-3 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="px-4 py-2 text-xs font-medium text-zinc-600 hover:text-black cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = activeGuide.productId;
                  setActiveGuide(null);
                  onNavigate('product', id);
                }}
                className="px-5 py-2 bg-[#a80f3c] hover:bg-[#8c0b31] text-white text-xs font-semibold cursor-pointer"
              >
                Shop {activeGuide.device}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
