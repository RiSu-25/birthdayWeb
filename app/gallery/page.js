"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { FaBirthdayCake, FaRegSmile } from "react-icons/fa";
import Link from "next/link";

export default function GalleryPage() {
  const [burst, setBurst] = useState(false);
  const audioRef = useRef(null);

  const images = [
    "/photos/image-1.png",
    "/photos/image-2.jpeg",
    "/photos/image-3.jpeg",
    "/photos/image-4.jpeg",
    "/photos/image-5.jpeg",
    "/photos/image-6.jpeg",
  ];

  const handleCubeClick = () => {
    setBurst(true);
    setTimeout(() => setBurst(false), 4000); // stop confetti after 4s
  };

  // Play background music on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked, user interaction required");
      });
    }
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-950 via-blue-700 to-blue-950 flex flex-col justify-center items-center p-8">
      {burst && <Confetti recycle={false} numberOfPieces={250} gravity={0.4} />}

      {/* Background music */}
      <audio ref={audioRef} src="/birthday-music.mp3" loop />

      {/* Cube */}
      <div
        className="relative w-[250px] h-[250px] preserve-3d cube animate-spin-slow hover:animate-spin-fast cursor-pointer"
        onClick={handleCubeClick}
      >
        {images.map((src, i) => {
          const transforms = [
            "rotateY(0deg) translateZ(125px)",
            "rotateY(90deg) translateZ(125px)",
            "rotateY(180deg) translateZ(125px)",
            "rotateY(-90deg) translateZ(125px)",
            "rotateX(90deg) translateZ(125px)",
            "rotateX(-90deg) translateZ(125px)",
          ];

          return (
            <div
              key={i}
              className="absolute w-[250px] h-[250px] rounded-xl overflow-hidden shadow-xl border-2 border-white"
              style={{ transform: transforms[i] }}
            >
              <Image
                src={src}
                alt={`cube-face-${i}`}
                fill
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      <p className="mt-35 text-white text-lg font-semibold flex items-center gap-2">
        <FaBirthdayCake className="text-yellow-400" /> 
        Click the cube, and let the birthday magic explode!
        <FaRegSmile className="text-pink-400" />
      </p>

      {/* Button to navigate to card page */}
      <Link href="/cake">
        <button className="mt-6 bg-yellow-400 text-blue-900 font-bold px-6 py-2 cursor-pointer rounded-full hover:bg-yellow-500 transition">
          Surprise here 
        </button>
      </Link>
    </div>
  );
}
