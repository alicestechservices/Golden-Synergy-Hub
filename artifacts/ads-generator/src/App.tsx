import React, { useState, useRef, useEffect, useCallback } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import html2canvas from "html2canvas";

const queryClient = new QueryClient();

const SITE_IMAGES = [
  { id: "calm-focus", label: "Calm Focus", src: "/products/calm-focus-no-bg.png" },
  { id: "sleep-easy", label: "Sleep Easy", src: "/products/sleep-easy-no-bg.png" },
  { id: "high-gear", label: "High Gear", src: "/products/high-gear-no-bg.png" },
] as const;

const AD_FORMATS = [
  { id: "square", label: "Square", width: 1080, height: 1080, desc: "1080 × 1080" },
  { id: "story", label: "Story", width: 1080, height: 1920, desc: "1080 × 1920" },
  { id: "landscape", label: "Landscape", width: 1200, height: 628, desc: "1200 × 628" },
] as const;

type FormatId = typeof AD_FORMATS[number]["id"];
type ImagePosition = "right" | "left" | "background";

const PRESETS = [
  {
    id: 1,
    name: "Post 1",
    headline: "High functioning does not always mean stable.",
    support: "You can look productive while the system underneath is being pushed harder.",
    cta: "Founding access opening soon.\nApplication required. No payment to apply."
  },
  {
    id: 2,
    name: "Post 2",
    headline: "You can still get through the day. That is the trap.",
    support: "From the outside, you may still look mostly fine. Inside, things may be getting more expensive.",
    cta: "Built for brains under load.\nApply for founding access."
  },
  {
    id: 3,
    name: "Post 3",
    headline: "The goal is not to push harder forever.",
    support: "Focus still happens, but it costs more. Output still happens, but the recovery debt keeps building.",
    cta: "Calmer clarity. Steadier focus.\nDeeper recovery."
  },
  {
    id: 4,
    name: "Post 4",
    headline: "Not a stimulant. Not another generic nootropic stack.",
    support: "Golden Synergy was built for people who do not want to feel artificially pushed.",
    cta: "Application required.\nNo payment to apply."
  },
  {
    id: 5,
    name: "Post 5",
    headline: "Some people do not need a bigger push.",
    support: "They need a better-supported system underneath performance.",
    cta: "If this feels uncomfortably accurate,\napply for founding access."
  }
];

function useCanvasScale(formatWidth: number, formatHeight: number) {
  const [scale, setScale] = useState(1);

  const compute = useCallback(() => {
    const vw = window.innerWidth;
    let availableWidth: number;
    if (vw >= 1280) {
      availableWidth = vw - 360 - 48 - 96;
    } else {
      availableWidth = vw - 48;
    }
    const maxH = window.innerHeight * 0.9;
    const scaleByW = Math.min(1, availableWidth / formatWidth);
    const scaleByH = Math.min(1, maxH / formatHeight);
    setScale(Math.min(scaleByW, scaleByH));
  }, [formatWidth, formatHeight]);

  useEffect(() => {
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, [compute]);

  return scale;
}

/* ---- Layout components per format ---- */

interface CanvasContentProps {
  canvasHeadline: string;
  canvasSupport: string;
  canvasCta: string;
  productImage: string | null;
  imagePosition: ImagePosition;
  imageOpacity: number;
  presetId: number;
}

function CtaLines({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={i}>{line}{i < lines.length - 1 && <br />}</React.Fragment>
      ))}
    </>
  );
}

