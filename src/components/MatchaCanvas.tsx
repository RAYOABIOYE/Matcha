"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useTransform, motion, MotionValue } from "framer-motion";
import { Loader2 } from "lucide-react";

const FRAME_COUNT = 240;

interface TextBeatProps {
  title: string;
  subtitle: string;
  scrollY: MotionValue<number>;
  start: number;
  end: number;
  align: "left" | "center" | "right";
  isCta?: boolean;
}

const TextBeat: React.FC<TextBeatProps> = ({ title, subtitle, scrollY, start, end, align, isCta }) => {
  const range = end - start;
  const fadeInEnd = start + 0.1;
  const fadeOutStart = end - 0.1;

  const opacity = useTransform(
    scrollY,
    [start, fadeInEnd, fadeOutStart, end],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollY,
    [start, fadeInEnd, fadeOutStart, end],
    [20, 0, 0, -20]
  );

  const alignClass = 
    align === "center" ? "text-center items-center justify-center" : 
    align === "left" ? "text-left items-start justify-center pl-10 md:pl-32" : 
    "text-right items-end justify-center pr-10 md:pr-32";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col pointer-events-none ${alignClass}`}
    >
      <div className={`flex flex-col ${align === "center" ? "items-center" : align === "left" ? "items-start" : "items-end"} max-w-2xl`}>
        <h2 className="text-4xl sm:text-5xl md:text-9xl font-bold tracking-tight text-white/90 mb-4 drop-shadow-2xl">
          {title.split(" ").map((word, i) => (
            word.toLowerCase() === "matcha" ? 
              <span key={i} className="text-emerald-400"> {word} </span> : 
              <span key={i}> {word} </span>
          ))}
        </h2>
        <p className="text-base sm:text-lg md:text-2xl text-white/60 font-medium tracking-wide">
          {subtitle}
        </p>
        {isCta && (
          <button className="mt-8 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-full transition-colors pointer-events-auto shadow-xl">
            Explore Portfolio
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default function MatchaCanvas() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}.webp`;
      img.onload = () => {
        loadedCount++;
        setLoaded(loadedCount);
        // Allow the user to enter the site after just the first few frames load.
        // The remaining frames will seamlessly load in the background.
        if (loadedCount >= Math.min(10, FRAME_COUNT)) {
          setIsReady(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const loadingProgress = (loaded / FRAME_COUNT) * 100;

  if (!isReady) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#050505] text-white">
        <Loader2 className="w-12 h-12 text-emerald-400 animate-spin mb-6" />
        <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-400 transition-all duration-300 ease-out" 
            style={{ width: `${loadingProgress}%` }}
          />
        </div>
        <p className="mt-4 text-emerald-400/80 font-mono text-sm tracking-widest">LOADING {Math.floor(loadingProgress)}%</p>
      </div>
    );
  }

  return <ScrollExperience images={images} />;
}

function ScrollExperience({ images }: { images: HTMLImageElement[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Draw on canvas based on scroll
  useEffect(() => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false }); // alpha: false for performance if opaque background
    if (!ctx) return;

    // Use resize observer or window resize to adjust canvas
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(smoothProgress.get());
    };

    const drawFrame = (progress: number) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(progress * FRAME_COUNT))
      );
      
      const img = images[frameIndex];
      // If the image hasn't finished loading in the background yet, 
      // we just skip drawing and leave the previous frame on screen (prevents black flashing)
      if (!img || !img.complete) return;

      // Fill background
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Calculate both contain and cover scales
      const containScale = Math.min(canvas.width / img.width, canvas.height / img.height);
      const coverScale = Math.max(canvas.width / img.width, canvas.height / img.height);
      
      // Dial back the cover scale further (65%) so the liquid splash is fully visible 
      // and the overall size is smaller on mobile screens.
      const scale = Math.max(containScale, coverScale * 0.65);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;

      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);
    
    const unsubscribe = smoothProgress.on("change", drawFrame);

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      unsubscribe();
    };
  }, [images, smoothProgress]);

  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "400vh", backgroundColor: "#050505" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="block w-full h-full object-cover"
        />

        <motion.div 
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50 pointer-events-none"
        >
          <span className="text-sm uppercase tracking-widest mb-2 font-mono">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
        </motion.div>

        <TextBeat 
          title="THE PERFECT POUR" 
          subtitle="Dense matcha meets rich espresso." 
          scrollY={smoothProgress} 
          start={0.0} 
          end={0.20} 
          align="center" 
        />
        <TextBeat 
          title="ZERO GRAVITY" 
          subtitle="Defying physics with every drop." 
          scrollY={smoothProgress} 
          start={0.25} 
          end={0.45} 
          align="left" 
        />
        <TextBeat 
          title="FROZEN IN TIME" 
          subtitle="Crystalline ice and aerosol clouds suspended mid-air." 
          scrollY={smoothProgress} 
          start={0.50} 
          end={0.70} 
          align="right" 
        />
        <TextBeat 
          title="TASTE THE VOID" 
          subtitle="View the full design journey." 
          scrollY={smoothProgress} 
          start={0.75} 
          end={0.95} 
          align="center"
          isCta 
        />
      </div>
    </div>
  );
}
