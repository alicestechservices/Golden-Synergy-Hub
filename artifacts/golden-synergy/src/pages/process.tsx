import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

/**
 * useVideoInView — plays a video when it enters the viewport, pauses when it exits.
 * Attach the returned ref to a <video> element.
 */
function useVideoInView(threshold = 0.4) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

/**
 * Per-stage video sources.
 * TO SWAP IN A REAL CLIP: replace the empty string for that stage with
 * a URL or local path, e.g. "/videos/01-sourcing.mp4".
 */
const VIDEO_SRCS: Record<string, string> = {
  "Sourcing Ingredients": "",
  "Lab Testing": "",
  "Formulation": "",
  "Liposomal Processing": "",
  "Quality Control": "",
  "Packaging": "",
};

function VideoPanel({ label, index }: { label: string; index: number }) {
  const videoRef = useVideoInView(0.35);
  const src = VIDEO_SRCS[label] || undefined;

  return (
    <div className="relative w-full aspect-video bg-[#0D0D0D] border border-white/5 overflow-hidden">
      {/* Video element — always rendered so Intersection Observer can attach.
          src is undefined when no clip is supplied; assign VIDEO_SRCS[label] above to activate. */}
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        preload="none"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${src ? "opacity-100" : "opacity-0"}`}
        aria-label={`${label} process video`}
      />

      {/* Dark cinematic placeholder shown while no real clip is supplied */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at ${index % 2 === 0 ? "30%" : "70%"} 50%, rgba(201,169,110,0.06) 0%, rgba(10,10,10,0) 70%), linear-gradient(135deg, #0A0A0A 0%, #111111 50%, #0A0A0A 100%)`,
        }}
      />

      {/* Animated gold shimmer */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{ opacity: [0.06, 0.18, 0.06] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "linear-gradient(120deg, transparent 30%, rgba(201,169,110,0.15) 50%, transparent 70%)",
        }}
      />

      {/* Stage label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <div className="border border-primary/30 w-12 h-12 flex items-center justify-center">
          <span className="font-sans text-primary text-sm font-medium">
            0{index + 1}
          </span>
        </div>
        <span className="font-sans text-xs tracking-[0.25em] text-primary/60 uppercase">
          {label}
        </span>
      </div>

      {/* Letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-[6%] bg-black" />
      <div className="absolute bottom-0 left-0 right-0 h-[6%] bg-black" />
    </div>
  );
}

const stages = [
  {
    title: "Sourcing Ingredients",
    tag: "Stage 01",
    body: "Every ingredient begins with provenance. We source certified organic botanicals, premium extracts, and pharmaceutical-grade compounds from suppliers who share our commitment to purity. No substitutions. No compromises.",
  },
  {
    title: "Lab Testing",
    tag: "Stage 02",
    body: "Before any ingredient enters the facility it undergoes independent third-party testing for heavy metals, microbial contamination, and potency verification. If it doesn't pass, it doesn't proceed.",
  },
  {
    title: "Formulation",
    tag: "Stage 03",
    body: "Our formulator blends each ingredient to exact milligram specifications — no proprietary blends, no hidden fillers. Every serve is a precise, transparent architecture designed for layered physiological effect.",
  },
  {
    title: "Liposomal Processing",
    tag: "Stage 04",
    body: "Selected active compounds undergo LipoAvail™ liposomal encapsulation — a process that wraps key nutrients in a lipid bilayer for superior absorption. This step requires pharmaceutical-grade equipment and careful temperature control.",
  },
  {
    title: "Quality Control",
    tag: "Stage 05",
    body: "Finished batches are re-tested in-house and via independent laboratories. Certificate of Analysis documentation is retained for every production run. Only batches that meet full specification are released.",
  },
  {
    title: "Packaging",
    tag: "Stage 06",
    body: "Final product is packed in food-grade, light-protected packaging under controlled conditions. Each pouch is sealed, labelled, and dispatched within a strict cold-chain window to preserve potency.",
  },
];

function StageText({ stage, index }: { stage: typeof stages[number]; index: number }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="h-px w-10 bg-primary/20" />
        <span className="font-sans text-xs tracking-[0.25em] text-primary uppercase">
          {stage.tag}
        </span>
      </div>
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
        {stage.title}
      </h2>
      <p className="font-sans text-secondary-foreground leading-relaxed text-base md:text-lg">
        {stage.body}
      </p>
      <div className="flex gap-1.5 pt-2">
        {stages.map((_, idx) => (
          <div
            key={idx}
            className={`h-0.5 flex-1 ${idx <= index ? "bg-primary" : "bg-white/10"}`}
          />
        ))}
      </div>
      <p className="font-sans text-xs text-white/30 tracking-widest">
        {index + 1} / {stages.length}
      </p>
    </div>
  );
}

export default function Process() {
  const scrollToForm = () => {
    window.location.href = `${import.meta.env.BASE_URL}#contact_form`;
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-primary selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/5 py-4">
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <Link href="/">
            <span className="font-serif text-primary text-xl tracking-wide cursor-pointer">
              Golden Synergy
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/process">
              <span className="font-sans text-xs tracking-[0.18em] text-primary uppercase border-b border-primary pb-0.5 cursor-pointer">
                Our Process
              </span>
            </Link>
          </div>
          <Button
            onClick={scrollToForm}
            variant="outline"
            className="bg-transparent border-primary text-primary hover:bg-primary/10 uppercase tracking-widest text-xs h-9 px-4 rounded-none"
          >
            Founding Access
          </Button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-4 md:px-8 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/4 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-block border border-primary/30 px-3 py-1 mb-8">
              <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase">
                — Manufacturing Process
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl text-primary leading-[1.1] tracking-tight mb-8"
          >
            Built With Intention.<br />
            <span className="italic text-white">At Every Step.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-sans text-lg md:text-xl text-secondary-foreground max-w-2xl mx-auto leading-relaxed"
          >
            From the first raw ingredient to the final sealed pouch, every stage of the
            Golden Synergy manufacturing process is designed to protect potency, purity,
            and your trust.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex justify-center"
          >
            <div className="flex items-center gap-3 text-white/30 font-sans text-xs tracking-widest uppercase">
              <span>Scroll to explore</span>
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 max-w-7xl mx-auto">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>
      </section>

      {/* PROCESS SECTIONS — alternating layout by rendering children in order */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {stages.map((stage, i) => {
          const isEven = i % 2 === 0;
          const video = (
            <Reveal delay={0.1}>
              <VideoPanel label={stage.title} index={i} />
            </Reveal>
          );
          const text = (
            <Reveal delay={0.2}>
              <StageText stage={stage} index={i} />
            </Reveal>
          );

          return (
            <section
              key={stage.title}
              className="py-16 md:py-24 border-b border-white/5 last:border-b-0"
            >
              {/* On mobile always stacks vertically. On desktop alternates: even = video left, odd = text left. */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
                {isEven ? (
                  <>
                    {video}
                    {text}
                  </>
                ) : (
                  <>
                    {text}
                    {video}
                  </>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA SECTION */}
      <section className="py-20 md:py-28 px-4 md:px-8 bg-[#111111] border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-4 mb-12 justify-center">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
            <div className="w-1.5 h-1.5 bg-primary rotate-45" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
          </div>

          <Reveal>
            <span className="font-sans text-xs tracking-[0.2em] text-primary uppercase mb-6 block">
              — Founding Access
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-6 leading-tight">
              You've seen how it's made.<br />
              <span className="italic text-primary">Now apply for access.</span>
            </h2>
            <p className="font-sans text-secondary-foreground mb-10 text-base md:text-lg leading-relaxed">
              Golden Synergy is capped at 25 founding members. Applications are reviewed
              personally. If you're a fit, you'll hear back by email with next steps and
              founding member pricing.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <Button
              onClick={scrollToForm}
              className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-black uppercase tracking-widest text-sm h-14 px-10 rounded-none transition-all duration-300"
            >
              Request Founding Access
            </Button>
            <p className="text-xs text-white/40 mt-4 tracking-wide">
              Application required · No payment to apply
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10">
              <Link href="/">
                <span className="font-sans text-xs tracking-[0.18em] text-primary/60 uppercase hover:text-primary transition-colors cursor-pointer">
                  ← Back to home
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
