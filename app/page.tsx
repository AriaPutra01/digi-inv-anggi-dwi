"use client";

import { useSearchParams } from "next/navigation";

import g1 from "@/app/images/bride.webp";
import g2 from "@/app/images/embrance.webp";
import g3 from "@/app/images/groom.webp";
import g4 from "@/app/images/hold-attached.webp";
import g5 from "@/app/images/hold-distance.webp";
import g6 from "@/app/images/hold-gazing-close.webp";
import g7 from "@/app/images/hold-gazing-far.webp";
import g8 from "@/app/images/hold-gazing.webp";
import g9 from "@/app/images/hold-normal.webp";
import g10 from "@/app/images/hold-pulled.webp";
import g11 from "@/app/images/hold-style.webp";
import g12 from "@/app/images/looking-at.webp";
import g13 from "@/app/images/sit-down.webp";
const galleryImages = [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12, g13];

import bgCover from "@/app/images/hold-attached.webp";
import bgSection2Base from "@/app/images/sit-down.webp";
import bgSection2Main from "@/app/images/hold-gazing.webp";
import bgBride from "@/app/images/bride.webp";
import bgGroom from "@/app/images/groom.webp";
import bgGlobalSticky from "@/app/images/hold-style.webp";
import bgAkad from "@/app/images/hold-normal.webp";
import bgResepsi from "@/app/images/hold-distance.webp";
import bgStory1 from "@/app/images/looking-at.webp";
import bgStory2 from "@/app/images/embrance.webp";
import bgStory3 from "@/app/images/hold-gazing-close.webp";
import bgGallery1 from "@/app/images/hold-pulled.webp";
import bgGallery2 from "@/app/images/hold-gazing-far.webp";
import bgGallery3 from "@/app/images/hold-normal.webp";
import bgGift from "@/app/images/sit-down.webp";
import bgQuoteBase from "@/app/images/hold-attached.webp";
import bgQuoteMain from "@/app/images/hold-gazing.webp";
import Image from "next/image";
import {
  MapPin,
  ChevronDown,
  ChevronUp,
  Copy,
  CheckCircle,
  XCircle,
  MessageCircle,
  Camera,
  Music,
  VolumeX
} from "lucide-react";
import { useState, useEffect, Suspense, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

function HomeContent() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Waktu Hitung Mundur (27 September 2026)
  const targetDate = new Date("2026-09-27T09:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const searchParams = useSearchParams();
  const to = searchParams.get("to");

  const [isOpen, setIsOpen] = useState(false);
  const [isSec3InView, setIsSec3InView] = useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [copiedText, setCopiedText] = useState("");
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [isSec12InView, setIsSec12InView] = useState(false);

  // Pastikan selalu mulai dari atas saat komponen dimuat (refresh)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBukaUndangan = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => console.log("Audio play prevented"));
    }
    // Memberikan sedikit waktu agar DOM update (menghilangkan overflow-hidden) sebelum scroll
    setTimeout(() => {
      document.getElementById("section-2")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main
      className={`bg-zinc-900 flex flex-col items-center w-full transition-all ${
        isOpen ? "min-h-screen" : "h-screen overflow-hidden"
      }`}>
      {/* Global Fixed Background untuk Section 5 */}
      <div className="fixed top-0 inset-x-0 mx-auto w-full max-w-md h-screen z-0">
        {/* Diberi efek grayscale sementara agar terlihat berbeda dari Section 2. Nanti bisa diganti dengan foto lain */}
        <Image
          src={bgGlobalSticky}
          alt="global fixed background"
          className="h-full w-full object-cover grayscale opacity-90"
        />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      {/* Section 1: Cover / Sampul Depan */}
      <section className="relative w-full max-w-md min-h-screen overflow-hidden text-white shrink-0 z-20 bg-zinc-900">
        <div className="absolute inset-0">
          <Image src={bgCover} alt="anggi dan dwi" className="h-full w-full object-cover opacity-40" priority />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col px-6 py-8">
          <div className="flex justify-between items-center text-[11px] font-medium opacity-90">
            <span>27 September 2026</span>
            <span>Wedding Invitation</span>
            <span className="flex gap-1 items-center">
              <MapPin size={14} /> Jawa Barat
            </span>
          </div>

          <h1 className="mt-5 text-center text-5xl font-light tracking-wide">The Wedding Of</h1>
          <div className="flex-1"></div>

          <div className="text-center space-y-6">
            <h2 className="text-5xl italic font-light" style={{ fontFamily: "cursive" }}>
              Dwi & Anggi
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

      {/* WRAPPER SECTION 2 & 3 */}
      {/* Mengunci efek sticky Section 2 hanya sampai Section 3 selesai discroll */}
      <div className="relative w-full flex flex-col items-center z-10">
        {/* Section 2 (Wedding Date) */}
        <section
          id="section-2"
          className="sticky top-0 w-full max-w-md min-h-screen overflow-hidden text-white shrink-0 z-10 shadow-2xl">
          {/* Background dasar Section 2 yang terlihat saat foto kedua bergeser ke kiri */}
          <div className="absolute inset-0 z-0 bg-zinc-900">
            <Image src={bgSection2Base} alt="background dasar" className="h-full w-full object-cover opacity-60" />
          </div>

          {/* Foto pertama (Full) yang bergeser ke kiri saat Section 2 muncul */}
          <motion.div
            initial={{ x: 0 }}
            whileInView={{ x: "-100%" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 z-20">
            <Image src={bgSection2Main} alt="foto pertama" className="h-full w-full object-cover" />
          </motion.div>

          {/* Foto kedua (Background) & Gradient Putih di Bawah - Bergeser ketika Section 3 discroll! */}
          <motion.div
            animate={{ x: isSec3InView ? "-100%" : "0%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 z-10 bg-zinc-900">
            <Image src={bgSection2Main} alt="foto kedua" className="h-full w-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-linear-to-t from-zinc-900 via-zinc-900/50 to-transparent pointer-events-none" />
          </motion.div>

          {/* Konten Text */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
            animate={{ opacity: isSec3InView ? 0 : 1, transition: { duration: 0.8 } }}
            className="relative z-30 flex min-h-screen flex-col items-center justify-center p-8 text-center">
            <div className="flex flex-col items-center justify-center">
              <h2 className="text-6xl font-light drop-shadow-md" style={{ fontFamily: "cursive" }}>
                Dwi & Anggi
              </h2>
              <div className="h-px w-48 bg-white/90 my-4 shadow-sm" />
              <p className="tracking-[0.25em] text-sm font-medium drop-shadow-md">27 • 09 • 26</p>
            </div>
          </motion.div>
        </section>

        {/* Section 3 (Profil Mempelai Wanita) */}
        <section
          id="section-3"
          className="relative w-full max-w-md min-h-screen overflow-hidden text-slate-900 shrink-0 z-20 bg-zinc-900">
          {/* Full Background dengan Overlay Putih Transparan */}
          <div className="absolute inset-0 z-0">
            <Image src={bgBride} alt="mempelai wanita full" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-white/30" />
          </div>

          {/* Trigger untuk Section 2 Background Slide */}
          <motion.div
            className="absolute inset-0 z-10 pointer-events-none"
            onViewportEnter={() => setIsSec3InView(true)}
            onViewportLeave={(entry: any) => {
              // Rollback animasi kalau scroll balik ke atas
              if (entry?.boundingClientRect.top > 0) setIsSec3InView(false);
            }}
            viewport={{ amount: 0.4 }}
          />

          <div className="relative z-20 flex flex-col px-8 pt-24 min-h-screen">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-6xl font-light mb-8 drop-shadow-sm"
              style={{ fontFamily: "cursive" }}>
              Dwi Indriyani
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-4">
              <div>
                <p className="font-bold text-sm mb-1 text-slate-900 drop-shadow-sm">Putri Ketiga dari</p>
                <p className="text-sm font-medium opacity-80 leading-relaxed text-slate-800 drop-shadow-sm">
                  Bapak Ahmad Nasir (Alm)
                  <br />
                  &amp; Ibu Jubaedah
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* WRAPPER SECTION 4 & 5 */}
      {/* Membungkus Section 4 dan 5 agar background parallax Section 5 bersifat lokal dan modular. */}
      {/* Saat Section 4 naik, ia akan menutupi background sticky yang sedang naik. Begitu Section 4 selesai, background sticky sudah 'stay' di atas untuk Section 5. */}
      <div className="relative w-full flex flex-col items-center z-10">
        {/* Local Sticky Background untuk Section 5 */}
        <div className="absolute inset-0 mx-auto w-full max-w-md z-0">
          <div className="sticky top-0 w-full h-screen overflow-hidden">
            {/* Diberi efek grayscale sementara agar terlihat berbeda dari Section 2. */}
            <Image
              src={bgGlobalSticky}
              alt="background section 5"
              className="h-full w-full object-cover grayscale opacity-90"
            />
            <div className="absolute inset-0 bg-white/40" />
          </div>
        </div>

        {/* Section 4 (Profil Mempelai Pria) */}
        {/* Background hitam solid diperlukan agar menutupi background sticky di belakangnya selama proses scroll */}
        <section
          id="section-4"
          className="relative w-full max-w-md min-h-screen overflow-hidden text-slate-900 shrink-0 z-20 bg-zinc-900">
          {/* Full Background dengan Overlay Putih Transparan */}
          <div className="absolute inset-0 z-0">
            <Image src={bgGroom} alt="mempelai pria full" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-white/30" />
          </div>

          <div className="relative z-20 flex flex-col items-end text-right px-8 pt-24 min-h-screen">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-6xl font-light mb-8 drop-shadow-sm"
              style={{ fontFamily: "cursive" }}>
              Anggi Ibrahim
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-4">
              <div>
                <p className="font-bold text-sm mb-1 text-slate-900 drop-shadow-sm">Putra Kedua dari</p>
                <p className="text-sm font-medium opacity-80 leading-relaxed text-slate-800 drop-shadow-sm">
                  Bapak Adi Goceng (Alm)
                  <br />
                  &amp; Ibu Sanem
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 5 (Quote & Countdown) */}
        {/* Background transparan, sehingga memperlihatkan Local Sticky Background di z-0 saat discroll */}
        <section id="section-5" className="relative w-full max-w-md min-h-screen shrink-0 z-10">
          {/* Parallax Kotak (Card) yang muncul dari bawah layar */}
          <div className="relative z-10 flex flex-col items-center px-6 pt-[20vh] pb-[20vh]">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1 }}
              className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl text-slate-800 text-center w-full max-w-sm border border-white/40">
              <p className="text-xs leading-relaxed opacity-90 mb-5 text-slate-700">
                "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu
                sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih
                dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum
                yang berfikir."
              </p>
              <p className="font-bold text-xs mb-8 text-slate-800">(QS. Ar-Rum: 21)</p>

              {/* Countdown */}
              <div className="flex justify-center gap-6 text-center text-slate-900">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-light mb-1">{timeLeft.days.toString().padStart(2, '0')}</span>
                  <span className="text-[9px] tracking-widest uppercase opacity-70">Hari</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-light mb-1">{timeLeft.hours.toString().padStart(2, '0')}</span>
                  <span className="text-[9px] tracking-widest uppercase opacity-70">Jam</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-light mb-1">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                  <span className="text-[9px] tracking-widest uppercase opacity-70">Menit</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-light mb-1">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                  <span className="text-[9px] tracking-widest uppercase opacity-70">Detik</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Section 6 (Akad Nikah) */}
      <section
        id="section-6"
        className="relative w-full max-w-md min-h-screen overflow-hidden text-slate-900 shrink-0 z-20 bg-slate-50">
        {/* Background Image dengan Overlay Gradient memudar ke putih di bagian bawah */}
        <div className="absolute inset-0 z-0 h-[70vh]">
          <Image src={bgAkad} alt="akad nikah" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-slate-50 via-slate-50/50 to-transparent" />
        </div>

        {/* Konten Text */}
        <div className="relative z-10 flex flex-col items-start justify-end min-h-screen pb-20 px-8 text-left space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-6xl font-light drop-shadow-sm"
            style={{ fontFamily: "cursive" }}>
            Akad Nikah
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6 flex flex-col items-start">
            <div className="space-y-1">
              <p className="font-bold text-sm tracking-wide text-slate-800">MINGGU, 27 SEPTEMBER 2026</p>
              <p className="text-sm text-slate-700">Pukul : 09:00 - 10:00 WIB</p>
            </div>

            <div className="space-y-1">
              <p className="font-bold text-sm tracking-wide text-slate-800">LOKASI AKAD NIKAH</p>
              <p className="text-xs opacity-90 font-medium text-slate-700">Tempat: Kediaman mempelai wanita</p>
              <p className="text-xs opacity-80 leading-relaxed text-slate-700 max-w-[280px]">
                Kp Cikedokan RT/001 RW/006 Ds Cikedokan Kec Cikarang Barat Kabupaten Bekasi
              </p>
            </div>

            <a
              href="https://google.com/maps?q=-6.337956,107.082077"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-white px-8 py-3 text-sm font-medium text-slate-800 shadow-md border border-slate-200 transition active:scale-95 hover:bg-slate-50 mt-2">
              <MapPin size={16} /> Buka Maps
            </a>
          </motion.div>
        </div>
      </section>

      {/* Section 7 (Resepsi Nikah) */}
      <section
        id="section-7"
        className="relative w-full max-w-md min-h-screen overflow-hidden text-slate-900 shrink-0 z-20 bg-slate-50">
        {/* Background Image dengan Overlay Gradient memudar ke putih di bagian bawah */}
        <div className="absolute inset-0 z-0 h-[70vh]">
          <Image src={bgResepsi} alt="resepsi nikah" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-slate-50 via-slate-50/50 to-transparent" />
        </div>

        {/* Konten Text */}
        <div className="relative z-10 flex flex-col items-end justify-end min-h-screen pb-20 px-8 text-right space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-6xl font-light drop-shadow-sm"
            style={{ fontFamily: "cursive" }}>
            Resepsi Nikah
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6 flex flex-col items-end">
            <div className="space-y-1">
              <p className="font-bold text-sm tracking-wide text-slate-800">MINGGU, 27 SEPTEMBER 2026</p>
              <p className="text-sm text-slate-700">Pukul : 10:00 WIB - Selesai</p>
            </div>

            <div className="space-y-1">
              <p className="font-bold text-sm tracking-wide text-slate-800">LOKASI RESEPSI</p>
              <p className="text-xs opacity-90 font-medium text-slate-700">Tempat: Kediaman mempelai wanita</p>
              <p className="text-xs opacity-80 leading-relaxed text-slate-700 max-w-[280px]">
                Kp Cikedokan RT/001 RW/006 Ds Cikedokan Kec Cikarang Barat Kabupaten Bekasi
              </p>
            </div>

            <a
              href="https://google.com/maps?q=-6.337956,107.082077"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-white px-8 py-3 text-sm font-medium text-slate-800 shadow-md border border-slate-200 transition active:scale-95 hover:bg-slate-50 mt-2">
              <MapPin size={16} /> Buka Maps
            </a>
          </motion.div>
        </div>
      </section>

      {/* Section 8 (Our Love Story) */}
      <section
        id="section-8"
        className="relative w-full max-w-md bg-slate-50 text-slate-800 flex flex-col items-center pt-24 pb-24 z-20 shrink-0">
        <motion.h2
          className="text-3xl font-serif tracking-widest uppercase mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}>
          Our Love Story
        </motion.h2>

        {/* Story 1: Awal Pertemuan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center w-full px-6">
          <div className="h-20 w-[1px] bg-slate-400 mb-6" />
          <h3 className="text-4xl mb-8" style={{ fontFamily: "cursive" }}>
            Awal Kisah
          </h3>

          <div className="w-full aspect-[3/4] relative overflow-hidden shadow-lg rounded-sm">
            <Image src={bgStory1} alt="Awal Kisah" className="w-full h-full object-cover" />
          </div>

          <p className="text-center text-sm leading-relaxed text-slate-600 mt-8 px-2">
            Tidak pernah kami sangka, dua orang asing yang berjalan di jalan hidup masing-masing akan dipertemukan oleh semesta. Berawal dari sapaan sederhana, tumbuh percakapan yang tak pernah terasa membosankan. Hari demi hari, tanpa disadari, nama yang dulu biasa saja perlahan menjadi doa yang selalu ingin disebutkan.
          </p>
          <p className="font-serif tracking-widest text-slate-500 mt-4">- 2025 -</p>
        </motion.div>

        {/* Story 2: Lamaran */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center w-full px-6 mt-4">
          <div className="h-20 w-[1px] bg-slate-400 mb-6" />
          <h3 className="text-4xl mb-8" style={{ fontFamily: "cursive" }}>
            Lamaran
          </h3>

          <div className="w-full aspect-[3/4] relative overflow-hidden shadow-lg rounded-sm">
            <Image src={bgStory2} alt="Lamaran" className="w-full h-full object-cover" />
          </div>

          <p className="text-center text-sm leading-relaxed text-slate-600 mt-8 px-2">
            Setelah mantap satu sama lain, kami memutuskan untuk melangkah ke jenjang yang lebih serius dengan
            melangsungkan lamaran.
          </p>
          <p className="font-serif tracking-widest text-slate-500 mt-4">- 2026 -</p>
        </motion.div>

        {/* Story 3: Pernikahan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center w-full px-6 mt-4">
          <div className="h-20 w-[1px] bg-slate-400 mb-6" />
          <h3 className="text-4xl mb-8" style={{ fontFamily: "cursive" }}>
            Pernikahan
          </h3>

          <div className="w-full aspect-[3/4] relative overflow-hidden shadow-lg rounded-sm">
            <Image src={bgStory3} alt="Pernikahan" className="w-full h-full object-cover" />
          </div>

          <p className="text-center text-sm leading-relaxed text-slate-600 mt-8 px-2">
            Hari yang paling dinanti akhirnya tiba. Mengikat janji suci sehidup semati, untuk membangun keluarga kecil
            yang sakinah, mawaddah, warahmah bersama.
          </p>
          <p className="font-serif tracking-widest text-slate-500 mt-4">- 2026 -</p>
        </motion.div>
      </section>

      {/* Section 9 (Our Gallery) */}
      <section
        id="section-9"
        className="relative w-full max-w-md bg-white text-slate-800 flex flex-col items-center pt-24 pb-24 z-20 shrink-0">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-12 relative">
          {/* Efek coretan cat di belakang teks */}
          <div className="absolute -top-3 left-0 w-24 h-10 bg-slate-300/50 -rotate-6 rounded-md blur-[1px]" />

          <span className="text-sm font-serif tracking-widest uppercase mb-[-12px] z-10 relative text-slate-600">
            Our
          </span>
          <h2 className="text-7xl font-light drop-shadow-sm relative z-10" style={{ fontFamily: "cursive" }}>
            Gallery
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="w-full px-6 columns-2 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.2 }}
              className="w-full relative overflow-hidden shadow-md break-inside-avoid rounded-md">
              <Image src={img} alt={`Gallery ${i}`} className="w-full h-auto object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 10 (Wedding Gift) */}
      <section
        id="section-10"
        className="relative w-full max-w-md bg-zinc-800 text-white flex flex-col items-center pt-24 pb-24 z-20 shrink-0 min-h-screen">
        {/* Kontainer Kartu Hadiah */}
        <div className="w-[85%] bg-white text-slate-800 rounded-lg shadow-xl overflow-hidden mt-8">
          {/* Header / Foto */}
          <div className="relative w-full aspect-[4/3]">
            <Image src={bgGift} alt="Wedding Gift" className="w-full h-full object-cover" />
            {/* Overlay gelap agar teks terbaca */}
            <div className="absolute inset-0 bg-zinc-900/20" />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-4xl drop-shadow-lg font-light text-center w-full"
              style={{ fontFamily: "cursive" }}>
              Wedding Gift
            </div>
          </div>

          {/* Deskripsi */}
          <div className="p-6 flex flex-col items-center text-center space-y-6">
            <p className="text-xs leading-relaxed opacity-80 text-slate-600">
              Doa restu keluarga sahabat, serta rekan-rekan semua di pernikahan kami sudah sangat cukup sebagai hadiah
              terindah. Namun jika Bapak/Ibu/Saudara/i ingin memberikan tanda kasih untuk kami, dapat melalui :
            </p>

            <button
              onClick={() => setIsGiftOpen(!isGiftOpen)}
              className="flex items-center gap-2 bg-zinc-800 text-white px-6 py-3 rounded-md text-sm font-medium shadow-md transition active:scale-95 hover:bg-zinc-800/90">
              Lihat Rekening
              {isGiftOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Area Dropdown Rekening & Alamat */}
          <AnimatePresence>
            {isGiftOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="px-6 pb-6 space-y-6 flex flex-col items-center overflow-hidden">
                <div className="w-full h-px bg-slate-200 mb-2" />

                {/* Kartu Bank Mandiri */}
                <div className="w-full bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl p-5 shadow-lg relative overflow-hidden text-white border border-blue-700/50">
                  {/* Decorative element */}
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-xl" />
                  
                  <div className="text-left relative z-10">
                    <p className="font-bold text-yellow-400 mb-6 text-sm tracking-widest italic">mandiri</p>
                    <p className="font-mono text-xl font-bold tracking-widest mb-4 drop-shadow-md">1560 0265 1881 3</p>
                    <div className="flex flex-col">
                      <p className="text-[9px] text-blue-200 mb-1 uppercase tracking-widest">Cardholder Name</p>
                      <p className="font-bold text-xs uppercase tracking-wide">DWI INDRIYANI</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleCopy("1560026518813")}
                    className="absolute bottom-5 right-5 bg-white/10 hover:bg-white/20 text-white p-2 rounded-md shadow-sm backdrop-blur-sm transition active:scale-95 border border-white/10 z-10">
                    {copiedText === "1560026518813" ? <CheckCircle size={16} /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Kartu Bank BNI */}
                <div className="w-full bg-gradient-to-br from-teal-700 to-teal-600 rounded-xl p-5 shadow-lg relative overflow-hidden text-white border border-teal-500/50">
                  {/* Decorative element */}
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-orange-400/10 rounded-full blur-2xl" />
                  <div className="absolute -left-4 -top-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />

                  <div className="text-left relative z-10">
                    <p className="font-bold text-orange-400 mb-6 text-sm tracking-widest italic">BNI</p>
                    <p className="font-mono text-xl font-bold tracking-widest mb-4 drop-shadow-md">2090 0088 83</p>
                    <div className="flex flex-col">
                      <p className="text-[9px] text-teal-200 mb-1 uppercase tracking-widest">Cardholder Name</p>
                      <p className="font-bold text-xs uppercase tracking-wide">ANGGI IBRAHIM</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleCopy("2090008883")}
                    className="absolute bottom-5 right-5 bg-white/10 hover:bg-white/20 text-white p-2 rounded-md shadow-sm backdrop-blur-sm transition active:scale-95 border border-white/10 z-10">
                    {copiedText === "2090008883" ? <CheckCircle size={16} /> : <Copy size={16} />}
                  </button>
                </div>

                <h3 className="font-serif text-lg tracking-widest mt-6">Kirim Hadiah Fisik</h3>

                {/* Alamat Fisik */}
                <div className="w-full bg-slate-100 rounded-xl p-4 shadow-sm border border-slate-200 relative">
                  <p className="text-xs text-slate-600 leading-relaxed text-left pr-10">
                    Kp Cikedokan RT/001 RW/006 Ds Cikedokan Kec Cikarang Barat Kabupaten Bekasi
                  </p>
                  <button 
                    onClick={() => handleCopy("Kp Cikedokan RT/001 RW/006 Ds Cikedokan Kec Cikarang Barat Kabupaten Bekasi")}
                    className="absolute top-1/2 -translate-y-1/2 right-4 bg-zinc-800 text-white p-2 rounded-md shadow hover:bg-zinc-800/80 transition active:scale-95">
                    {copiedText === "Kp Cikedokan RT/001 RW/006 Ds Cikedokan Kec Cikarang Barat Kabupaten Bekasi" ? <CheckCircle size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* WRAPPER SECTION 11 & 12 */}
      {/* Menggunakan teknik yang sama dengan Section 4 & 5 agar background sticky terkurung rapi */}
      <div className="relative w-full flex flex-col items-center z-10">
        {/* Local Sticky Background untuk Section 12 */}
        <div className="absolute inset-0 mx-auto w-full max-w-md z-0">
          <div className="sticky top-0 w-full h-screen overflow-hidden">
            {/* Background Dasar (terlihat setelah layer atas bergeser) */}
            <div className="absolute inset-0 z-0 bg-zinc-800">
              <Image
                src={bgQuoteBase}
                alt="background dasar 12"
                className="h-full w-full object-cover opacity-40 grayscale"
              />
            </div>

            {/* Background Utama (bergeser ke kiri saat Section 12 muncul) */}
            <motion.div
              className="absolute inset-0 z-10"
              animate={{ x: isSec12InView ? "-100%" : "0%" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}>
              <Image src={bgQuoteMain} alt="background utama 12" className="h-full w-full object-cover grayscale" />
              <div className="absolute inset-0 bg-zinc-900/60" />
            </motion.div>
          </div>
        </div>

        {/* Section 11 (RSVP & Ucapan) */}
        {/* Background di-set solid (bg-slate-50) agar menutupi sticky background saat user masih di section ini */}
        <section
          id="section-11"
          className="relative w-full max-w-md bg-slate-50 text-slate-800 flex flex-col items-center pt-24 pb-32 z-20 shrink-0 min-h-screen">
          <div className="w-[85%] bg-white rounded-lg shadow-xl p-8 flex flex-col space-y-6 relative overflow-hidden border border-slate-100">
            <h2 className="text-3xl font-bold text-slate-800 leading-tight">
              RSVP <br />
              <span className="font-light text-xl text-slate-600">Doa & Ucapan</span>
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed pr-4">
              Doakan dan berikan ucapan kepada kedua mempelai pada hari pernikahan.
            </p>

            <div className="flex flex-col gap-4 w-full pt-4">
              <input
                type="text"
                placeholder="Masukkan Nama Anda..."
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:border-slate-400 transition"
              />
              <textarea
                placeholder="Berikan doa & ucapan (Opsional)..."
                value={rsvpMessage}
                onChange={(e) => setRsvpMessage(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-700 outline-none focus:border-slate-400 transition resize-none"
              />
              <div className="flex gap-4 w-full">
                <a
                  href={`https://wa.me/628979774697?text=Halo,%20saya%20*${encodeURIComponent(rsvpName.trim() || "Tamu")}*%20ingin%20mengkonfirmasi%20bahwa%20saya%20*HADIR*%20pada%20acara%20pernikahan%20Dwi%20%26%20Anggi.${rsvpMessage.trim() ? `%0A%0ADoa%20%26%20Ucapan:%0A_${encodeURIComponent(rsvpMessage.trim())}_` : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex flex-col items-center justify-center gap-3 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 py-5 rounded-md shadow-sm transition active:scale-95">
                  <CheckCircle size={24} className="text-slate-400 stroke-[1.5]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Hadir</span>
                </a>

                <a
                  href={`https://wa.me/628979774697?text=Halo,%20saya%20*${encodeURIComponent(rsvpName.trim() || "Tamu")}*%20ingin%20mengkonfirmasi%20bahwa%20saya%20*TIDAK%20HADIR*%20pada%20acara%20pernikahan%20Dwi%20%26%20Anggi.%20Selamat%20ya!${rsvpMessage.trim() ? `%0A%0ADoa%20%26%20Ucapan:%0A_${encodeURIComponent(rsvpMessage.trim())}_` : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex flex-col items-center justify-center gap-3 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 py-5 rounded-md shadow-sm transition active:scale-95">
                  <XCircle size={24} className="text-slate-400 stroke-[1.5]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 text-center">
                    Tidak Hadir
                  </span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6">
              <p className="text-xs text-slate-400 italic">Comments are closed</p>
            </div>
          </div>
        </section>

        {/* Section 12 (Quote) */}
        {/* Background transparan agar sticky background terlihat */}
        <section
          id="section-12"
          className="relative w-full max-w-md min-h-screen flex-shrink-0 z-10 flex flex-col items-center justify-center text-white px-10 text-center pb-20">
          <motion.div
            className="w-full absolute inset-0 pointer-events-none"
            onViewportEnter={() => setIsSec12InView(true)}
            onViewportLeave={(entry: any) => {
              if (entry?.boundingClientRect.top > 0) setIsSec12InView(false);
            }}
            viewport={{ amount: 0.1 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="z-20">
            <p className="text-sm font-medium leading-relaxed drop-shadow-lg mb-8">
              "Semoga Allah memberkahimu dan memberkahi apa yang menjadi tanggung jawabmu, serta menyatukan kalian
              berdua dalam kebaikan."
            </p>
            <p className="text-xs font-bold drop-shadow-lg opacity-90">
              (HR. Ahmad, at-Tirmidzi, an-Nasa'i, Abu Dawud, dan Ibnu Majah)
            </p>
          </motion.div>
        </section>

        {/* Section 13 (Thanks) */}
        {/* Masih di dalam wrapper agar background biru sticky tetap terlihat */}
        <section
          id="section-13"
          className="relative w-full max-w-md min-h-screen flex-shrink-0 z-10 flex flex-col items-center justify-center text-white px-8 text-center pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 1 }}
            className="z-20 flex flex-col items-center space-y-6">
            <h2 className="text-6xl font-light mb-2 drop-shadow-sm" style={{ fontFamily: "cursive" }}>
              Dwi &amp; Anggi
            </h2>

            <p className="text-xs font-medium leading-relaxed drop-shadow-md px-4">
              Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
              kepada kami.
            </p>

            <p className="text-xs font-medium leading-relaxed drop-shadow-md">
              Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.
            </p>

            <p className="text-sm font-bold drop-shadow-md pt-2">Terima Kasih.</p>
          </motion.div>
        </section>
      </div>

      {/* Section 14 (Footer) */}
      {/* Di luar wrapper dengan background solid, sehingga sticky background akan ikut scroll naik */}
      <section
        id="section-14"
        className="relative w-full max-w-md bg-zinc-800 text-white flex flex-col items-center justify-center py-16 z-20 shrink-0 border-t border-white/10">
        <p className="text-xs text-slate-300 mb-8 opacity-80">Made With Love by : Aria Saputra</p>

        <div className="flex gap-4 mb-8">
          <a
            href="https://wa.me/6283185741176"
            target="_blank"
            rel="noreferrer"
            className="p-2 border border-slate-400 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition">
            <MessageCircle size={18} />
          </a>
          <a
            href="https://instagram.com/0ne2Manyy"
            target="_blank"
            rel="noreferrer"
            className="p-2 border border-slate-400 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition">
            <Camera size={18} />
          </a>
        </div>

        <p className="text-[10px] text-slate-400 opacity-60">Digital Invitation</p>
      </section>

      {/* Audio Element */}
      <audio ref={audioRef} src="/music/di-akhir-perang.mp3" loop />

      {/* Scroll to Top Button */}
      {isOpen && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-[5.5rem] right-6 z-50 p-3 bg-white text-slate-800 rounded-full shadow-lg border border-slate-200 hover:bg-slate-50 transition active:scale-95">
          <ChevronUp size={20} />
        </button>
      )}

      {/* Floating Music Button */}
      {isOpen && (
        <button
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 z-50 p-3 bg-zinc-800 text-white rounded-full shadow-lg hover:bg-zinc-700 transition active:scale-95">
          {isPlaying ? <Music size={20} /> : <VolumeX size={20} />}
        </button>
      )}
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
