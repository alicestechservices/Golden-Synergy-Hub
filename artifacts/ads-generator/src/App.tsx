import React, { useState, useRef, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import html2canvas from "html2canvas";

const queryClient = new QueryClient();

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

function Generator() {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [headline, setHeadline] = useState(PRESETS[0].headline);
  const [support, setSupport] = useState(PRESETS[0].support);
  const [cta, setCta] = useState(PRESETS[0].cta);
  const [canvasHeadline, setCanvasHeadline] = useState(PRESETS[0].headline);
  const [canvasSupport, setCanvasSupport] = useState(PRESETS[0].support);
  const [canvasCta, setCanvasCta] = useState(PRESETS[0].cta);
  const [productImage, setProductImage] = useState<string | null>(null);
  const [imagePosition, setImagePosition] = useState<"right" | "left" | "background">("right");
  const captureRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<"idle" | "success" | "error">("idle");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setProductImage(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Sync inputs with preset selection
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
        width: 1080,
        height: 1080,
      });
      
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `golden-synergy-social-visual-${selectedPreset.id}.png`;
      a.click();
      setDownloadStatus("success");
    } catch (err) {
      console.error("Failed to generate image", err);
      setDownloadStatus("error");
    } finally {
      setIsGenerating(false);
      setTimeout(() => setDownloadStatus("idle"), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white p-6 md:p-12 font-sans overflow-x-hidden">
      <div className="max-w-[1500px] mx-auto flex flex-col xl:flex-row gap-12 items-start justify-center">
        
        {/* Left: Preview */}
        <div className="flex-1 w-full flex justify-center xl:justify-end overflow-visible">
          <div className="ad-canvas-wrapper w-[1080px] h-[1080px] flex-shrink-0">
            {/* The Capture Element */}
            <div 
              id="capture" 
              ref={captureRef}
              className="relative w-[1080px] h-[1080px] overflow-hidden"
              style={{
                padding: '76px',
                background: 'radial-gradient(circle at 20% 10%, rgba(184,138,58,0.13), transparent 34%), linear-gradient(135deg, #fbf8f1 0%, #f2eadc 100%)',
              }}
            >
              {/* Ambient orb */}
              <div 
                className="absolute rounded-full"
                style={{
                  width: '360px',
                  height: '360px',
                  right: '-120px',
                  bottom: '-100px',
                  background: 'radial-gradient(circle, rgba(184,138,58,0.4) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }}
              />

              {/* Product image */}
              {productImage && imagePosition === "background" && (
                <>
                  <img
                    src={productImage}
                    alt="Product"
                    className="absolute inset-0"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    crossOrigin="anonymous"
                  />
                  <div className="absolute inset-0" style={{ background: 'rgba(251,248,241,0.72)' }} />
                </>
              )}
              {productImage && (imagePosition === "right" || imagePosition === "left") && (
                <div
                  className="absolute"
                  style={{
                    ...(imagePosition === "right" ? { right: '76px' } : { left: '76px' }),
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '380px',
                    height: '440px',
                    overflow: 'hidden',
                    borderRadius: '4px',
                    boxShadow: '0 8px 48px rgba(45,36,24,0.18)',
                  }}
                >
                  <img
                    src={productImage}
                    alt="Product"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    crossOrigin="anonymous"
                  />
                </div>
              )}

              {/* Inner border */}
              <div 
                className="image-inner relative w-full h-full flex flex-col justify-between"
                style={{
                  border: '1px solid rgba(45, 36, 24, 0.16)',
                  padding: '62px'
                }}
              >
                {/* Brand row (top) */}
                <div className="flex justify-between items-start w-full relative z-10">
                  <div 
                    style={{
                      textTransform: 'uppercase',
                      fontSize: '26px',
                      letterSpacing: '0.08em',
                      fontWeight: 700,
                      color: '#2d2418'
                    }}
                  >
                    Golden Synergy
                  </div>
                  <div 
                    style={{
                      fontSize: '20px',
                      color: '#71695e'
                    }}
                  >
                    Built for brains under load.
                  </div>
                </div>

                {/* Content block (middle) */}
                <div className="w-full relative z-10" style={{
                  ...(productImage && imagePosition === "right" ? { maxWidth: '580px' } : {}),
                  ...(productImage && imagePosition === "left" ? { marginLeft: 'auto', maxWidth: '540px' } : {}),
                }}>
                  <div 
                    style={{
                      color: '#b88a3a',
                      textTransform: 'uppercase',
                      fontSize: '24px',
                      letterSpacing: '0.12em',
                      fontWeight: 700,
                      marginBottom: '30px'
                    }}
                  >
                    Post {selectedPreset.id}
                  </div>
                  
                  <h2 
                    style={{
                      fontSize: canvasHeadline.length > 52 ? '72px' : '82px',
                      lineHeight: canvasHeadline.length > 52 ? 1.02 : 0.96,
                      letterSpacing: '-0.055em',
                      fontWeight: 700,
                      color: '#1f1d18',
                      margin: 0
                    }}
                  >
                    {canvasHeadline}
                  </h2>
                  
                  <div 
                    style={{
                      marginTop: '34px',
                      fontSize: '31px',
                      lineHeight: 1.28,
                      letterSpacing: '-0.02em',
                      color: '#71695e',
                      maxWidth: (productImage && imagePosition !== "background") ? '560px' : '760px'
                    }}
                  >
                    {canvasSupport}
                  </div>
                </div>

                {/* Footer row (bottom) */}
                <div 
                  className="flex justify-between items-end w-full relative z-10"
                  style={{
                    borderTop: '1px solid rgba(45, 36, 24, 0.16)',
                    paddingTop: '28px'
                  }}
                >
                  <div 
                    style={{
                      fontSize: '24px',
                      lineHeight: 1.25,
                      color: '#2d2418',
                      fontWeight: 500,
                      maxWidth: (productImage && imagePosition !== "background") ? '520px' : undefined
                    }}
                  >
                    {canvasCta.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < canvasCta.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </div>
                  <div 
                    style={{
                      fontSize: '20px',
                      color: '#71695e',
                      textAlign: 'right',
                      lineHeight: 1.5
                    }}
                  >
                    Calm Focus<br />
                    Sleep Easy<br />
                    High Gear
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="w-full xl:w-[360px] bg-[#111111] border border-[#C9A96E]/20 p-8 flex flex-col gap-6 z-20 xl:sticky xl:top-12 shrink-0">
          <div>
            <h1 className="font-serif text-[28px] text-[#C9A96E] mb-2">Social Visual Generator</h1>
            <p className="text-sm text-[#E5E0D8]/60 leading-relaxed">Choose a post visual, edit the text if needed, then download a 1080 × 1080 PNG.</p>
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
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
              {productImage ? (
                <div className="flex flex-col gap-2">
                  <img
                    src={productImage}
                    alt="Product preview"
                    className="w-full h-[120px] object-cover border border-[#C9A96E]/30"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="flex-1 bg-[#0A0A0A] border border-[#C9A96E]/30 text-[#C9A96E] text-sm py-2 px-3 hover:border-[#C9A96E] transition-colors"
                    >
                      Replace
                    </button>
                    <button
                      type="button"
                      onClick={() => setProductImage(null)}
                      className="flex-1 bg-[#0A0A0A] border border-red-500/30 text-red-400 text-sm py-2 px-3 hover:border-red-500 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className="w-full bg-[#0A0A0A] border border-dashed border-[#C9A96E]/30 text-[#C9A96E]/70 text-sm py-4 px-3 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
                >
                  + Upload image
                </button>
              )}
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
              {isGenerating ? "Generating..." : "Download PNG"}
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
