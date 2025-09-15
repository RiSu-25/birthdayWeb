"use client";
import { useEffect, useRef, useState } from "react";
import { Dancing_Script } from "next/font/google";
import Image from "next/image";

// Load cursive font
const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["600"],
});

export default function HeartPage() {
  const [displayedText, setDisplayedText] = useState("");
  const [stars, setStars] = useState([]);
  const [petals, setPetals] = useState([]);
  const fullText = "Happy Birthday Meri Jaan";
  const dotsRef = useRef([]);

  // Heart points
  if (dotsRef.current.length === 0) {
    const total = 80;
    for (let i = 0; i < total; i++) {
      const t = (i / total) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);
      dotsRef.current.push({ x, y });
    }
  }

  // Generate stars
  useEffect(() => {
    const generated = Array.from({ length: 60 }).map(() => ({
      top: `${(Math.random() * 100).toFixed(2)}%`,
      left: `${(Math.random() * 100).toFixed(2)}%`,
      size: (Math.random() * 2 + 1).toFixed(2),
      delay: `${(Math.random() * 5).toFixed(2)}s`,
    }));
    setStars(generated);
  }, []);

  // Typing animation
  useEffect(() => {
    const delay = 100;
    fullText.split("").forEach((ch, i) => {
      setTimeout(() => {
        setDisplayedText((prev) => prev + ch);
      }, i * delay);
    });
  }, []);

  // Rose petals (start after ~6s)
  useEffect(() => {
    const timer = setTimeout(() => {
      const generated = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: 30 + Math.random() * 20,
        duration: 3 + Math.random() * 2,
        delay: Math.random() * 5,
        rotate: Math.random() * 360,
      }));
      setPetals(generated);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Stars */}
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute bg-white rounded-full animate-twinkle"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* Cloud layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 animate-clouds blur-3xl"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/10 animate-clouds-slow blur-2xl"></div>

      {/* Text at Top */}
     <h1
        className={`absolute top-10 w-full text-center z-20 text-4xl md:text-5xl drop-shadow-lg animate-fadeIn animate-glow ${dancing.className}`}
      >
        <span className="bg-gradient-to-r from-pink-400 via-red-400 to-yellow-400 bg-clip-text text-transparent">
          {displayedText}
        </span>
      </h1>

      {/* Heart */}
      <div className="relative z-10 w-[420px] h-[420px] max-w-[90vw] max-h-[90vw] flex items-center justify-center animate-heartbeat">
        {dotsRef.current.map((dot, i) => (
          <span
            key={i}
            className="absolute w-3 h-3 bg-red-500 rounded-full shadow-lg shadow-pink-400/70 opacity-0 animate-heartDot"
            style={{
              left: `${(210 + dot.x * 10).toFixed(2)}px`,
              top: `${(210 - dot.y * 10).toFixed(2)}px`,
              animationDelay: `${(i * 0.05).toFixed(2)}s`,
            }}
          />
        ))}
      </div>

      {/* Rose Petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-petalFall"
          style={{
            top: "-10vh", // always start above the viewport
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <Image
            src="/petal.png" // place rose petal image in /public/petal.png
            alt="petal"
            width={p.size}
            height={p.size}
            style={{ transform: `rotate(${p.rotate}deg)` }}
          />
        </div>
      ))}
    </div>
  );
}
