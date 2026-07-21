"use client";

import { useSearchParams } from "next/navigation";
import background from "@/app/images/hold-gazing.webp";
import Image from "next/image";
import { MapPin } from "lucide-react";

export default function Home() {
  const searchParams = useSearchParams();

  const to = searchParams.get("to");

  return (
    <main className="min-h-screen bg-black flex justify-center">
      {/* Mobile Container */}
      <section className="relative w-full max-w-md min-h-screen overflow-hidden text-white">
        {/* Background */}
        <div className="absolute inset-0">
          <Image src={background} alt="anggi dan dwi" className="h-full w-full object-cover opacity-40" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex min-h-screen flex-col px-6 py-8">
          {/* Top Info */}
          <div className="flex justify-between items-center text-[11px] font-medium opacity-90">
            <span>27 September 2026</span>

            <span>Wedding Invitation</span>

            <span className="flex gap-1 items-center">
              <MapPin /> Jawa Barat
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-5 text-center text-5xl font-light tracking-wide">The Wedding Of</h1>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Couple */}
          <div className="text-center space-y-6">
            <h2
              className="text-5xl italic font-light"
              style={{
                fontFamily: "cursive"
              }}>
              Anggi & Dwi
            </h2>

            <div className="relative w-fit mx-auto">
              <p className="absolute -top-3 -left-4" style={{ fontFamily: "cursive" }}>
                Dear
              </p>
              <h3 className="relative text-4xl font-light">{to || "Tamu Undangan"}</h3>
            </div>

            <p className="text-xs leading-6 opacity-80 px-3">
              Teriring Rasa Syukur Dan Mengharap Ridho Allah Subhanahu Wa Ta'ala, Kami Mengundang Bapak/Ibu/Saudara/i
              Untuk Hadir Pada Acara Pernikahan Kami.
            </p>

            <button className="rounded bg-white px-8 py-3 text-black shadow-lg transition active:scale-95">
              Buka Undangan
            </button>
          </div>

          <div className="h-10" />
        </div>
      </section>
    </main>
  );
}