function SquareLayout({ canvasHeadline, canvasSupport, canvasCta, productImage, imagePosition, imageOpacity, presetId }: CanvasContentProps) {
  const hasImage = !!productImage;
  const isBg = hasImage && imagePosition === "background";
  const isRight = hasImage && imagePosition === "right";
  const isLeft = hasImage && imagePosition === "left";
  const hasSideImage = isRight || isLeft;

  return (
    <div className="relative w-full h-full flex flex-col justify-between" style={{ border: '1px solid rgba(45, 36, 24, 0.16)', padding: '62px' }}>
      {/* Inner decorative border */}
      <div style={{ position: 'absolute', inset: '18px', border: '1px solid rgba(184, 138, 58, 0.18)', pointerEvents: 'none' }} />

      {/* Background image mode */}
      {isBg && (
        <>
          <img src={productImage!} alt="Product" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', zIndex: 0, opacity: imageOpacity / 100 }} crossOrigin="anonymous" />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(251,248,241,0.72)', zIndex: 1 }} />
        </>
      )}

      {/* Side image (left or right) */}
      {hasSideImage && (
        <div
          style={{
            position: 'absolute',
            ...(isRight ? { right: '76px' } : { left: '76px' }),
            top: '50%',
            transform: 'translateY(-50%)',
            width: '380px',
            height: '440px',
            overflow: 'hidden',
            borderRadius: '4px',
            boxShadow: '0 8px 48px rgba(45,36,24,0.18)',
            zIndex: 2,
            opacity: imageOpacity / 100,
          }}
        >
          <img src={productImage!} alt="Product" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} crossOrigin="anonymous" />
        </div>
      )}

      {/* Brand row */}
      <div className="flex justify-between items-start w-full" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textTransform: 'uppercase', fontSize: '26px', letterSpacing: '0.08em', fontWeight: 700, color: '#2d2418' }}>
          Golden Synergy
        </div>
        <div style={{ fontSize: '20px', color: '#71695e' }}>Built for brains under load.</div>
      </div>

      {/* Content block */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          ...(isRight ? { maxWidth: '580px' } : {}),
          ...(isLeft ? { marginLeft: 'auto', maxWidth: '540px' } : {}),
        }}
      >
        <div style={{ color: '#b88a3a', textTransform: 'uppercase', fontSize: '24px', letterSpacing: '0.12em', fontWeight: 700, marginBottom: '30px' }}>
          Post {presetId}
        </div>
        <h2 style={{ fontSize: canvasHeadline.length > 52 ? '72px' : '82px', lineHeight: canvasHeadline.length > 52 ? 1.02 : 0.96, letterSpacing: '-0.055em', fontWeight: 700, color: '#1f1d18', margin: 0 }}>
          {canvasHeadline}
        </h2>
        <div style={{ marginTop: '34px', fontSize: '31px', lineHeight: 1.28, letterSpacing: '-0.02em', color: '#71695e', maxWidth: hasSideImage ? '560px' : '760px' }}>
          {canvasSupport}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end w-full" style={{ position: 'relative', zIndex: 10, borderTop: '1px solid rgba(45, 36, 24, 0.16)', paddingTop: '28px' }}>
        <div style={{ fontSize: '24px', lineHeight: 1.25, color: '#2d2418', fontWeight: 500, maxWidth: hasSideImage ? '520px' : undefined }}>
          <CtaLines text={canvasCta} />
        </div>
        <div style={{ fontSize: '20px', color: '#71695e', textAlign: 'right', lineHeight: 1.5 }}>
          Calm Focus<br />Sleep Easy<br />High Gear
        </div>
      </div>
    </div>
  );
}

