import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ApplicationForm } from "@/components/ApplicationForm";

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const PRODUCTS = [
  {
    name: "Calm Focus",
    badge: "Daytime Performance",
    img: "/products/calm-focus.jpg",
    desc: "Daily clarity without the usual edge. Built to support steady cognition, composure & cleaner focus under pressure.",
    url: "https://www.cannonbalm.com.au/products/gs-calm-focus"
  },
  {
    name: "High Gear",
    badge: "Daytime Performance",
    img: "/products/high-gear.jpg",
    desc: "For demanding days, high complexity & sustained output. Built to support elevated mental & physical drive with more control than a typical energy formula.",
    url: "https://www.cannonbalm.com.au/products/gs-high-gear"
  },
  {
    name: "Sleep Easy",
    badge: "Night Recovery",
    img: "/products/sleep-easy.jpg",
    desc: "Night-time recovery support for a system that's been under load. Built to support calmer evenings, deeper sleep & better next-day recovery.",
    url: "https://www.cannonbalm.com.au/products/gs-sleep-easy"
  }
];

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("contact_form")?.scrollIntoView({ behavior: "smooth" });
  };

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxPrev = () => setLightboxIndex(i => i === null ? null : (i - 1 + PRODUCTS.length) % PRODUCTS.length);
  const lightboxNext = () => setLightboxIndex(i => i === null ? null : (i + 1) % PRODUCTS.length);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      if (deltaY > 80) setLightboxIndex(null);
    } else {
      if (Math.abs(deltaX) > 50) { deltaX < 0 ? lightboxNext() : lightboxPrev(); }
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") { e.preventDefault(); lightboxPrev(); }
      if (e.key === "ArrowRight") { e.preventDefault(); lightboxNext(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <div className="site-shell min-h-screen bg-[#0A0A0A] text-white selection:bg-primary selection:text-black">
      <a href="#main-content" className="skip-link">Skip to content</a>
      {/* Navigation */}
      <nav className="premium-nav fixed top-0 left-0 right-0 z-50 py-4">
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="brand-mark" aria-hidden="true">GS</span>
            <div className="font-serif text-primary text-xl tracking-wide">
              Golden Synergy
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/process">
              <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase hover:text-primary/70 transition-colors cursor-pointer">
                Our Process
              </span>
            </Link>
            <span className="font-sans text-xs tracking-[0.2em] text-primary/40 uppercase">
              By CannonBalm Australia
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/process" className="md:hidden">
              <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase hover:text-primary/70 transition-colors cursor-pointer">
                Our Process
              </span>
            </Link>
            <Button 
              onClick={scrollToForm}
              variant="outline" 
              className="bg-transparent border-primary text-primary hover:bg-primary/10 uppercase tracking-widest text-xs h-9 px-4 rounded-none"
            >
              Founding Access
            </Button>
          </div>
        </div>
      </nav>

      {/* SECTION 1: Hero */}
      <main id="main-content">
      <section className="hero-section pt-28 pb-16 md:pt-36 md:pb-24 px-4 md:px-8 max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-block border border-primary/30 px-3 py-1">
              <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase">
                — Private Performance System
              </span>
            </div>
            
            <h1 className="gold-text font-serif text-5xl md:text-7xl lg:text-[88px] leading-[1.02] tracking-tight">
              Golden Synergy
            </h1>
            
            <p className="font-sans text-2xl md:text-[32px] text-white font-light">
              Clarity Under Pressure.
            </p>
            
            <p className="font-serif italic text-xl text-secondary-foreground">
              The physiological foundation for sustained high performance under cognitive & emotional load.
            </p>
            
            <ul className="space-y-4 text-secondary-foreground font-sans">
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1.5 flex-shrink-0 leading-none text-xs">●</span>
                <span>This is not a stimulant.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1.5 flex-shrink-0 leading-none text-xs">●</span>
                <span>It's not another generic nootropic stack.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1.5 flex-shrink-0 leading-none text-xs">●</span>
                <span>It IS a precision-built system for people under real pressure who want clearer thinking, steadier energy & better recovery.</span>
              </li>
            </ul>
            
            <div className="pt-4">
              <Button 
                onClick={scrollToForm}
                className="w-full sm:w-auto bg-transparent border border-primary text-primary hover:bg-primary hover:text-black uppercase tracking-widest text-sm h-14 px-8 rounded-none transition-all duration-300"
              >
                Request Founding Access
              </Button>
              <p className="text-xs text-white/50 mt-4 tracking-wide">
                Application required · No payment to apply
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="hero-image-frame aspect-[4/5] md:aspect-square w-full bg-[#111111] overflow-hidden relative">
              <img 
                src="https://cdn.shopify.com/s/files/1/0595/8932/8977/files/Top_of_landing_page.png" 
                alt="Golden Synergy Products" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>
            </div>
            
            <div className="bg-[#111111] border border-primary/20 p-6 md:p-8">
              <h3 className="font-sans text-xs tracking-[0.2em] text-primary uppercase mb-4">Founding Member Advantage</h3>
              <ul className="space-y-3 text-sm md:text-base font-sans text-white">
                <li className="font-medium">— Approx. 70% below planned public launch pricing</li>
                <li className="font-medium">— Lock in 33% off public pricing for life</li>
                <li className="text-secondary-foreground pt-2 border-t border-white/10">— 25 member cap · Founding rates are never reissued</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Quick Stats */}
      <section className="border-y border-white/10 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {[
              { title: "25 Active Members", desc: "Strictly capped · waitlist when full" },
              { title: "Application Required", desc: "Each application manually reviewed" },
              { title: "$59 · $69 · $89 AUD / month", desc: "Calm Focus · Sleep Easy · High Gear" },
              { title: "Daily Check-In", desc: "Guided tracking with SMS reminders" },
            ].map((stat, i) => (
              <div key={i} className="p-8 bg-[#111111]/50 hover:bg-[#111111] transition-colors">
                <h4 className="font-serif text-lg text-primary mb-2">{stat.title}</h4>
                <p className="font-sans text-sm text-secondary-foreground">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Trust Badges */}
      <section className="py-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-xs md:text-sm font-sans tracking-widest uppercase text-white/50 text-center">
            <span>By CannonBalm Australia</span>
            <span className="hidden md:inline">|</span>
            <span>Manual Approval</span>
            <span className="hidden md:inline">|</span>
            <span>25 Member Cap</span>
            <span className="hidden md:inline">|</span>
            <span>Cancel Anytime</span>
          </div>
        </div>
      </section>

      {/* SECTION 4: The Real Problem */}
      <section className="py-14 md:py-20 px-4 md:px-8 max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase mb-6 block">
              The Real Problem
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight">
              Creating, Building, Leading — <br/>
              <span className="italic text-primary">it all takes a toll.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="font-serif text-xl text-primary leading-relaxed text-center mb-12">
            The issue isn't laziness. It's not a lack of discipline. And it's not because you're getting older.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 relative">
          <Reveal delay={0.3}>
            <div className="space-y-6">
              <p className="font-sans text-lg text-white">Over time, pressure starts to show up:</p>
              <ul className="space-y-4 font-sans text-secondary-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Decision quality slipping later in the day
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Brain drag during deep work
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Memory less reliable
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Emotional load bleeding into strategic thinking
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Sleep that no longer restores
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="space-y-6">
              <p className="font-sans text-lg text-white">It's a system under constant load:</p>
              <ul className="space-y-4 font-sans text-secondary-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  High cognitive demand
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Nervous system strain
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Oxidative stress
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Poor recovery
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 flex-shrink-0">—</span>
                  Reduced cellular resilience
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.6}>
          <div className="mt-20 text-center border-t border-white/10 pt-12">
            <p className="font-serif text-2xl text-white italic">
              That's the gap Golden Synergy was built to address.
            </p>
          </div>
        </Reveal>
      </section>

      {/* SECTION 5: The Solution */}
      <section className="py-14 md:py-20 bg-[#111111] px-4 md:px-8 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase mb-6 block">
              The Solution
            </span>
            <h2 className="font-serif text-2xl md:text-4xl text-white mb-16 leading-relaxed">
              Golden Synergy is a layered physiological system built to support:
            </h2>
          </Reveal>

          <div className="space-y-4 md:space-y-8 font-serif text-3xl md:text-5xl lg:text-7xl text-primary tracking-tight">
            {[
              "Cognitive Clarity",
              "Stress Resilience",
              "Stable Energy",
              "Deeper Recovery",
              "Sustained Performance"
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="opacity-90 hover:opacity-100 transition-opacity cursor-default"
              >
                {item}
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.8}>
            <p className="mt-16 font-sans text-xl text-secondary-foreground">
              Without unnecessary overstimulation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: Choose Your Pathway */}
      <section className="py-14 md:py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-6 leading-tight">
              Golden Synergy is built as a <br/>
              <span className="italic text-primary">performance–recovery system.</span>
            </h2>
            <p className="font-sans text-lg text-secondary-foreground">
              Most participants begin with a day pathway, then add Sleep Easy to support deeper overnight recovery.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, i) => (
            <Reveal key={product.name} delay={i * 0.2}>
              <div className="product-card bg-[#111111] border border-primary/20 h-full flex flex-col group transition-all duration-500">
                <button
                  type="button"
                  aria-label={`View ${product.name} image`}
                  className="relative aspect-square w-full flex items-center justify-center bg-black/50 border-b border-primary/10 overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  onClick={() => setLightboxIndex(i)}
                >
                  <div className="absolute top-4 left-4 border border-primary/30 px-2 py-1 bg-black/80 backdrop-blur z-10">
                    <span className="font-sans text-[10px] tracking-widest text-primary uppercase">
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black/70 border border-primary/30 backdrop-blur px-2 py-1 flex items-center gap-1.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                      </svg>
                      <span className="font-sans text-[9px] tracking-widest text-primary uppercase">View</span>
                    </div>
                  </div>
                  <img src={product.img} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out" style={{ imageRendering: "auto" }} />
                </button>
                <a href={product.url} target="_blank" rel="noopener noreferrer" className="p-8 flex flex-col flex-grow group/link">
                  <h3 className="font-serif text-2xl text-primary mb-4 group-hover/link:underline">{product.name}</h3>
                  <p className="font-sans text-secondary-foreground leading-relaxed flex-grow text-sm">
                    {product.desc}
                  </p>
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.6}>
          <div className="mt-16 text-center max-w-2xl mx-auto space-y-6">
            <p className="font-sans text-white/70 text-sm tracking-wide">
              Founding rates apply now. Permanent lifetime discount is locked only for founding members.
            </p>
            <Button 
              onClick={scrollToForm}
              className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-black uppercase tracking-widest text-sm h-14 px-10 rounded-none transition-all duration-300"
            >
              Request Founding Access
            </Button>
            <p className="text-xs text-white/50 tracking-wide">
              Application required · No payment to apply
            </p>
          </div>
        </Reveal>
      </section>

      {/* SECTION 7: How It Works */}
      <section className="py-14 md:py-20 bg-[#111111] px-4 md:px-8 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-16 text-center leading-tight">
              Each formula is built on the same <br/>
              <span className="italic text-primary">layered architecture.</span>
            </h2>
          </Reveal>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-[15px] md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-primary/30 before:to-transparent">
            {[
              { title: "Polyphenol First", desc: "Certified Organic superfruits & botanical extracts selected for antioxidant & vascular support, and resilience under load." },
              { title: "Mitochondrial Support", desc: "Creatine, Acetyl-L-Carnitine & Uthever® LipoAvail™ NMN to support cellular energy production." },
              { title: "Nervous System Modulation", desc: "Magnesium glycinate, taurine, theanine & glycine to support steadier stress response & better recovery." },
              { title: "Antioxidant Recovery Loop", desc: "Vitamin C, vitamin E & polyphenol-rich botanicals combined in a layered antioxidant architecture." },
              { title: "Spice Support", desc: "LipoAvail™ liposomal turmeric & ginger, plus 10:1 organic cinnamon extract for resilience, recovery & physiological balance." },
            ].map((step, i) => (
              <Reveal key={step.title} delay={0.1}>
                <div className="relative flex items-center md:justify-between flex-col md:flex-row group">
                  <div className={`hidden md:block w-5/12 text-right pr-12 ${i % 2 === 0 ? "order-1" : "order-3 text-left pl-12 pr-0"}`}>
                    <div className={i % 2 !== 0 ? "hidden" : "block"}>
                      <h4 className="font-serif text-xl text-primary mb-3">{step.title}</h4>
                      <p className="font-sans text-secondary-foreground text-sm leading-relaxed">{step.desc}</p>
                    </div>
                    <div className={i % 2 === 0 ? "hidden" : "block"}>
                      <h4 className="font-serif text-xl text-primary mb-3">{step.title}</h4>
                      <p className="font-sans text-secondary-foreground text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                  
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 rounded-full bg-[#0A0A0A] border border-primary text-primary flex items-center justify-center font-sans text-xs tracking-widest shadow-[0_0_15px_rgba(201,169,110,0.2)] group-hover:bg-primary group-hover:text-black transition-colors z-10">
                    0{i + 1}
                  </div>

                  <div className="w-full pl-12 md:hidden">
                     <h4 className="font-serif text-xl text-primary mb-2">{step.title}</h4>
                     <p className="font-sans text-secondary-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>

                  <div className={`hidden md:block w-5/12 ${i % 2 === 0 ? "order-3" : "order-1"}`} />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <div className="mt-20 text-center pt-8 border-t border-white/5">
              <p className="font-sans text-sm text-white/50 tracking-wide">
                Advanced liposomal delivery is used selectively where it meaningfully strengthens the formula...
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: How to Use */}
      <section className="py-14 px-4 md:px-8 max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="font-serif text-3xl md:text-5xl text-primary mb-8">Mix, stir & enjoy.</h2>
          <p className="font-sans text-lg text-white mb-6 leading-relaxed">
            Mix 2 scoops (10g), or your preferred amount, into 100–200g of full-fat Greek yogurt or coconut yogurt. Stir and enjoy.
          </p>
          <p className="font-sans text-secondary-foreground mb-12 text-sm">
            Best stirred gently by hand. Do not blend.
          </p>

          <Accordion type="single" collapsible className="w-full text-left border border-white/10 bg-[#111111]">
            <AccordionItem value="item-1" className="border-none">
              <AccordionTrigger className="px-6 py-4 font-sans text-primary hover:no-underline hover:bg-white/5">
                Why yogurt instead of water?
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 pt-2 font-sans text-secondary-foreground text-sm leading-relaxed border-t border-white/5 mt-2">
                <strong className="text-white block mb-2 font-serif text-base font-normal">Built for a Full-Fat Base</strong>
                These formulas contain a significant amount of polyphenols, extracts, and fat-soluble components that do not mix well in plain water. A full-fat base like Greek or coconut yogurt helps suspend the ingredients and supports the absorption of fat-soluble vitamins and compounds.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Reveal>
      </section>

      {/* SECTION 9: Why Trust This */}
      <section className="py-14 md:py-20 bg-[#0A0A0A] px-4 md:px-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-16 leading-tight">
              Built transparently. Sourced deliberately. <br/>
              <span className="italic text-primary">Formulated for real-world performance.</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {[
                "Exact milligrams disclosed per serve — no proprietary blends",
                "Structured multi-pathway architecture",
                "Developed & made by CannonBalm Australia",
                "Key branded inputs: Uthever® LipoAvail™ NMN and LipoAvail™ liposomal delivery technology",
                "Certified Organic fruit powders via JHD",
                "Key Australian ingredients: organic strawberry/blueberry from NutraDry, Kakadu plum from Wild Harvest NT",
                "Advanced liposomal delivery used selectively"
              ].map((point, i) => (
                <div key={i} className="flex items-start p-4 bg-[#111111] border border-white/5">
                  <span className="text-primary mr-3 flex-shrink-0 mt-1">●</span>
                  <span className="font-sans text-sm text-secondary-foreground leading-relaxed">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10: Formula Transparency */}
      <section className="py-14 bg-[#111111] px-4 md:px-8 border-y border-primary/20 relative">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight mb-6">
                No proprietary blends.<br/>
                Every ingredient listed at <span className="italic text-primary">exact milligrams</span> per serve.
              </h2>
              <p className="font-sans text-secondary-foreground max-w-2xl mx-auto">
                All non-liposomal fruit powders & botanical extracts in the formulas below are Certified Organic.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {/* Calm Focus */}
              <AccordionItem value="calm-focus" className="border border-primary/30 bg-[#0A0A0A] overflow-hidden">
                <AccordionTrigger className="px-8 py-6 font-serif text-xl text-primary hover:no-underline hover:bg-white/5 data-[state=open]:border-b border-primary/30">
                  Calm Focus (10g per serve)
                </AccordionTrigger>
                <AccordionContent className="p-0 font-sans">
                  <div className="divide-y divide-white/5">
                    <div className="p-8">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Polyphenol Foundation</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Full-Spectrum Pomegranate Powder 1975mg, Strawberry Powder 1000mg, Pomegranate Extract 850mg, Blueberry Powder 800mg, Mangosteen Powder 600mg, Goji Berry Extract 500mg, 20% Mangosteen Rind Extract 350mg, Kakadu Plum 150mg, Grape Skin Extract 125mg, Grape Seed Extract 125mg</p>
                    </div>
                    <div className="p-8 bg-[#111111]/30">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Spice Support</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Liposomal Turmeric Extract 200mg, Liposomal Ginger Extract 100mg, Cinnamon Extract 100mg</p>
                    </div>
                    <div className="p-8">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Mitochondrial & Cognitive Support</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Creatine 500mg, Acetyl-L-Carnitine 300mg, Uthever® LipoAvail™ NMN 300mg</p>
                    </div>
                    <div className="p-8 bg-[#111111]/30">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Nervous System Support</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Magnesium Glycinate 500mg, Taurine 500mg, L-Theanine 250mg</p>
                    </div>
                    <div className="p-8">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Foundational Vitamins</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Liposomal Vitamin C 600mg, Liposomal Vitamin E 50mg, Methyl-B12 1000mcg, Vitamin D3 2500 IU</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* High Gear */}
              <AccordionItem value="high-gear" className="border border-primary/30 bg-[#0A0A0A] overflow-hidden">
                <AccordionTrigger className="px-8 py-6 font-serif text-xl text-primary hover:no-underline hover:bg-white/5 data-[state=open]:border-b border-primary/30">
                  High Gear (10g per serve)
                </AccordionTrigger>
                <AccordionContent className="p-0 font-sans">
                  <div className="divide-y divide-white/5">
                    <div className="p-8">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Enhanced Polyphenol Complex</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Mangosteen Powder 700mg, 20% Mangosteen Rind Extract 700mg, Pomegranate Extract 700mg, Kakadu Plum 300mg, Strawberry Powder 330mg, Grape Skin Extract 250mg, Grape Seed Extract 250mg, Green Tea Extract (10:1) 250mg, Goji Berry Extract 150mg</p>
                    </div>
                    <div className="p-8 bg-[#111111]/30">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Spice & Recovery Support</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Liposomal Turmeric Extract 350mg, Cinnamon Extract 150mg, Liposomal Ginger Extract 150mg</p>
                    </div>
                    <div className="p-8">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Maximum Output Stack</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">L-Tyrosine 1100mg, Creatine 900mg, Magnesium Glycinate 900mg, Acetyl-L-Carnitine 900mg, Taurine 700mg, Uthever® LipoAvail™ NMN 600mg, L-Theanine 120mg</p>
                    </div>
                    <div className="p-8 bg-[#111111]/30">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Foundational Vitamins</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Methyl-B12 2500mcg, Liposomal Vitamin C 150mg, Liposomal Vitamin E 50mg, Vitamin D3 5000 IU</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Sleep Easy */}
              <AccordionItem value="sleep-easy" className="border border-primary/30 bg-[#0A0A0A] overflow-hidden">
                <AccordionTrigger className="px-8 py-6 font-serif text-xl text-primary hover:no-underline hover:bg-white/5 data-[state=open]:border-b border-primary/30">
                  Sleep Easy (10g per serve)
                </AccordionTrigger>
                <AccordionContent className="p-0 font-sans">
                  <div className="divide-y divide-white/5">
                    <div className="p-8">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Deep Recovery Foundation</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Glycine 2900mg, Magnesium Glycinate 900mg, Taurine 800mg, L-Theanine 250mg</p>
                    </div>
                    <div className="p-8 bg-[#111111]/30">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Night-Time Polyphenol Blend</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Full-Spectrum Pomegranate Powder 1000mg, Tart Cherry Extract 500mg, Goji Berry Extract 500mg, Blackcurrant Extract 500mg, 20% Mangosteen Rind Extract 500mg, Whole Mangosteen Powder 500mg, Strawberry Powder 300mg, Kakadu Plum 200mg, Grape Skin Extract 200mg, Grape Seed Extract 200mg</p>
                    </div>
                    <div className="p-8">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Recovery Support</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Liposomal Turmeric Extract 150mg</p>
                    </div>
                    <div className="p-8 bg-[#111111]/30">
                      <h4 className="text-white mb-4 tracking-widest text-xs uppercase text-primary/80">Antioxidant Recovery Layer</h4>
                      <p className="text-secondary-foreground text-sm leading-relaxed">Uthever® LipoAvail™ NMN 300mg, Liposomal Vitamin C 250mg, Liposomal Vitamin E 50mg</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* SECTION 11: Pricing */}
      <section className="py-14 md:py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase mb-6 block">
              Founding Group Pricing
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight">
              Structured pilot access. <br/>
              <span className="italic text-primary">Before public release.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { name: "Calm Focus", price: "59", public: "169" },
              { name: "Sleep Easy", price: "69", public: "229" },
              { name: "High Gear", price: "89", public: "299" }
            ].map((plan, i) => (
              <div key={plan.name} className="bg-[#111111] border border-white/10 p-8 text-center flex flex-col justify-center">
                <h3 className="font-serif text-2xl text-white mb-6">{plan.name}</h3>
                <div className="mb-2">
                  <span className="font-sans text-4xl text-primary font-light">${plan.price}</span>
                  <span className="font-sans text-sm text-secondary-foreground"> / month AUD</span>
                </div>
                <p className="font-sans text-xs text-white/40 uppercase tracking-wider">
                  Founding Rate
                </p>
                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="font-sans text-sm text-secondary-foreground line-through">
                    Public price: ${plan.public} AUD
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center space-y-2 font-sans text-sm text-secondary-foreground">
            <p>Australia: shipping included · International: add $10 AUD shipping per product</p>
            <p className="text-primary/80">Final pathway selection happens inside the approval process.</p>
          </div>
        </Reveal>
      </section>

      {/* SECTION 12: Founding Privileges */}
      <section className="py-14 bg-[#111111] px-4 md:px-8 border-y border-white/10">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-12 text-center">Founding Members receive:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {[
                "Approx 70% off for the pilot phase",
                "33% off the public price for life",
                "Early access to future refinements",
                "Direct founder feedback access",
                "Priority allocation as Golden Synergy expands",
                "Facebook group access"
              ].map((privilege, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#0A0A0A] border border-primary/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary text-lg leading-none">✓</span>
                  </div>
                  <span className="font-sans text-white text-lg">{privilege}</span>
                </div>
              ))}
            </div>
            <p className="mt-16 text-center font-serif italic text-secondary-foreground text-xl">
              Founding privileges are permanent and will not be reissued.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 13: What to Expect */}
      <section className="py-14 md:py-20 px-4 md:px-8 max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">
              Most people notice changes <span className="italic text-primary">very quickly.</span>
            </h2>
            <p className="font-sans text-lg text-secondary-foreground">
              The full effect usually builds over the first few weeks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                title: "Cognitive",
                items: ["Clearer thinking under load", "Improved memory & recall", "Increased focus & sustained attention"]
              },
              {
                title: "Energy & Recovery",
                items: ["Steadier energy without overstimulation", "Better sleep quality", "Increased physical recovery"]
              },
              {
                title: "Stress & Regulation",
                items: ["Calmer under pressure", "Greater emotional composure", "Improved nervous system resilience"]
              },
              {
                title: "Also Reported",
                items: ["Reduced sugar & junk food cravings", "Reduced appetite", "Softer skin"]
              }
            ].map((group, i) => (
              <div key={group.title} className="bg-[#111111] border border-white/5 p-8">
                <h3 className="font-serif text-xl text-primary mb-6">{group.title}</h3>
                <ul className="space-y-3 font-sans text-white">
                  {group.items.map((item, j) => (
                    <li key={j} className="flex items-start">
                      <span className="text-primary mr-3 opacity-50">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-primary/5 border border-primary/20 p-6 md:p-8 text-center rounded-sm">
            <p className="font-sans text-primary font-medium tracking-wide">
              These are serious formulas. Start low and dial them in. Start with ½ dose (1 scoop) for 1–2 days.
            </p>
          </div>
        </Reveal>
      </section>

      {/* SECTION 14: Founder's Note */}
      <section className="py-14 bg-[#0A0A0A] px-4 md:px-8 border-t border-white/10">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="text-center mb-8">
              <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase mb-6 block">
                Founder's Note
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-white">
                <span className="italic text-primary">Why I built this.</span>
              </h2>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="story" className="border-none bg-[#111111]">
                <AccordionTrigger className="px-8 py-6 font-sans text-white hover:no-underline hover:bg-white/5">
                  I built Golden Synergy because I needed it...
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-8 pt-2 font-sans text-secondary-foreground leading-relaxed space-y-4">
                  <p>I was dealing with ADHD, pushing my system to the limit every day, and eventually, the cracks started showing. My focus was erratic, my energy would spike and crash, and no matter how much I slept, I didn't feel recovered.</p>
                  <p>I started buying individual supplements—eventually taking up to 30 capsules a day and spending over $500 a month just to keep my head above water. It was expensive, exhausting, and unsustainable.</p>
                  <p>I couldn't find a single, comprehensive formula that tackled cognitive output, nervous system resilience, and deep recovery without relying on heavy stimulants. So, using my background with CannonBalm, I started sourcing the highest quality Certified Organic ingredients and advanced liposomal compounds to build it myself.</p>
                  <p>The result is Golden Synergy. My clarity came back, stress became manageable rather than overwhelming, and my sleep became restorative again. This system wasn't built for a mass market—it was built for necessity, and now I'm opening it up to a small group of founders and professionals who face the same pressures.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* SECTION 15: Final CTA */}
      <section className="py-20 px-4 md:px-8 text-center relative overflow-hidden bg-[#111111] border-y border-primary/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.1)_0%,transparent_70%)]"></div>
        <div className="max-w-2xl mx-auto relative z-10">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">25 member cap</h2>
            <p className="font-sans text-primary text-xl tracking-widest uppercase mb-12">Waitlist when full</p>
            <Button 
              onClick={scrollToForm}
              className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-black uppercase tracking-widest text-sm h-16 px-12 rounded-none transition-all duration-300"
            >
              Request Founding Access
            </Button>
          </Reveal>
        </div>
      </section>

      {/* SECTION 16: Application Form */}
      <section className="py-14 md:py-20 px-4 md:px-8 max-w-3xl mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Apply for Access</h2>
            <p className="font-sans text-secondary-foreground">Please complete the form below. I review every application personally.</p>
          </div>
          <ApplicationForm />
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#0A0A0A] border-t border-white/5 text-center font-sans">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-2xl text-primary mb-2">Golden Synergy</h2>
          <p className="text-xs tracking-widest text-white/50 uppercase mb-8">By CannonBalm Australia</p>
          <div className="space-y-4 text-xs text-white/40">
            <p><a href="https://www.cannonbalm.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">www.cannonbalm.com.au</a></p>
            <p>© 2025 CannonBalm Australia. All rights reserved.</p>
          </div>
        </div>
      </footer>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (() => {
          const product = PRODUCTS[lightboxIndex];
          return (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-sm p-4 md:p-10"
              onClick={() => setLightboxIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative max-w-lg w-full border border-primary/30 bg-[#0d0d0d] shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-primary/20">
                  <div>
                    <span className="font-serif text-primary text-base tracking-wide">{product.name}</span>
                    <span className="block font-sans text-[10px] tracking-widest text-white/40 uppercase mt-0.5">{product.badge}</span>
                  </div>
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="text-white/40 hover:text-primary transition-colors text-xl leading-none"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
                {/* Image with prev/next arrows */}
                <div
                  className="relative bg-black flex items-center justify-center"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={() => { touchStartX.current = null; touchStartY.current = null; }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={lightboxIndex}
                      src={product.img}
                      alt={product.name}
                      className="w-full max-h-[75vh] object-contain"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.2 }}
                    />
                  </AnimatePresence>
                  {/* Prev arrow */}
                  <button
                    onClick={(e) => { e.stopPropagation(); lightboxPrev(); }}
                    aria-label="Previous product"
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 border border-primary/30 hover:border-primary hover:bg-black/80 text-primary/60 hover:text-primary transition-all p-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6"/>
                    </svg>
                  </button>
                  {/* Next arrow */}
                  <button
                    onClick={(e) => { e.stopPropagation(); lightboxNext(); }}
                    aria-label="Next product"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 border border-primary/30 hover:border-primary hover:bg-black/80 text-primary/60 hover:text-primary transition-all p-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </button>
                </div>
                {/* Footer: dot indicators + hint */}
                <div className="flex flex-col items-center gap-2 py-3 border-t border-primary/10">
                  <div className="flex items-center gap-2.5">
                    {PRODUCTS.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                        aria-label={`View ${p.name}`}
                        className={`rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary ${idx === lightboxIndex ? "w-2.5 h-2.5 bg-primary" : "w-2 h-2 bg-white/20 hover:bg-white/40"}`}
                      />
                    ))}
                  </div>
                  <p className="text-center text-[10px] tracking-widest text-white/25 uppercase">
                    ← → to browse · swipe ↓ to close · Esc
                  </p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); setTimeout(scrollToForm, 0); }}
                    className="mt-1 px-4 py-1.5 text-xs tracking-widest uppercase border border-primary/60 hover:border-primary text-primary/80 hover:text-primary hover:bg-primary/5 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    Request Founding Access →
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
