"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGift, FaBirthdayCake, FaHeart, FaRegGrinStars, FaCamera } from "react-icons/fa";

// Load react-confetti only in the browser
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const onResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const { width, height } = useWindowSize();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-purple-900 via-pink-700 to-red-600 text-white overflow-hidden px-4">
      {/* Confetti */}
      {open && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={400}
        />
      )}

      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold flex items-center justify-center gap-3">
          <span className=" bg-gradient-to-r from-[#05104a] via-[#3a015b] to-[#4404b1] bg-clip-text text-transparent animate-gradient">
            Happy Birthday
          </span>
          <FaRegGrinStars className="text-yellow-300 drop-shadow-lg" />
        </h1>
        <p className="text-xl md:text-2xl opacity-90 flex items-center justify-center gap-2">
          To my amazing friend <FaHeart className="text-yellow-300 animate-pulse" />
        </p>
      </div>

      {/* Gift Box */}
      <motion.div
        className="mt-12 w-40 h-40 bg-yellow-400 rounded-lg flex items-center justify-center cursor-pointer shadow-2xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
      >
        {!open ? (
          <FaGift className="text-6xl text-purple-900" />
        ) : (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <FaBirthdayCake className="text-6xl text-pink-600" />
          </motion.div>
        )}
      </motion.div>

      {/* Message */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-2xl md:text-3xl font-semibold text-center max-w-2xl"
        >
          Wishing you endless happiness, laughter, and unforgettable memories!{" "}
          <FaHeart className="inline text-red-400 animate-pulse" />
        </motion.div>
      )}

      {/* Navigation Button */}
      {open && (
        <Link href="/gallery">
          <button className="flex items-center mt-12 px-5 py-3 gap-2 bg-pink-500 text-white font-semibold rounded-full shadow-lg hover:bg-pink-600 transition-colors duration-300 cursor-pointer" type="button">
            View Memories 
            <FaCamera />
          </button>
        </Link>
      )}
    </main>
  );
}