function StoryLayout({ canvasHeadline, canvasSupport, canvasCta, productImage, imagePosition, imageOpacity, presetId }: CanvasContentProps) {
  const hasImage = !!productImage;
  const isBg = hasImage && imagePosition === "background";
  const showTopBlock = hasImage && !isBg;

  return (
    <div className="relative w-full h-full flex flex-col" style={{ border: '1px solid rgba(45, 36, 24, 0.16)', padding: '72px 68px' }}>
      <div style={{ position: 'absolute', inset: '18px', border: '1px solid rgba(184, 138, 58, 0.18)', pointerEvents: 'none' }} />

      {/* Background image mode */}
      {isBg && (
        <>
          <img src={productImage!} alt="Product" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', zIndex: 0, opacity: imageOpacity / 100 }} crossOrigin="anonymous" />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(251,248,241,0.72)', zIndex: 1 }} />
        </>
      )}

      {/* Brand row */}
      <div className="flex justify-between items-start w-full" style={{ position: 'relative', zIndex: 10, marginBottom: '60px' }}>
        <div style={{ textTransform: 'uppercase', fontSize: '28px', letterSpacing: '0.08em', fontWeight: 700, color: '#2d2418' }}>
          Golden Synergy
        </div>
        <div style={{ fontSize: '22px', color: '#71695e' }}>Built for brains under load.</div>
      </div>

      {/* Product image — full-width top block for left/right modes */}
      {showTopBlock && (
        <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '680px', marginBottom: '60px', overflow: 'hidden', borderRadius: '4px', boxShadow: '0 8px 48px rgba(45,36,24,0.18)', flexShrink: 0, opacity: imageOpacity / 100 }}>
          <img src={productImage!} alt="Product" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} crossOrigin="anonymous" />
        </div>
      )}

      {/* Content block */}
      <div style={{ position: 'relative', zIndex: 10, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ color: '#b88a3a', textTransform: 'uppercase', fontSize: '26px', letterSpacing: '0.12em', fontWeight: 700, marginBottom: '36px' }}>
          Post {presetId}
        </div>
        <h2 style={{ fontSize: canvasHeadline.length > 52 ? '78px' : '88px', lineHeight: 1.0, letterSpacing: '-0.05em', fontWeight: 700, color: '#1f1d18', margin: 0 }}>
          {canvasHeadline}
        </h2>
        <div style={{ marginTop: '40px', fontSize: '34px', lineHeight: 1.3, letterSpacing: '-0.02em', color: '#71695e' }}>
          {canvasSupport}
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'relative', zIndex: 10, borderTop: '1px solid rgba(45, 36, 24, 0.16)', paddingTop: '40px', marginTop: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ fontSize: '26px', lineHeight: 1.25, color: '#2d2418', fontWeight: 500 }}>
          <CtaLines text={canvasCta} />
        </div>
        <div style={{ fontSize: '22px', color: '#71695e', textAlign: 'right', lineHeight: 1.5 }}>
          Calm Focus<br />Sleep Easy<br />High Gear
        </div>
      </div>
    </div>
  );
}

function LandscapeLayout({ canvasHeadline, canvasSupport, canvasCta, productImage, imagePosition, imageOpacity, presetId }: CanvasContentProps) {
  const hasImage = !!productImage;
  const isBg = hasImage && imagePosition === "background";
  const isLeft = hasImage && imagePosition === "left";
  const hasSideImage = hasImage && !isBg;

  return (
    <div className="relative w-full h-full flex flex-col justify-between" style={{ border: '1px solid rgba(45, 36, 24, 0.16)', padding: '42px 52px' }}>
      <div style={{ position: 'absolute', inset: '14px', border: '1px solid rgba(184, 138, 58, 0.18)', pointerEvents: 'none' }} />

      {/* Background image mode */}
      {isBg && (
        <>
          <img src={productImage!} alt="Product" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', zIndex: 0, opacity: imageOpacity / 100 }} crossOrigin="anonymous" />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(251,248,241,0.72)', zIndex: 1 }} />
        </>
      )}

      {/* Brand row */}
      <div className="flex justify-between items-start w-full" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textTransform: 'uppercase', fontSize: '22px', letterSpacing: '0.08em', fontWeight: 700, color: '#2d2418' }}>
          Golden Synergy
        </div>
        <div style={{ fontSize: '18px', color: '#71695e' }}>Built for brains under load.</div>
      </div>

      {/* Main content row */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          flex: 1,
          display: 'flex',
          flexDirection: isLeft ? 'row-reverse' : 'row',
          alignItems: 'center',
          gap: '52px',
          marginTop: '28px',
          marginBottom: '28px',
        }}
      >
        {/* Text side */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: '#b88a3a', textTransform: 'uppercase', fontSize: '18px', letterSpacing: '0.12em', fontWeight: 700, marginBottom: '20px' }}>
            Post {presetId}
          </div>
          <h2 style={{ fontSize: canvasHeadline.length > 52 ? '52px' : '60px', lineHeight: 1.0, letterSpacing: '-0.045em', fontWeight: 700, color: '#1f1d18', margin: 0 }}>
            {canvasHeadline}
          </h2>
          <div style={{ marginTop: '22px', fontSize: '22px', lineHeight: 1.3, letterSpacing: '-0.02em', color: '#71695e' }}>
            {canvasSupport}
          </div>
        </div>

        {/* Side image */}
        {hasSideImage && (
          <div style={{ width: '380px', height: '310px', flexShrink: 0, overflow: 'hidden', borderRadius: '4px', boxShadow: '0 8px 48px rgba(45,36,24,0.18)', opacity: imageOpacity / 100 }}>
            <img src={productImage!} alt="Product" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} crossOrigin="anonymous" />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end w-full" style={{ position: 'relative', zIndex: 10, borderTop: '1px solid rgba(45, 36, 24, 0.16)', paddingTop: '22px' }}>
        <div style={{ fontSize: '19px', lineHeight: 1.25, color: '#2d2418', fontWeight: 500 }}>
          <CtaLines text={canvasCta} />
        </div>
        <div style={{ fontSize: '17px', color: '#71695e', textAlign: 'right', lineHeight: 1.5 }}>
          Calm Focus<br />Sleep Easy<br />High Gear
        </div>
      </div>
    </div>
  );
}

