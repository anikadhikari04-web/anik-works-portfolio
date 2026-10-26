import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Play } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface VideoItem {
  id: "portrait" | "landscape-1" | "landscape-2";
  src: string;
  aspect: "9/16" | "16/9";
  label: string;
}

const VIDEOS: VideoItem[] = [
  {
    id: "portrait",
    src: "/videos/edit-portrait.mp4",
    aspect: "9/16",
    label: "Vertical Edit (9:16)",
  },
  {
    id: "landscape-1",
    src: "/videos/edit-landscape-1.mp4",
    aspect: "16/9",
    label: "Landscape Edit 1 (16:9)",
  },
  {
    id: "landscape-2",
    src: "/videos/edit-landscape-2.mp4",
    aspect: "16/9",
    label: "Landscape Edit 2 (16:9)",
  },
];

export default function ExampleEdits() {
  const sectionRef = useRef<HTMLElement>(null);

  // Video element refs
  const videoRefs = {
    portrait: useRef<HTMLVideoElement>(null),
    "landscape-1": useRef<HTMLVideoElement>(null),
    "landscape-2": useRef<HTMLVideoElement>(null),
  };

  // State
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<Record<string, boolean>>({
    portrait: true,
    "landscape-1": true,
    "landscape-2": true,
  });
  const [isLoaded, setIsLoaded] = useState<Record<string, boolean>>({
    portrait: false,
    "landscape-1": false,
    "landscape-2": false,
  });
  const [userPaused, setUserPaused] = useState<Record<string, boolean>>({
    portrait: false,
    "landscape-1": false,
    "landscape-2": false,
  });

  // Handle intersection observer to strictly pause videos off-screen (saving GPU & CPU)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      Object.values(videoRefs).forEach((ref) => ref.current?.pause());
      setIsPlaying({ portrait: false, "landscape-1": false, "landscape-2": false });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting;
        VIDEOS.forEach((item) => {
          const video = videoRefs[item.id].current;
          if (!video) return;

          if (isVisible) {
            // Only resume if user didn't explicitly pause
            if (!userPaused[item.id] && video.paused) {
              video
                .play()
                .then(() => {
                  setIsPlaying((prev) => ({ ...prev, [item.id]: true }));
                })
                .catch(() => {
                  setIsPlaying((prev) => ({ ...prev, [item.id]: false }));
                });
            }
          } else {
            // Off-screen: strictly pause to free GPU decoding pipeline
            if (!video.paused) {
              video.pause();
              setIsPlaying((prev) => ({ ...prev, [item.id]: false }));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [userPaused]);

  // Audio Coordination: Mute/Unmute
  const toggleMute = useCallback(
    (id: "portrait" | "landscape-1" | "landscape-2") => {
      const currentVideo = videoRefs[id].current;
      if (!currentVideo) return;

      if (activeAudioId === id) {
        // Currently active audio -> mute it
        currentVideo.muted = true;
        setActiveAudioId(null);
      } else {
        // Unmute clicked video and ensure all others are strictly muted
        VIDEOS.forEach((item) => {
          const v = videoRefs[item.id].current;
          if (!v) return;
          if (item.id === id) {
            v.muted = false;
            v.volume = 1;
            if (v.paused) {
              v.play().catch(() => {});
              setIsPlaying((prev) => ({ ...prev, [id]: true }));
            }
          } else {
            v.muted = true;
          }
        });
        setActiveAudioId(id);
      }
    },
    [activeAudioId]
  );

  // Play/Pause toggle
  const togglePlay = useCallback(
    (id: "portrait" | "landscape-1" | "landscape-2") => {
      const video = videoRefs[id].current;
      if (!video) return;

      if (video.paused) {
        video
          .play()
          .then(() => {
            setIsPlaying((prev) => ({ ...prev, [id]: true }));
            setUserPaused((prev) => ({ ...prev, [id]: false }));
          })
          .catch(() => {});
      } else {
        video.pause();
        setIsPlaying((prev) => ({ ...prev, [id]: false }));
        setUserPaused((prev) => ({ ...prev, [id]: true }));
      }
    },
    []
  );

  const handleLoaded = (id: string) => {
    setIsLoaded((prev) => ({ ...prev, [id]: true }));
    if (typeof window !== "undefined") {
      ScrollTrigger.refresh();
    }
  };

  const portraitItem = VIDEOS[0];
  const landscape1 = VIDEOS[1];
  const landscape2 = VIDEOS[2];

  return (
    <section
      id="example-edits"
      ref={sectionRef}
      className="py-20 md:py-24 px-4 bg-[#08080c] relative z-10 overflow-hidden border-t border-white/5"
    >
      {/* High-Performance Radial Ambient Lighting (Zero Blur Shader Overhead) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] md:w-[900px] h-[700px] md:h-[900px] bg-[radial-gradient(circle,rgba(138,43,226,0.14)_0%,transparent_70%)] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)] rounded-full pointer-events-none z-0" />

      <div className="container mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-black uppercase italic mb-4 tracking-tight drop-shadow-md">
            EXAMPLE <span className="text-gradient">EDITS</span>
          </h2>
          <div className="w-24 h-1 bg-[#8A2BE2] mx-auto rounded-full shadow-[0_0_15px_rgba(138,43,226,0.9)]" />
        </motion.div>

        {/* Gallery Composition with Deterministic CSS Heights */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 max-w-5xl mx-auto md:h-[580px] lg:h-[620px]">
          {/* Left Column: Portrait Video (9:16) */}
          <div className="w-full max-w-[340px] md:max-w-none md:h-full md:w-auto aspect-[9/16] shrink-0">
            <div
              className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 hover:border-[#8A2BE2]/60 bg-black/80 shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_25px_rgba(138,43,226,0.2)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.9),0_0_40px_rgba(138,43,226,0.5)] transition-all duration-300 group flex items-center justify-center cursor-pointer"
              onClick={() => togglePlay(portraitItem.id)}
            >
              {/* Shimmer Placeholder */}
              {!isLoaded[portraitItem.id] && (
                <div className="absolute inset-0 bg-white/5 animate-pulse flex items-center justify-center z-10">
                  <div className="w-10 h-10 rounded-full border-2 border-purple-500/40 border-t-[#8A2BE2] animate-spin" />
                </div>
              )}

              {/* Video Element */}
              <video
                ref={videoRefs[portraitItem.id]}
                src={portraitItem.src}
                muted={activeAudioId !== portraitItem.id}
                loop
                autoPlay
                playsInline
                preload="metadata"
                onLoadedData={() => handleLoaded(portraitItem.id)}
                className={`w-full h-full object-cover select-none pointer-events-none transition-opacity duration-300 ${
                  isLoaded[portraitItem.id] ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Subtle Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

              {/* Centered Play Button if Paused */}
              {!isPlaying[portraitItem.id] && (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay(portraitItem.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.stopPropagation();
                      togglePlay(portraitItem.id);
                    }
                  }}
                  className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 transition-all cursor-pointer"
                  aria-label="Play video"
                >
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#8A2BE2]/90 hover:bg-[#8A2BE2] flex items-center justify-center shadow-[0_0_30px_rgba(138,43,226,0.9)] text-white transition-transform hover:scale-110 active:scale-95">
                    <Play className="w-8 h-8 fill-white translate-x-0.5" />
                  </div>
                </div>
              )}

              {/* Mute/Unmute Control */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute(portraitItem.id);
                }}
                className={`absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 flex items-center gap-2 px-3 py-1.5 sm:py-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
                  activeAudioId === portraitItem.id
                    ? "bg-black/90 border border-[#8A2BE2] text-[#c084fc] shadow-[0_0_20px_rgba(138,43,226,0.85)] scale-105"
                    : "bg-black/75 hover:bg-black/90 border border-white/20 text-white/80 hover:text-white"
                }`}
                aria-label={
                  activeAudioId === portraitItem.id ? "Mute audio" : "Unmute audio"
                }
              >
                {activeAudioId === portraitItem.id ? (
                  <>
                    <Volume2 className="w-4 h-4 text-[#c084fc] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#c084fc] hidden sm:inline">
                      Audio ON
                    </span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-white/70" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/70 hidden sm:inline">
                      Muted
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Two Landscape Videos (16:9) stacked vertically */}
          <div className="w-full max-w-[540px] md:max-w-none md:flex-1 md:h-full flex flex-col justify-between gap-4 md:gap-6">
            {[landscape1, landscape2].map((item) => {
              const isUnmuted = activeAudioId === item.id;
              const playing = isPlaying[item.id];
              const loaded = isLoaded[item.id];

              return (
                <div
                  key={item.id}
                  className="relative w-full aspect-video md:h-[calc(50%-12px)] shrink-0 rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 hover:border-[#8A2BE2]/60 bg-black/80 shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_25px_rgba(138,43,226,0.2)] hover:shadow-[0_15px_45px_rgba(0,0,0,0.9),0_0_40px_rgba(138,43,226,0.5)] transition-all duration-300 group flex items-center justify-center cursor-pointer"
                  onClick={() => togglePlay(item.id)}
                >
                  {/* Shimmer Placeholder */}
                  {!loaded && (
                    <div className="absolute inset-0 bg-white/5 animate-pulse flex items-center justify-center z-10">
                      <div className="w-10 h-10 rounded-full border-2 border-purple-500/40 border-t-[#8A2BE2] animate-spin" />
                    </div>
                  )}

                  {/* Video Element */}
                  <video
                    ref={videoRefs[item.id]}
                    src={item.src}
                    muted={!isUnmuted}
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    onLoadedData={() => handleLoaded(item.id)}
                    className={`w-full h-full object-cover select-none pointer-events-none transition-opacity duration-300 ${
                      loaded ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Hover Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                  {/* Centered Play Button if Paused */}
                  {!playing && (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay(item.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.stopPropagation();
                          togglePlay(item.id);
                        }
                      }}
                      className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 transition-all cursor-pointer"
                      aria-label="Play video"
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#8A2BE2]/90 hover:bg-[#8A2BE2] flex items-center justify-center shadow-[0_0_30px_rgba(138,43,226,0.9)] text-white transition-transform hover:scale-110 active:scale-95">
                        <Play className="w-7 h-7 fill-white translate-x-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Mute/Unmute Control */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute(item.id);
                    }}
                    className={`absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 flex items-center gap-2 px-3 py-1.5 sm:py-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
                      isUnmuted
                        ? "bg-black/90 border border-[#8A2BE2] text-[#c084fc] shadow-[0_0_20px_rgba(138,43,226,0.85)] scale-105"
                        : "bg-black/75 hover:bg-black/90 border border-white/20 text-white/80 hover:text-white"
                    }`}
                    aria-label={isUnmuted ? "Mute audio" : "Unmute audio"}
                  >
                    {isUnmuted ? (
                      <>
                        <Volume2 className="w-4 h-4 text-[#c084fc] animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider text-[#c084fc] hidden sm:inline">
                          Audio ON
                        </span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-4 h-4 text-white/70" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-white/70 hidden sm:inline">
                          Muted
                        </span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
