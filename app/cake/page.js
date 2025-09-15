"use client";

import { useEffect, useState, useRef } from "react";
import { Gift, Cake, PartyPopper, Sparkles } from "lucide-react";
import Confetti from "react-confetti";
import Link from "next/link";

export default function CakePage() {
  const [stage, setStage] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev < 4 ? prev + 1 : prev));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked, user interaction required");
      });
    }
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center 
      bg-gradient-to-b from-[#0a0f2c] via-[#0f1e46] to-[#000814] 
      relative overflow-hidden"
    >
      <audio ref={audioRef} src="/birthday-music.mp3" loop />

      {/* Twinkling Stars */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="stars"></div>
        <div className="stars stars2"></div>
        <div className="stars stars3"></div>
      </div>

      {/* Confetti */}
      {stage >= 4 && (
        <Confetti recycle={false} numberOfPieces={400} gravity={0.3} />
      )}

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-yellow-200 mb-8 flex items-center gap-2 drop-shadow-lg z-10">
        <Gift className="w-8 h-8 text-pink-300" />
        A Special Cake for You
        <Cake className="w-8 h-8 text-yellow-400" />
      </h1>

      {/* Cake */}
      <div
        className={`relative w-64 h-96 flex flex-col items-center z-10
        ${stage >= 4 ? "animate-cake-rotate" : ""}`}
      >
        <div className="absolute bottom-0 w-72 h-6 bg-gray-800 rounded-full shadow-xl"></div>

        {stage >= 1 && (
          <div className="absolute bottom-6 w-52 h-16 bg-[#8B4513] rounded-xl shadow-md animate-fall"></div>
        )}
        {stage >= 2 && (
          <div className="absolute bottom-22 w-44 h-14 bg-[#FF69B4] rounded-xl shadow-md animate-fall delay-200"></div>
        )}
        {stage >= 3 && (
          <div className="absolute bottom-36 w-36 h-12 bg-[#FFFACD] rounded-xl shadow-md animate-fall delay-400"></div>
        )}

        {stage >= 4 && (
          <div className="absolute bottom-48 flex space-x-5">
            <div className="w-3 h-14 bg-blue-400 relative animate-fall delay-600">
              <div className="w-5 h-5 bg-yellow-300 rounded-full absolute -top-5 animate-flicker"></div>
            </div>
            <div className="w-3 h-14 bg-green-400 relative animate-fall delay-700">
              <div className="w-5 h-5 bg-yellow-300 rounded-full absolute -top-5 animate-flicker"></div>
            </div>
            <div className="w-3 h-14 bg-red-400 relative animate-fall delay-800">
              <div className="w-5 h-5 bg-yellow-300 rounded-full absolute -top-5 animate-flicker"></div>
            </div>
          </div>
        )}
      </div>

      {/* Final Message + Button */}
      {stage >= 4 && (
        <div className="flex flex-col items-center z-10 mt-10">
          <p className="text-2xl font-bold text-yellow-100 animate-bounce flex items-center gap-3 drop-shadow-md mb-6">
            <PartyPopper className="w-7 h-7 text-pink-300" />
            Happy Birthday!
            <Sparkles className="w-7 h-7 text-yellow-300 animate-twinkle" />
            <Sparkles className="w-7 h-7 text-yellow-200 animate-twinkle delay-500" />
          </p>

          <Link
            href="/birthdayCard"
            className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-semibold rounded-2xl shadow-lg transition transform hover:scale-105"
          >
            Reveal Birthday Message
          </Link>
        </div>
      )}
    </div>
  );
}