function Generator() {
  const [selectedFormat, setSelectedFormat] = useState<FormatId>("square");
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [headline, setHeadline] = useState(PRESETS[0].headline);
  const [support, setSupport] = useState(PRESETS[0].support);
  const [cta, setCta] = useState(PRESETS[0].cta);
  const [canvasHeadline, setCanvasHeadline] = useState(PRESETS[0].headline);
  const [canvasSupport, setCanvasSupport] = useState(PRESETS[0].support);
  const [canvasCta, setCanvasCta] = useState(PRESETS[0].cta);
  const [productImage, setProductImage] = useState<string | null>(null);
  const [imagePosition, setImagePosition] = useState<ImagePosition>("right");
  const [imageOpacity, setImageOpacity] = useState(100);
  const captureRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<"idle" | "success" | "error">("idle");

  const format = AD_FORMATS.find(f => f.id === selectedFormat)!;
  const scale = useCanvasScale(format.width, format.height);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProductImage(ev.target?.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  useEffect(() => {
    setHeadline(selectedPreset.headline);
    setSupport(selectedPreset.support);
    setCta(selectedPreset.cta);
    setCanvasHeadline(selectedPreset.headline);
    setCanvasSupport(selectedPreset.support);
    setCanvasCta(selectedPreset.cta);
  }, [selectedPreset]);

  const handleUpdate = () => {
    setCanvasHeadline(headline);
    setCanvasSupport(support);
    setCanvasCta(cta);
  };

  const handleDownload = async () => {
    if (!captureRef.current) return;
    try {
      setIsGenerating(true);
      setDownloadStatus("idle");
      const canvas = await html2canvas(captureRef.current, {
        scale: 1,
        backgroundColor: null,
        useCORS: true,
        width: format.width,
        height: format.height,
      });
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `golden-synergy-social-visual-${selectedPreset.id}-${selectedFormat}.png`;
      a.click();
      setDownloadStatus("success");
    } catch (err) {
      setDownloadStatus("error");
    } finally {
      setIsGenerating(false);
      setTimeout(() => setDownloadStatus("idle"), 4000);
    }
  };

  const scaledHeight = Math.round(format.height * scale);
  const scaledWidth = Math.round(format.width * scale);

  const contentProps: CanvasContentProps = {
    canvasHeadline,
    canvasSupport,
    canvasCta,
    productImage,
    imagePosition,
    imageOpacity,
    presetId: selectedPreset.id,
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white p-6 md:p-12 font-sans overflow-x-hidden">
      <div className="max-w-[1500px] mx-auto flex flex-col xl:flex-row gap-12 items-start justify-center">

        {/* Left: Preview */}
        <div className="flex-1 w-full flex justify-center xl:justify-end">
          <div style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px`, flexShrink: 0 }}>
            <div
              style={{
                transformOrigin: 'top left',
                transform: `scale(${scale})`,
                width: `${format.width}px`,
                height: `${format.height}px`,
              }}
            >
              <div
                id="capture"
                ref={captureRef}
                style={{
                  position: 'relative',
                  width: `${format.width}px`,
                  height: `${format.height}px`,
                  overflow: 'hidden',
                  padding: selectedFormat === 'landscape' ? '42px 52px' : '76px',
                  background: 'radial-gradient(circle at 20% 10%, rgba(184,138,58,0.13), transparent 34%), linear-gradient(135deg, #fbf8f1 0%, #f2eadc 100%)',
                }}
              >
                {/* Ambient orb */}
                <div
                  style={{
                    position: 'absolute',
                    borderRadius: '50%',
                    width: selectedFormat === 'story' ? '500px' : '360px',
                    height: selectedFormat === 'story' ? '500px' : '360px',
                    right: '-120px',
                    bottom: selectedFormat === 'story' ? '-160px' : '-100px',
                    background: 'radial-gradient(circle, rgba(184,138,58,0.4) 0%, transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Inner layout */}
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                  {selectedFormat === 'square' && <SquareLayout {...contentProps} />}
                  {selectedFormat === 'story' && <StoryLayout {...contentProps} />}
                  {selectedFormat === 'landscape' && <LandscapeLayout {...contentProps} />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="w-full xl:w-[360px] bg-[#111111] border border-[#C9A96E]/20 p-8 flex flex-col gap-6 z-20 xl:sticky xl:top-12 shrink-0">
          <div>
            <h1 className="font-serif text-[28px] text-[#C9A96E] mb-2">Social Visual Generator</h1>
            <p className="text-sm text-[#E5E0D8]/60 leading-relaxed">Choose a format and preset, edit text if needed, then download a PNG.</p>
          </div>

          {/* Format selector */}
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-wider text-[#C9A96E] font-bold">Format</label>
            <div className="flex gap-0 border border-[#C9A96E]/30">
              {AD_FORMATS.map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setSelectedFormat(fmt.id)}
                  className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                    selectedFormat === fmt.id
                      ? 'bg-[#C9A96E] text-[#0A0A0A]'
                      : 'bg-[#0A0A0A] text-[#C9A96E]/70 hover:text-[#C9A96E]'
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#E5E0D8]/40">{format.desc} px</p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-[#C9A96E] font-bold">Preset</label>
              <select
                className="w-full bg-[#0A0A0A] border border-[#C9A96E]/30 text-white p-3 outline-none focus:border-[#C9A96E] transition-colors"
                value={selectedPreset.id}
                onChange={(e) => setSelectedPreset(PRESETS.find(p => p.id === Number(e.target.value)) || PRESETS[0])}
              >
                {PRESETS.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-[#C9A96E] font-bold">Headline</label>
              <textarea
                className="w-full bg-[#0A0A0A] border border-[#C9A96E]/30 text-white p-3 outline-none focus:border-[#C9A96E] transition-colors min-h-[100px] resize-y"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-[#C9A96E] font-bold">Support Copy</label>
              <textarea
                className="w-full bg-[#0A0A0A] border border-[#C9A96E]/30 text-white p-3 outline-none focus:border-[#C9A96E] transition-colors min-h-[100px] resize-y"
                value={support}
                onChange={(e) => setSupport(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-[#C9A96E] font-bold">Footer CTA</label>
              <textarea
                className="w-full bg-[#0A0A0A] border border-[#C9A96E]/30 text-white p-3 outline-none focus:border-[#C9A96E] transition-colors min-h-[80px] resize-y"
                value={cta}
                onChange={(e) => setCta(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-[#C9A96E] font-bold">Product Image</label>
              <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

              {/* Site product thumbnails */}
              <div className="grid grid-cols-3 gap-2">
                {SITE_IMAGES.map((img) => {
                  const isSelected = productImage === img.src;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setProductImage(isSelected ? null : img.src)}
                      className="flex flex-col gap-1 group"
                    >
                      <div className={`w-full h-[72px] overflow-hidden border-2 transition-colors ${isSelected ? 'border-[#C9A96E]' : 'border-[#C9A96E]/20 group-hover:border-[#C9A96E]/60'}`}>
                        <img src={img.src} alt={img.label} className="w-full h-full object-cover" crossOrigin="anonymous" />
                      </div>
                      <span className={`text-[10px] text-center leading-tight transition-colors ${isSelected ? 'text-[#C9A96E]' : 'text-[#E5E0D8]/50 group-hover:text-[#E5E0D8]/80'}`}>
                        {img.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom upload / replace */}
              {productImage && !SITE_IMAGES.some(img => img.src === productImage) ? (
                <div className="flex flex-col gap-2">
                  <img src={productImage} alt="Product preview" className="w-full h-[100px] object-cover border border-[#C9A96E]/30" />
                  <div className="flex gap-2">
                    <button type="button" onClick={() => imageInputRef.current?.click()} className="flex-1 bg-[#0A0A0A] border border-[#C9A96E]/30 text-[#C9A96E] text-sm py-2 px-3 hover:border-[#C9A96E] transition-colors">
                      Replace
                    </button>
                    <button type="button" onClick={() => setProductImage(null)} className="flex-1 bg-[#0A0A0A] border border-red-500/30 text-red-400 text-sm py-2 px-3 hover:border-red-500 transition-colors">
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button type="button" onClick={() => imageInputRef.current?.click()} className="w-full bg-[#0A0A0A] border border-dashed border-[#C9A96E]/20 text-[#C9A96E]/50 text-sm py-3 px-3 hover:border-[#C9A96E]/60 hover:text-[#C9A96E]/80 transition-colors">
                  + Upload custom image
                </button>
              )}

              {/* Position control — shown only when an image is selected */}
              {productImage && (
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-wider text-[#C9A96E]/70">Position</label>
                  <div className="flex gap-0">
                    {(["right", "left", "background"] as const).map((pos) => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => setImagePosition(pos)}
                        className={`flex-1 py-2 text-xs uppercase tracking-wider transition-colors border ${
                          imagePosition === pos
                            ? "bg-[#C9A96E] text-[#0A0A0A] border-[#C9A96E] font-bold"
                            : "bg-[#0A0A0A] text-[#C9A96E]/60 border-[#C9A96E]/30 hover:border-[#C9A96E]/60"
                        }`}
                      >
                        {pos === "background" ? "BG" : pos.charAt(0).toUpperCase() + pos.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Opacity control — shown only when an image is selected */}
              {productImage && (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs uppercase tracking-wider text-[#C9A96E]/70">Opacity</label>
                    <span className="text-xs text-[#E5E0D8]/60">{imageOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={imageOpacity}
                    onChange={(e) => setImageOpacity(Number(e.target.value))}
                    className="w-full accent-[#C9A96E] cursor-pointer"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <button
              onClick={handleUpdate}
              className="w-full bg-[#C9A96E] text-[#0A0A0A] font-bold py-4 px-6 hover:bg-[#b88a3a] transition-colors"
            >
              Update visual
            </button>
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="w-full bg-transparent border border-[#C9A96E] text-[#C9A96E] font-bold py-4 px-6 hover:bg-[#C9A96E]/10 transition-colors disabled:opacity-50"
            >
              {isGenerating ? "Generating..." : `Download PNG (${format.desc})`}
            </button>
            {downloadStatus === "success" && (
              <p className="text-sm text-[#C9A96E] text-center">PNG downloaded successfully.</p>
            )}
            {downloadStatus === "error" && (
              <p className="text-sm text-red-400 text-center">Export failed. Please try again.</p>
            )}
          </div>

          <p className="text-xs text-[#E5E0D8]/40 mt-4">
            Tip: keep the visual copy shorter than the caption. Let the image carry one clear idea.
          </p>
        </div>

      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Generator} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
