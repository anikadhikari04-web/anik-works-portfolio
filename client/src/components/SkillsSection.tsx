import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SkillCategoryData {
  title: string;
  subtitle?: string;
  items: string[];
}

const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    title: "Frontend Web Development",
    subtitle: "Core Development",
    items: [
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Landing Page Development",
      "Portfolio Website Development",
      "Business Website Development",
      "UI Layout Design",
      "Website Deployment",
      "Vercel Hosting",
    ],
  },
  {
    title: "AI & Automation",
    subtitle: "AI Tools",
    items: [
      "AI Prompt Engineering",
      "AI-Assisted Content Creation",
      "AI-Assisted Web Development",
      "AI-Assisted Design Workflow",
      "AI Research & Productivity Tools",
    ],
  },
  {
    title: "Video Editing",
    subtitle: "Creative Skills",
    items: [
      "Gaming Video Editing",
      "Vlog Editing",
      "Trading Content Editing",
      "Short-form Content Editing",
      "Content Structuring",
    ],
  },
  {
    title: "Graphic Design",
    subtitle: "Creative Skills",
    items: [
      "Thumbnail Design",
      "Social Media Graphics",
      "Banner Design",
      "Promotional Creatives",
    ],
  },
  {
    title: "Minecraft Server",
    subtitle: "Community Management",
    items: [
      "Minecraft Server Setup",
      "Minecraft Server Configuration",
      "Minecraft Server Review & Testing",
      "Community Management",
    ],
  },
  {
    title: "Discord Community",
    subtitle: "Community Management",
    items: [
      "Discord Server Setup",
      "Discord Server Configuration",
      "Community Moderation",
      "Role & Permission Management",
    ],
  },
  {
    title: "Marketing & Business",
    subtitle: "Digital Marketing",
    items: [
      "Social Media Management",
      "Content Strategy",
      "Personal Branding",
      "Client Communication",
      "Freelance Outreach",
    ],
  },
  {
    title: "Technical Tools",
    subtitle: "Development Tools",
    items: [
      "GitHub",
      "Vercel",
      "AI Development Platforms",
      "Website Builders",
      "Browser Developer Tools",
    ],
  },
  {
    title: "Soft Skills",
    subtitle: "Professional Skills",
    items: [
      "Self-Learning",
      "Problem Solving",
      "Research",
      "Communication",
      "Client Handling",
      "Adaptability",
    ],
  },
  {
    title: "Emerging Skills",
    subtitle: "Still Growing",
    items: [
      "React",
      "Spring Boot",
      "Trading Platform Analysis",
      "UI/UX Design",
      "Full-Stack Development",
      "SEO",
      "Copywriting",
    ],
  },
];

interface SkillsSectionProps {
  profileImg: string;
}

