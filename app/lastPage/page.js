"use client";

import React, { useEffect, useState } from "react";
import { FaBirthdayCake, FaGift, FaHeart, FaStar } from "react-icons/fa";
import { GiPartyPopper } from "react-icons/gi";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-poppins",
});

export default function LastWishPage() {
  const [stars, setStars] = useState([]);
  const [bubbles, setBubbles] = useState([]);
  const [clouds, setClouds] = useState([]);

  useEffect(() => {
    const starArray = Array.from({ length: 50 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 2,
    }));
    setStars(starArray);

    const bubbleArray = Array.from({ length: 30 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setBubbles(bubbleArray);

    const cloudArray = [
      { top: 10, left: 15, width: 72, height: 30, opacity: 0.1 },
      { top: 40, left: 50, width: 96, height: 45, opacity: 0.2 },
      { top: 70, left: 25, width: 64, height: 30, opacity: 0.15 },
      { top: 70, right: 25, width: 64, height: 25, opacity: 0.15 },
      { top: 70, right: 50, width: 44, height: 40, opacity: 0.15 },
    ];
    setClouds(cloudArray);
  }, []);

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-[#0B0F2D] via-[#1A1F3D] to-[#0B0F2D] overflow-hidden flex flex-col items-center justify-center font-[var(--font-poppins)]">
      
      {/* Stars */}
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        ></div>
      ))}

      {/* Clouds */}
      {clouds.map((cloud, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-lg animate-slow-cloud"
          style={{
            top: `${cloud.top}%`,
            left: `${cloud.left}%`,
            width: `${cloud.width}px`,
            height: `${cloud.height}px`,
            backgroundColor: `rgba(255,255,255,${cloud.opacity})`,
          }}
        ></div>
      ))}

      {/* Bubbles */}
      {bubbles.map((bubble, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-white/30 bg-white/20 animate-float-bubble"
          style={{
            top: `${bubble.top}%`,
            left: `${bubble.left}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDelay: `${bubble.delay}s`,
          }}
        ></div>
      ))}

      {/* Main Wish Card */}
      <div className="z-10 p-10 bg-white rounded-3xl shadow-xl text-center max-w-xl mx-4">
        {/* Gradient Text Heading */}
        <h1
          className="text-5xl font-extrabold mb-6 flex items-center justify-center gap-4 animate-pulse"
          style={{
            background: "radial-gradient(circle, #020024, #090979, #00D4FF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          <FaBirthdayCake className="text-[#FF4D00]" /> Happy Birthday <FaBirthdayCake className="text-[#FF4D00]" />
        </h1>

        {/* Paragraphs with cursive font and different colors */}
        <p className="text-lg mb-4 font-[cursive]" style={{ color: "#1E3A8A" }}>
          Today we celebrate YOU! <GiPartyPopper className="inline text-[#1E40AF]" />
        </p>

        <p className="text-lg mb-4 font-[cursive]" style={{ color: "#065F46" }}>
          May your day be filled with laughter, love, and countless memories. <FaHeart className="inline text-red-600" />
        </p>

        <p className="text-lg mb-4 font-[cursive]" style={{ color: "#6B21A8" }}>
          Here’s to another year of happiness, success, and magic in your life! <FaStar className="inline text-yellow-500" />
        </p>

        <p className="text-lg mb-4 font-[cursive]" style={{ color: "#B91C1C" }}>
          Cheers to you and the adventures ahead! <FaGift className="inline text-green-500" />
        </p>

        <div className="flex justify-center gap-6 text-3xl animate-pulse mt-4">
          <FaBirthdayCake className="text-[#FF4D00]" />
          <FaGift className="text-green-500" />
          <FaHeart className="text-red-600" />
          <FaStar className="text-yellow-500" />
          <GiPartyPopper className="text-[#1E40AF]" />
        </div>

        {/* Last Surprise Link */}
        <div className="mt-6 text-center">
          <Link
            href="/heart"
            className="text-sm font-bold italic flex items-center justify-center gap-3 text-pink-600 hover:text-pink-800 transition">
            Click here for the last surprise....
            <FaHeart className="text-red-600" />
            <FaHeart className="text-red-600" />
            <FaHeart className="text-red-600" />
          </Link>
        </div>
      </div>
    </div>
  );
}
