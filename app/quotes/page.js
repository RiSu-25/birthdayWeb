"use client";

import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import {
  FaQuoteLeft,
  FaSmile,
  FaLaugh,
  FaHeart,
  FaFish,
  FaUsers,
  FaGrinWink,
  FaGrinSquint,
  FaMoneyBillWave,
  FaGift,
} from "react-icons/fa";
import { BsFillEmojiSunglassesFill } from "react-icons/bs";
import { TbJewishStarFilled } from "react-icons/tb";
import { RiMemoriesFill } from "react-icons/ri";
import { SiHuggingface } from "react-icons/si";
import { MdClose } from "react-icons/md";
import Link from "next/link";

const QUOTES = [
  {
    text: "You make me laugh even when i don't want to smile",
    icon: <FaLaugh />,
  },
  {
    text: "Friendship is not about who you've known the longest; it's about who came and never left your side.",
    icon: <FaUsers />,
  },
  { text: "You're amazing and  I Love You.", icon: <FaHeart /> },
  {
    text: "You're my NEMO. If you get lost in the great big ocean i'll find you.",
    icon: <FaFish />,
  },
  {
    text: "People will come and go . The best ones will always stay.",
    icon: <BsFillEmojiSunglassesFill />,
  },
  {
    text: "Our friendship is not a big thing It's a million little things...",
    icon: <FaHeart />,
  },
  { text: "I can always make you smile..", icon: <FaSmile /> },
  { text: "I Love to TEASE You..", icon: <FaGrinSquint /> },
  {
    text: "You're not just a year older, you're a year more fabulous..!",
    icon: <FaGrinWink />,
  },
  { text: "Finally, you’ve turned 28..", icon: <TbJewishStarFilled /> },
  {
    text: "Hurry up and get successful in life so we can enjoy spending your money..",
    icon: <FaMoneyBillWave />,
  },
  { text: "A million extra wishes to you..", icon: <TbJewishStarFilled /> },
  {
    text: "Here's to the memories we've made and the ones we'll create. Happy Birthday..!",
    icon: <RiMemoriesFill />,
  },
  { text: "Here's a birthday hug..Just For You..", icon: <SiHuggingface /> },
];

export default function QuotesPage() {
  const [selected, setSelected] = useState(null);
  const [scattered, setScattered] = useState([]);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Generate scattered positions only on client
  useEffect(() => {
    const arr = QUOTES.map(() => {
      const rand = (min, max) => Math.random() * (max - min) + min;
      const x = rand(5, 85); // left in vw
      const y = rand(10, 75); // top in vh
      const rot = rand(-40, 40); // rotation angle
      const scale = rand(0.9, 1.1);
      const bgcolorIndex = Math.floor(Math.random() * BG_COLORS.length);
      return {
        x,
        y,
        rot,
        scale,
        bg: BG_COLORS[bgcolorIndex],
      };
    });
    setScattered(arr);
  }, []);

  // Track window size for confetti
  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleClick = (index) => setSelected(index);
  const closeModal = () => setSelected(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden text-white">
      {/* Heading */}
      <header className="text-center py-6">
        <h1 className="text-2xl md:text-3xl font-bold text-pink-400 drop-shadow-lg">
          Special Quotes for You 🎉
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          (Click on each quote box to reveal it 🎊)
        </p>
      </header>

      {/* scattered cards */}
      {scattered.length > 0 &&
        QUOTES.map((q, i) => {
          const s = scattered[i];
          return (
            <article
              key={i}
              onClick={() => handleClick(i)}
              className="absolute cursor-pointer select-none rounded-2xl p-6 min-w-[220px] max-w-[280px] shadow-lg transition-transform duration-500 hover:scale-105"
              style={{
                top: `${s.y}vh`,
                left: `${s.x}vw`,
                transform: `rotate(${s.rot}deg) scale(${s.scale})`,
                background: s.bg,
              }}
            >
              <div className="flex items-center gap-2">
                <p className="text-sm md:text-base font-medium leading-snug flex-1 text-gray-900">
                  &quot;{q.text}&quot;
                </p>
                <span className="text-pink-500">{q.icon}</span>
              </div>
            </article>
          );
        })}

      {/* modal */}
      {selected !== null && (
        <>
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* blurred dark overlay */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={closeModal}
            />

            {/* modal content */}
            <div className="relative max-w-xl w-[92%] mx-4 bg-white rounded-2xl shadow-2xl p-8 transform text-black animate-popIn z-50">
              <button
                className="absolute top-4 right-4 rounded-full p-2 hover:bg-gray-100"
                onClick={closeModal}
              >
                <MdClose size={20} />
              </button>
              <div className="flex items-start gap-4">
                <div className="text-4xl text-pink-400">
                  <FaQuoteLeft />
                </div>
                <div>
                  <h2 className="text-lg md:text-xl font-semibold mb-2">
                    Quote
                  </h2>
                  <p className="text-gray-800 text-base md:text-lg leading-relaxed flex items-center gap-2">
                    &quot;{QUOTES[selected].text}&quot;{" "}
                    <span className="text-pink-500">
                      {QUOTES[selected].icon}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Confetti in front of everything */}
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            numberOfPieces={250}
            recycle={false}
            gravity={0.3}
            className="fixed top-0 left-0 z-[9999] pointer-events-none"
          />
        </>
      )}

      {/* footer note */}
      <footer className="absolute bottom-2 w-full text-center text-[10px] text-gray-400 flex flex-col items-center">
        <span>
          Note: You can click outside the card or press Esc to close the popup
        </span>
        <div className="mt-2">
          <Link
            href="/lastPage"
            className="flex items-center justify-center gap-2 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition"
          >
            <FaGift /> Go to Final Surprise
          </Link>
        </div>
      </footer>
    </main>
  );
}

const BG_COLORS = [
  "linear-gradient(135deg, #fde68a 0%, #fcd34d 100%)",
  "linear-gradient(135deg, #a7f3d0 0%, #6ee7b7 100%)",
  "linear-gradient(135deg, #bfdbfe 0%, #93c5fd 100%)",
  "linear-gradient(135deg, #fecaca 0%, #fca5a5 100%)",
  "linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 100%)",
  "linear-gradient(135deg, #fbcfe8 0%, #f9a8d4 100%)",
];
