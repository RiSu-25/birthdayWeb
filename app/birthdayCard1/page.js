"use client";

import React, { useRef, useEffect } from "react";
import { FaGift, FaStar, FaBirthdayCake, FaArrowRight } from "react-icons/fa";
import { GiPartyPopper, GiBalloons } from "react-icons/gi";
import Link from "next/link";

function FireworksCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#FFD700", "#FFA500", "#FFFF66", "#FFCC33"];

    const createFirework = (x, y) => {
      for (let i = 0; i < 100; i++) {
        particles.push({
          x,
          y,
          angle: Math.random() * 2 * Math.PI,
          speed: Math.random() * 5 + 2,
          radius: Math.random() * 2 + 0.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: Math.random() * 0.02 + 0.01,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.alpha -= p.decay;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${parseInt(p.color.slice(1, 3), 16)}, 
                             ${parseInt(p.color.slice(3, 5), 16)}, 
                             ${parseInt(p.color.slice(5, 7), 16)}, ${p.alpha})`;
        ctx.fill();

        if (p.alpha <= 0) particles.splice(i, 1);
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleClick = (e) => createFirework(e.clientX, e.clientY);
    window.addEventListener("click", handleClick);

    const interval = setInterval(() => {
      createFirework(
        Math.random() * canvas.width,
        Math.random() * (canvas.height / 2)
      );
    }, 2000);

    return () => {
      window.removeEventListener("click", handleClick);
      clearInterval(interval);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export default function BirthdayCard1() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center 
      bg-gradient-to-b from-[#0a0f2c] via-[#0f1e46] to-[#000814] 
      relative overflow-hidden"
    >
      {/* 🎆 Fireworks Layer */}
      <FireworksCanvas />

      {/* Card Wrapper with relative positioning */}
      <div className="relative flex items-center">
        {/* Card */}
        <div className="w-96 p-6 rounded-2xl shadow-xl border-4 border-transparent bg-white relative overflow-hidden z-10">
          {/* Glowing Border */}
          <div className="absolute inset-0 rounded-2xl border-4 border-purple-400 animate-pulse pointer-events-none"></div>

          {/* Video instead of Image */}
          <div className="rounded-lg overflow-hidden mb-4 mx-auto w-[300px] h-[450px] relative">
            <video
              src="/video.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          {/* Icons Row */}
          <div className="flex justify-center gap-6 mb-3 text-3xl">
            <GiBalloons className="text-pink-500" />
            <FaStar className="text-yellow-400" />
            <FaGift className="text-green-500" />
            <GiPartyPopper className="text-purple-600" />
          </div>

          {/* Text with Icons */}
          <h1 className="text-2xl font-bold text-center text-purple-700 mb-3 flex items-center justify-center gap-2">
            <FaBirthdayCake className="text-purple-500" /> Happy Birthday
          </h1>

          <p className="text-gray-700 text-center flex items-center justify-center gap-3 flex-wrap">
            <span>May your day be filled with</span>
            <GiBalloons className="text-pink-400 text-xl" />
            <FaGift className="text-green-500 text-xl" />
            <FaStar className="text-yellow-400 text-xl" />
            <span>and endless joy</span>
            <GiPartyPopper className="text-purple-600 text-xl" />
          </p>
        </div>

        {/* Arrow Button on side (not clipped) */}
        <Link href="/quotes">
          <button className="ml-4 bg-purple-600 text-white p-4 rounded-full shadow-lg hover:bg-purple-700 transition z-20 cursor-pointer">
            <FaArrowRight size={20} />
          </button>
        </Link>
      </div>
    </div>
  );
}
