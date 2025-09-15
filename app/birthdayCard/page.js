"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaBirthdayCake, FaGift, FaRegSmile } from "react-icons/fa";
import { GiPartyPopper, GiSparkles } from "react-icons/gi";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import Link from "next/link";
import { Dancing_Script } from "next/font/google";

/* 🎨 Import cursive font */
const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "700"],
});

/* 🎈 Balloon SVG */
function BalloonIcon({ className = "", style = {} }) {
  return (
    <svg
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
    >
      <path
        d="M12 2C8.1 2 5 5.1 5 9c0 4 4 7.5 7 10.5 3-3 7-6.5 7-10.5 0-3.9-3.1-7-7-7z"
        fill="currentColor"
      />
      <path
        d="M12 16c0 .7-.5 1.4-1 2-.3.4-.5 1-.5 1"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function BirthdayCard() {
  const [isOpen, setIsOpen] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [balloons, setBalloons] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState(200);
  const confettiTimerRef = useRef(null);

  useEffect(() => {
    const setSize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    setSize();
    window.addEventListener("resize", setSize);
    return () => window.removeEventListener("resize", setSize);
  }, []);

  useEffect(() => {
    const arr = [];
    for (let i = 0; i < 10; i++) {
      arr.push({
        id: i,
        left: Math.random() * 90,
        delay: Math.random() * 5,
        duration: 6 + Math.random() * 6,
        color: `hsl(${Math.round(Math.random() * 360)}, 80%, 55%)`,
        sway: Math.random() * 30 - 15,
      });
    }
    setBalloons(arr);
  }, []);

  useEffect(() => {
    return () => {
      if (confettiTimerRef.current) clearTimeout(confettiTimerRef.current);
    };
  }, []);

  const burstConfetti = (pieces = 200, durationMs = 1800) => {
    if (confettiTimerRef.current) clearTimeout(confettiTimerRef.current);
    setConfettiPieces(pieces);
    setShowConfetti(true);
    confettiTimerRef.current = setTimeout(() => {
      setShowConfetti(false);
    }, durationMs);
  };

  const handleCardClick = () => {
    setIsOpen((s) => !s);
    setGiftOpened(false);
    burstConfetti(140, 1200);
  };

  const handleGiftClick = (e) => {
    e.stopPropagation();
    setGiftOpened(true);
    burstConfetti(420, 3000);
  };

  const outerStyle = { perspective: "1000px" };
  const innerStyle = {
    width: "100%",
    height: "100%",
    transition: "transform 0.7s",
    transformStyle: "preserve-3d",
    transform: isOpen ? "rotateY(180deg)" : "rotateY(0deg)",
  };

  const sideStyle = {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: "1rem",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
      style={{
        background: "linear-gradient(180deg,#e0f7fa,#b2ebf2,#80deea)",
      }}
    >
      {/* 🎉 Confetti */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={confettiPieces}
          recycle={false}
        />
      )}

      {/* 🎈 Balloons */}
      {balloons.map((b) => (
        <motion.div
          key={b.id}
          initial={{ y: windowSize.height + 60, opacity: 0, x: 0 }}
          animate={{
            y: -160,
            opacity: [0, 1, 1, 0],
            x: [0, b.sway / 2, -b.sway / 2, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: `${b.left}%`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <BalloonIcon style={{ color: b.color }} />
        </motion.div>
      ))}

      {/* 🎂 Card */}
      <div
        style={outerStyle}
        className="w-[28rem] h-[22rem] cursor-pointer"
        onClick={handleCardClick}
      >
        <div style={innerStyle}>
          {/* Front */}
          <div
            style={{
              ...sideStyle,
              background: "white",
              border: "2px solid rgba(156,163,175,0.4)",
              boxShadow: "0 8px 20px rgba(2,6,23,0.15)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
              transform: "rotateY(0deg)",
            }}
          >
            <FaBirthdayCake className="text-6xl text-pink-500 mb-3 animate-bounce" />
            <h1 className="text-2xl font-bold mb-2 text-pink-700">
              Happy Birthday
            </h1>
            <p className="text-gray-700 flex items-center gap-2">
              Click to open <GiPartyPopper className="text-yellow-500" />
            </p>
          </div>

          {/* Back */}
          <div
            style={{
              ...sideStyle,
              background: "white",
              border: "2px solid rgba(156,163,175,0.4)",
              boxShadow: "0 8px 20px rgba(2,6,23,0.15)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center", // ✅ center everything
              padding: "1.5rem",
              transform: "rotateY(180deg)",
            }}
          >
            {!giftOpened ? (
              <div
                className="flex flex-col items-center justify-center h-full gap-4"
                onClick={handleGiftClick}
              >
                {/* ✨ Quote */}
                <p
                  className={`text-center font-bold italic text-lg text-gray-700 ${dancing.className}`}
                >
                  &quot; Our Laughs are Limitless <br />
                  Our Memories Countless <br />
                  Our FriendShip is Endless &quot;
                </p>

                {/* 🎁 Gift */}
                <FaGift className="text-5xl text-green-600 animate-bounce mt-2" />
                <p className="text-gray-800 font-semibold mt-2">
                  Click the gift to reveal your surprise!
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full">
                <GiSparkles className="text-yellow-400 text-3xl animate-pulse mb-2" />
                <p
                  className={`text-center font-bold italic text-lg text-gray-700 ${dancing.className}`}
                >
                  As you celebrate another year, <br />
                  May you be blessed with love, joy and cheer. <br />
                  May your dreams and goals come true, <br />
                  And may happiness always be with you. <br />
                  <span className="font-bold text-pink-900">
                    Happy Birthday, my dear Moto......!
                  </span>
                </p> 
                <FaRegSmile className="text-4xl text-orange-500 mb-2" /> <br />
                <GiPartyPopper className="text-5xl text-pink-500 animate-bounce" />
                <Link href="/birthdayCard1">
                  <p className="text-purple-600 font-semibold mt-2 cursor-pointer">
                    Celebrate Big!
                  </p>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