export default function SkillsSection({ profileImg }: SkillsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(true);

  // Monitor scroll position for subtle edge indicator fades
  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const scrollTop = el.scrollTop;
    const scrollHeight = el.scrollHeight;
    const clientHeight = el.clientHeight;

    setCanScrollUp(scrollTop > 12);
    setCanScrollDown(scrollTop + clientHeight < scrollHeight - 12);
  };

  useEffect(() => {
    handleScroll();
  }, []);

  return (
    <section id="skills" className="py-20 md:py-24 px-4 relative overflow-hidden bg-[#08080c] border-t border-white/5">
      {/* High-Performance Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(138,43,226,0.16)_0%,transparent_70%)] rounded-full z-0 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_70%)] rounded-full z-0 pointer-events-none" />

      <div className="container mx-auto relative z-10 max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black uppercase italic mb-4 tracking-tight drop-shadow-md">
            MY <span className="text-gradient">SKILLS</span>
          </h2>
          <div className="w-24 h-1 bg-[#8A2BE2] mx-auto rounded-full shadow-[0_0_15px_rgba(138,43,226,0.9)]" />
        </motion.div>

        {/* Two-Column Composition: Portrait Left, Glass Scroll Panel Right */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center lg:items-stretch justify-center">
          {/* Left Column: Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[340px] sm:max-w-[380px] lg:w-[380px] xl:w-[410px] shrink-0"
          >
            <div className="relative group w-full h-[460px] sm:h-[520px] lg:h-[580px] xl:h-[620px] rounded-[32px] p-2.5 bg-card/90 border border-white/10 hover:border-[#8A2BE2]/40 shadow-[0_15px_45px_rgba(0,0,0,0.8),0_0_30px_rgba(138,43,226,0.2)] transition-all duration-300 flex flex-col justify-between">
              {/* Outer Ambient Glow */}
              <div className="absolute -inset-2 bg-[radial-gradient(circle,rgba(138,43,226,0.2)_0%,transparent_70%)] rounded-[36px] opacity-60 group-hover:opacity-100 transition-opacity duration-300 -z-10 pointer-events-none" />

              {/* Inner Image Frame */}
              <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-black/50">
                <img
                  src={profileImg}
                  alt="Anik Adhikari"
                  onLoad={() => {
                    if (typeof window !== "undefined") {
                      ScrollTrigger.refresh();
                    }
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 select-none"
                  draggable="false"
                />

                {/* Bottom Shadow Gradient for Text Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Identity Tag at Bottom */}
                <div className="absolute bottom-4 left-4 right-4 z-10 p-3.5 rounded-2xl bg-black/70 backdrop-blur-sm border border-white/10 flex items-center justify-between shadow-lg">
                  <div>
                    <p className="text-white font-bold text-sm tracking-wide">Anik Adhikari</p>
                    <p className="text-[#c084fc] text-xs font-semibold uppercase tracking-wider">
                      Video Editor & Web Developer
                    </p>
                  </div>
                  <div
                    className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"
                    title="Available for freelance & collabs"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Scrollable Liquid Glass Skills Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:flex-1 max-w-[700px] lg:max-w-none"
          >
            <div className="relative group/panel w-full h-[480px] sm:h-[540px] lg:h-[580px] xl:h-[620px] rounded-[32px] overflow-hidden border border-white/10 hover:border-[#8A2BE2]/40 bg-[#0a0a14]/90 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.1)] transition-all duration-300 flex flex-col">
              {/* Subtle Ambient Corner Light */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-[radial-gradient(circle,rgba(138,43,226,0.1)_0%,transparent_70%)] rounded-full pointer-events-none -z-10" />
              <div className="absolute bottom-0 left-0 w-60 h-60 bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_70%)] rounded-full pointer-events-none -z-10" />

              {/* Top Bar Header inside Glass Panel */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02] shrink-0 select-none z-10">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#8A2BE2] shadow-[0_0_10px_#8A2BE2] animate-pulse" />
                  <span className="text-xs uppercase font-extrabold tracking-wider text-white/90">
                    Skills & Competencies
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-white/40 uppercase tracking-widest hidden sm:inline-flex items-center gap-1">
                  Scroll Panel ↓
                </span>
              </div>

              {/* Scroll Fade Top Indicator */}
              <div
                className={`absolute top-[57px] left-0 right-0 h-8 bg-gradient-to-b from-black/60 to-transparent pointer-events-none z-10 transition-opacity duration-300 ${
                  canScrollUp ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Scrollable Container with Native Scroll & Scroll Chaining */}
              <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                tabIndex={0}
                role="region"
                aria-label="Skills categories and technical competencies"
                className="flex-1 overflow-y-auto overscroll-y-auto p-4 sm:p-6 lg:p-7 glass-scrollbar focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A2BE2]/60 rounded-b-[32px]"
                style={{
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {SKILL_CATEGORIES.map((cat, idx) => (
                    <div
                      key={idx}
                      className="relative group/card p-5 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 hover:border-[#8A2BE2]/40 hover:bg-white/[0.06] hover:shadow-[0_8px_30px_rgba(138,43,226,0.25)] hover:-translate-y-0.5"
                    >
                      {/* Subtle hover accent light */}
                      <div className="absolute top-0 right-0 w-28 h-28 bg-[#8A2BE2]/10 blur-2xl rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      <h3 className="text-lg font-black text-white mb-0.5 tracking-tight drop-shadow-sm">
                        {cat.title}
                      </h3>
                      {cat.subtitle && (
                        <p className="text-[#8A2BE2] text-xs font-bold uppercase tracking-wider mb-3 drop-shadow-[0_0_8px_rgba(138,43,226,0.5)]">
                          {cat.subtitle}
                        </p>
                      )}
                      {!cat.subtitle && <div className="h-3" />}

                      <div className="flex flex-wrap gap-1.5 mt-2 relative z-10">
                        {cat.items.map((item, itemIdx) => (
                          <span
                            key={itemIdx}
                            className="bg-black/60 border border-white/10 rounded-full px-2.5 py-1 text-xs text-white/90 hover:text-white hover:bg-[#8A2BE2]/40 hover:border-[#8A2BE2]/70 hover:shadow-[0_0_15px_rgba(138,43,226,0.6)] transition-all duration-200 cursor-default font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scroll Fade Bottom Indicator */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none z-10 transition-opacity duration-300 ${
                  canScrollDown ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
