"use client";

import { useState, useRef, useCallback, useEffect } from "react";

type Phase = "writing" | "burning" | "complete";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  delay: number;
  duration: number;
  color: string;
  driftX: number;
  rotateEnd: number;
  isRound: boolean;
}

export default function Home() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("writing");
  const [burnProgress, setBurnProgress] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  const generateParticles = useCallback(() => {
    const paperElement = paperRef.current;
    if (!paperElement) return [];

    const rect = paperElement.getBoundingClientRect();
    const particleCount = 80;
    // Fire colors: bright yellow, orange, red-orange, ember, ash
    const colors = ["#ff6b35", "#f7c331", "#ff9500", "#c4754a", "#d68b5e", "#ff4500", "#8b8680"];

    return Array.from({ length: particleCount }, (_, i) => {
      const rotation = Math.random() * 360;
      // More particles spawn from edges to simulate fire catching
      const edgeBias = Math.random() < 0.4;
      const x = edgeBias 
        ? (Math.random() < 0.5 ? Math.random() * 30 : rect.width - Math.random() * 30)
        : Math.random() * rect.width;
      const y = edgeBias
        ? Math.random() * rect.height
        : Math.random() * rect.height;
        
      return {
        id: i,
        x,
        y,
        size: Math.random() * 10 + 3,
        rotation,
        delay: Math.random() * 1.5,
        duration: Math.random() * 2 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        driftX: (Math.random() - 0.5) * 100,
        rotateEnd: rotation + 180 + Math.random() * 180,
        isRound: i % 2 === 0,
      };
    });
  }, []);

  const handleBurn = useCallback(() => {
    if (!text.trim() || phase !== "writing") return;

    setPhase("burning");
    setParticles(generateParticles());

    if (reducedMotion.current) {
      // Simple fade for reduced motion preference
      setTimeout(() => {
        setBurnProgress(100);
        setTimeout(() => setPhase("complete"), 1000);
      }, 100);
      return;
    }

    // Animate burn progress
    const duration = 3500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / duration) * 100, 100);
      setBurnProgress(progress);

      if (progress < 100) {
        requestAnimationFrame(animate);
      } else {
        // Wait for particles to finish animating before completing
        setTimeout(() => setPhase("complete"), 1500);
      }
    };

    requestAnimationFrame(animate);
  }, [text, phase, generateParticles]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Allow Enter + Cmd/Ctrl to burn
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && text.trim()) {
      e.preventDefault();
      handleBurn();
    }
  };

  // Calculate styles based on burn progress
  const getPaperStyle = () => {
    if (phase === "writing") return {};

    const progress = burnProgress / 100;
    
    // Paper burns and shrinks away
    const scale = Math.max(0, 1 - progress * 0.6);
    const opacity = Math.max(0, 1 - progress * 1.2);

    return {
      transform: `perspective(500px) rotateX(${-progress * 8}deg) rotateZ(${progress * 2}deg) scale(${scale})`,
      opacity,
      filter: `brightness(${1 - progress * 0.5}) contrast(${1 + progress * 0.3})`,
    };
  };
  
  // Fire glow around the paper
  const getFireGlowStyle = () => {
    if (phase !== "burning") return {};
    
    const progress = burnProgress / 100;
    
    return {
      boxShadow: `
        0 0 ${20 + progress * 40}px ${10 + progress * 20}px rgba(255, 107, 53, ${0.6 * progress}),
        0 0 ${40 + progress * 60}px ${20 + progress * 30}px rgba(255, 149, 0, ${0.4 * progress}),
        0 0 ${60 + progress * 80}px ${30 + progress * 40}px rgba(255, 69, 0, ${0.2 * progress}),
        inset 0 0 ${progress * 100}px rgba(42, 37, 32, ${progress * 0.8})
      `,
    };
  };

  const getTextStyle = () => {
    if (phase === "writing") return {};

    const progress = burnProgress / 100;

    return {
      opacity: Math.max(0, 1 - progress * 1.8),
      filter: `blur(${progress * 2}px)`,
      transform: `translateY(${-progress * 12}px)`,
      color:
        progress < 0.3
          ? "#3d3833"
          : progress < 0.6
            ? "#c4754a"
            : "#8b8680",
    };
  };

  if (phase === "complete") {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-[#faf9f7]">
        <div
          className="w-full h-full flex items-center justify-center opacity-0 animate-[fadeIn_2s_ease_forwards]"
          role="status"
          aria-live="polite"
        >
          {/* Subtle warm glow in center */}
          <div
            className="absolute w-64 h-64 rounded-full opacity-[0.04]"
            style={{
              background:
                "radial-gradient(circle, rgba(196, 117, 74, 0.3) 0%, transparent 70%)",
              animation: "gentle-pulse 4s ease-in-out infinite",
            }}
          />
        </div>
        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className="fixed inset-0 flex items-center justify-center bg-[#faf9f7] p-4">
      <div className="relative w-full max-w-lg flex flex-col items-center">
        {/* Prompt - only visible during writing phase */}
        <p
          className="text-[#8b8680] text-lg mb-8 text-center transition-opacity duration-700"
          style={{
            opacity: phase === "writing" ? 1 : 0,
            fontFamily: "var(--font-garamond), Georgia, serif",
          }}
        >
          What are you ready to let go of?
        </p>

        {/* Paper container with particles */}
        <div className="relative w-full">
          {/* Particles */}
          {phase === "burning" && particles.length > 0 && (
            <div className="absolute inset-0 pointer-events-none overflow-visible z-20">
              {particles.map((particle) => (
                <div
                  key={particle.id}
                  className="absolute particle"
                  style={{
                    left: particle.x,
                    top: particle.y,
                    width: particle.size,
                    height: particle.size,
                    backgroundColor: particle.color,
                    borderRadius: particle.isRound ? "50%" : "2px",
                    transform: `rotate(${particle.rotation}deg)`,
                    animationDelay: `${particle.delay}s`,
                    animationDuration: `${particle.duration}s`,
                    // @ts-expect-error CSS custom properties
                    "--drift-x": `${particle.driftX}px`,
                    "--rotate-end": `${particle.rotateEnd}deg`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Paper */}
          <div
            ref={paperRef}
            className="relative w-full transition-all duration-300 ease-out"
            style={{
              ...getPaperStyle(),
              transformOrigin: "bottom center",
            }}
          >
          {/* Paper shadow */}
          <div
            className="absolute inset-0 -z-10 translate-y-1 translate-x-0.5 rounded-sm opacity-10"
            style={{
              background: "#3d3833",
              filter: "blur(8px)",
            }}
          />

          {/* Paper surface */}
          <div
            className="relative bg-[#f5f3ef] rounded-sm overflow-hidden transition-all duration-100"
            style={{
              boxShadow:
                phase === "writing"
                  ? "0 1px 3px rgba(61, 56, 51, 0.08)"
                  : "none",
              ...getFireGlowStyle(),
            }}
          >
            {/* Charring overlay */}
            {phase === "burning" && (
              <div
                className="absolute inset-0 pointer-events-none z-10 transition-opacity"
                style={{
                  background: `radial-gradient(ellipse at center, transparent 0%, rgba(42, 37, 32, ${burnProgress / 100 * 0.9}) 100%)`,
                  opacity: burnProgress / 100,
                }}
              />
            )}

            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={phase !== "writing"}
              placeholder=""
              aria-label="Write what you want to let go of"
              className="w-full min-h-[280px] p-8 bg-transparent resize-none text-lg leading-relaxed placeholder-transparent focus:outline-none disabled:cursor-default"
              style={{
                fontFamily: "var(--font-garamond), Georgia, serif",
                color: phase === "burning" ? getTextStyle().color : "#3d3833",
                opacity: phase === "burning" ? getTextStyle().opacity : 1,
                filter: phase === "burning" ? getTextStyle().filter : "none",
                transform: phase === "burning" ? getTextStyle().transform : "none",
                transition: phase === "burning" ? "all 0.3s ease-out" : "none",
              }}
            />
          </div>
        </div>
        </div>

        {/* Burn button and hint - positioned below the paper */}
        <div
          className="mt-8 flex flex-col items-center transition-all duration-500"
          style={{
            opacity: text.trim() && phase === "writing" ? 1 : 0,
            transform:
              text.trim() && phase === "writing"
                ? "translateY(0)"
                : "translateY(8px)",
            pointerEvents:
              text.trim() && phase === "writing" ? "auto" : "none",
            visibility: text.trim() ? "visible" : "hidden",
          }}
        >
          <button
            onClick={handleBurn}
            disabled={!text.trim() || phase !== "writing"}
            className="px-6 py-3 text-base tracking-wide text-[#8b8680] hover:text-[#c4754a] focus:text-[#c4754a] transition-colors duration-300 disabled:opacity-50"
            style={{
              fontFamily: "var(--font-garamond), Georgia, serif",
              background: "none",
              border: "none",
            }}
            aria-label="Burn the letter"
          >
            Burn
          </button>

          {/* Keyboard hint */}
          <p
            className="mt-2 text-xs text-[#bbb7b1] opacity-60"
            style={{ fontFamily: "system-ui, sans-serif" }}
          >
            or press {typeof navigator !== "undefined" && navigator?.platform?.includes("Mac") ? "⌘" : "Ctrl"}+Enter
          </p>
        </div>
      </div>
    </main>
  );
}
