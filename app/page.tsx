"use client";

import { useSearchParams } from "next/navigation";
import background from "@/app/images/hold-gazing.webp";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function Home() {
  const searchParams = useSearchParams();
  const to = searchParams.get("to");

  const [isOpen, setIsOpen] = useState(false);

  // Pastikan selalu mulai dari atas saat komponen dimuat (refresh)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBukaUndangan = () => {
    setIsOpen(true);
    // Memberikan sedikit waktu agar DOM update (menghilangkan overflow-hidden) sebelum scroll
    setTimeout(() => {
      document.getElementById("section-2")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main
      className={`bg-black flex flex-col items-center w-full transition-all ${
        isOpen ? "min-h-screen" : "h-screen overflow-hidden"
      }`}>
      {/* Section 1: Cover / Sampul Depan */}
      <section className="relative w-full max-w-md min-h-screen overflow-hidden text-white flex-shrink-0">
        {/* Background */}
        <div className="absolute inset-0">
          <Image src={background} alt="anggi dan dwi" className="h-full w-full object-cover opacity-40" priority />
        </div>

        {/* Content */}
        <div className="relative z-10 flex min-h-screen flex-col px-6 py-8">
          {/* Top Info */}
          <div className="flex justify-between items-center text-[11px] font-medium opacity-90">
            <span>27 September 2026</span>
            <span>Wedding Invitation</span>
            <span className="flex gap-1 items-center">
              <MapPin size={14} /> Jawa Barat
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-5 text-center text-5xl font-light tracking-wide">The Wedding Of</h1>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Couple */}
          <div className="text-center space-y-6">
            <h2 className="text-5xl italic font-light" style={{ fontFamily: "cursive" }}>
              Anggi & Dwi
            </h2>

            <div className="relative w-fit mx-auto">
              <p className="absolute -top-3 -left-4 text-sm" style={{ fontFamily: "cursive" }}>
                Dear
              </p>
              <h3 className="relative text-3xl font-light">{to || "Tamu Undangan"}</h3>
            </div>

            <p className="text-xs leading-6 opacity-80 px-3">
              Teriring Rasa Syukur Dan Mengharap Ridho Allah Subhanahu Wa Ta'ala, Kami Mengundang Bapak/Ibu/Saudara/i
              Untuk Hadir Pada Acara Pernikahan Kami.
            </p>

            <button
              onClick={handleBukaUndangan}
              className="rounded bg-white px-8 py-3 text-black shadow-lg transition active:scale-95 text-sm font-medium">
              Buka Undangan
            </button>
          </div>

          <div className="h-10" />
        </div>
      </section>

      {/* Section 2 */}
      <section
        id="section-2"
        className="relative w-full max-w-md min-h-screen overflow-hidden text-white bg-zinc-900 flex-shrink-0">
        
        {/* Foto pertama (Full) yang akan bergeser ke samping */}
        <motion.div
          initial={{ x: 0 }}
          whileInView={{ x: "-100%" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-20">
          <Image src={background} alt="foto pertama" className="h-full w-full object-cover" />
        </motion.div>

        {/* Foto kedua (Background) & Gradient Putih di Bawah */}
        <div className="absolute inset-0 z-10">
          <Image src={background} alt="foto kedua" className="h-full w-full object-cover" />
          
          {/* Gradient putih dari bawah, tidak full ke atas */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-linear-to-t from-black via-black/50 to-transparent pointer-events-none" />
        </div>

        {/* Konten Text yang menyerupai referensi gambar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
          className="relative z-30 flex min-h-screen flex-col items-center justify-center p-8 text-center">
          
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-6xl font-light drop-shadow-md" style={{ fontFamily: "cursive" }}>
              Anggi & Dwi
            </h2>
            
            <div className="h-[1px] w-48 bg-white/90 my-4 shadow-sm" />
            
            <p className="tracking-[0.25em] text-sm font-medium drop-shadow-md">
              27 • 09 • 26
            </p>
          </div>

        </motion.div>

      </section>
    </main>
  );
}
