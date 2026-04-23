"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [tripType, setTripType] = useState("oneway");

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  const destinations = [
    { city: "Labuan Bajo", country: "Indonesia", image: "/images/Labuan-Bajo.png" },
    { city: "Tokyo", country: "Japan", image: "/images/Tokyo.png" },
    { city: "Singapore", country: "Singapore", image: "/images/Singapore.png" },
  ];

  const promos = [
    { from: "Jakarta", to: "Yogyakarta", class: "Economy", date: "01 Mei 26", price: "1.124.120" },
    { from: "Surabaya", to: "Denpasar Bali", class: "Business", date: "26 Apr 26", price: "792.300" },
    { from: "Jakarta", to: "Singapore", class: "First Class", date: "15 Jul 26", price: "721.875" },
  ];

  const news = [
    {
      id: 1,
      image: "/images/Berita1.png",
      title: "Garuda Indonesia urges the public to use official channels for travel information",
      summary: "In response to the widespread offering of abnormally priced tickets...",
    },
    {
      id: 2,
      image: "/images/Berita2.png",
      title: "Garuda Indonesia Opens New Flight Routes to 3 Major Cities",
      summary: "Garuda Indonesia President Director Irfan Setiaputra said...",
    },
    {
      id: 3,
      image: "/images/Berita3.png",
      title: "Pesawat Garuda Indonesia dengan Design Pikachu Berkemeja",
      summary: "Garuda Indonesia President Director Irfan Setiaputra revealed...",
    },
  ];

  const footerLinks = {
    Layanan: ["Pesan Tiket", "Upgrade Kelas", "Check-in Online", "Status Penerbangan", "Bagasi & Kargo"],
    Destinasi: ["Indonesia", "Asia Tenggara", "Asia Timur", "Eropa", "Australia"],
    Perusahaan: ["Tentang Kami", "Karir", "Ruang Pers", "Investor Relations", "Keberlanjutan"],
    Bantuan: ["Pusat Bantuan", "Hubungi Kami", "Kebijakan Privasi", "Syarat & Ketentuan", "Aksesibilitas"],
  };

  return (
    <div
      className="bg-white min-h-screen text-gray-900"
      style={{ fontFamily: '"Inter", sans-serif', letterSpacing: "-0.01em" }}
    >
      {/* ─── HERO ─── */}
      <section
        className="relative min-h-[95vh] flex flex-col bg-cover bg-center"
        style={{ backgroundImage: "url('/images/Background.png')" }}
      >
        <div className="absolute inset-0 bg-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-8 flex flex-col h-full">
          {/* Navbar */}
          <nav className="flex justify-between items-center text-white mb-20">
            <Image
              src="/images/Garuda-logo.png"
              alt="Garuda Indonesia"
              width={156}
              height={48}
              className="object-contain"
            />
            <div className="hidden lg:flex gap-9 text-[14px] font-medium">
              {["Perjalanan", "Destinasi", "Penawaran", "To Do", "Lainnya"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-blue-200 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="text-[14px] font-medium border border-white/40 px-5 py-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-white hover:text-blue-900 transition-all">
              Daftar / Masuk
            </div>
          </nav>

          {/* Hero Text */}
          <div className="text-white mb-20">
            <p className="text-lg font-normal opacity-80 mb-2">Wujudkan liburan impianmu ke</p>
            <div className="flex justify-between items-end w-full">
              <div>
                <h1 className="text-[88px] font-bold leading-none tracking-tight">
                  Labuan Bajo
                </h1>
                <p className="text-xl mt-4 font-normal opacity-90">
                  Bersama{" "}
                  <span className="font-semibold">Garuda Indonesia</span>
                </p>
              </div>
              <div className="text-right pb-2">
                <p className="text-sm font-medium opacity-70 mb-1">Mulai Dari</p>
                <p className="text-3xl font-bold">IDR 2,000,000</p>
              </div>
            </div>
          </div>

          {/* Booking Widget */}
          <div className="mt-auto mb-[-80px] w-full max-w-6xl mx-auto">
            <div className="flex justify-center gap-3 mb-[-22px] relative z-20">
              {[
                { label: "Penerbangan", icon: "/images/Logopesawat.png", active: true },
                { label: "Upgrade", icon: "/images/Logoupgrade.png", active: false },
                { label: "Layanan Lain", icon: "/images/Logolayanan.png", active: false },
              ].map(({ label, icon, active }) => (
                <button
                  key={label}
                  className={`flex items-center gap-2.5 px-6 py-3.5 rounded-full shadow-lg text-[14px] font-semibold transition-all ${
                    active
                      ? "bg-white text-[#00427a]"
                      : "bg-white/85 text-gray-400 backdrop-blur-md"
                  }`}
                >
                  <Image
                    src={icon}
                    alt={label}
                    width={18}
                    height={18}
                    className={active ? "" : "opacity-50"}
                  />
                  {label}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-[28px] p-9 pt-12 shadow-2xl border border-gray-100">
              {/* Trip type */}
              <div className="flex gap-7 mb-7 text-[13px] font-medium">
                {[
                  { id: "oneway", label: "Sekali jalan" },
                  { id: "roundtrip", label: "Pulang-pergi" },
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setTripType(id)}
                    className={`flex items-center gap-2 transition-colors ${
                      tripType === id ? "text-blue-600" : "text-gray-400"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-[3px] transition-all ${
                        tripType === id
                          ? "border-blue-600 bg-white"
                          : "border-gray-200"
                      }`}
                    />
                    {label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Dari
                  </p>
                  <p className="font-semibold text-[16px] text-gray-800">
                    Jakarta (CGK)
                  </p>
                </div>
                <div className="col-span-1 flex justify-center text-gray-300 text-lg">
                  ⇌
                </div>
                <div className="col-span-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Ke
                  </p>
                  <p className="font-semibold text-[16px] text-gray-800">
                    Labuan Bajo (LBJ)
                  </p>
                </div>
                <div className="col-span-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Pergi
                  </p>
                  <p className="font-semibold text-[16px] text-gray-800">
                    Sab, 11 Jun
                  </p>
                </div>
                <button className="col-span-2 bg-[#0064d2] text-white font-semibold h-full py-4 rounded-xl hover:bg-blue-700 transition-all text-[14px]">
                  Cari Tiket
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS & DESTINATIONS ─── */}
      <section className="bg-white pt-44 pb-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-4 text-center border-b border-gray-100 pb-14">
            {[
              ["10,000+", "Daily Flight Hours"],
              ["150+", "Destinations Served"],
              ["200+", "Fleet Aircraft"],
              ["75", "Years of Excellence"],
            ].map(([val, label], i) => (
              <div
                key={i}
                className={`py-8 ${i !== 0 ? "border-l border-gray-100" : ""}`}
              >
                <h2 className="text-[#00427a] text-6xl font-extrabold tracking-tight leading-none">
                  {val}
                </h2>
                <p className="text-gray-500 text-[12px] font-semibold tracking-widest uppercase mt-3">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20">
            <h2 className="text-[26px] font-bold text-gray-900 mb-8">
              Destinasi Populer
            </h2>
            <div className="grid grid-cols-3 gap-6">
              {destinations.map((d) => (
                <div
                  key={d.city}
                  className="relative aspect-[3/4] rounded-[32px] overflow-hidden group cursor-pointer shadow-md"
                >
                  <Image
                    src={d.image}
                    alt={d.city}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 text-white">
                    <h3 className="text-xl font-semibold">{d.city}</h3>
                    <p className="text-sm opacity-75 mt-0.5">{d.country}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROMO TIKET ─── */}
      <section className="bg-[#00427a] py-16">
        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-[26px] font-bold text-white">Promo Tiket</h2>
            <a href="#" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors">
              Lihat semua →
            </a>
          </div>

          <div className="relative flex items-center group">
            <button
              onClick={() => scroll("left")}
              className="absolute -left-5 z-10 p-3.5 bg-white/10 rounded-full hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              className="absolute -right-5 z-10 p-3.5 bg-white/10 rounded-full hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              ref={scrollRef}
              className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 w-full"
            >
              {promos.map((promo, idx) => (
                <div
                  key={idx}
                  className="min-w-[calc(33.333%-14px)] snap-start bg-white/10 border border-white/15 p-7 rounded-[24px] flex flex-col justify-between min-h-[220px] hover:bg-white/15 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-[18px] font-bold text-white leading-snug">
                      {promo.from}{" "}
                      <span className="text-white/40 font-normal">→</span>{" "}
                      {promo.to}
                    </h3>
                    <span className="text-[10px] font-bold text-white bg-red-500 px-2.5 py-1 rounded-lg ml-2 whitespace-nowrap">
                      PROMO
                    </span>
                  </div>
                  <div>
                    <div className="w-full border-t border-dashed border-white/20 my-4" />
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">
                          {promo.class} · Sekali jalan
                        </p>
                        <p className="font-semibold text-white/80 text-[14px] mt-1">
                          {promo.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">
                          Mulai dari
                        </p>
                        <p className="text-2xl font-extrabold text-white mt-1">
                          IDR {promo.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── MILES & NEWS ─── */}
      <section className="bg-white py-20 max-w-7xl mx-auto px-8">
        {/* Miles Banner */}
        <div className="relative rounded-[32px] overflow-hidden aspect-[21/8] shadow-xl flex items-center mb-20">
          <Image
            src="/images/Garuda-Miles.png"
            alt="Garuda Miles"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-900/20 to-transparent" />
          <div className="relative z-10 text-white p-14 max-w-xl">
            <h2 className="text-4xl font-bold mb-1">Garuda Miles</h2>
            <p className="text-sm font-medium opacity-70 uppercase tracking-widest mb-5">
              Unlock Rewards as You Fly
            </p>
            <p className="text-[14px] opacity-75 leading-relaxed mb-8">
              Earn miles when you fly with us and our airline partners. Join now!
            </p>
            <div className="flex gap-3">
              <button className="bg-white text-blue-900 font-semibold px-8 py-3 rounded-full text-[14px] shadow-md hover:shadow-lg transition-all">
                Beli Miles
              </button>
              <button className="border border-white/50 text-white font-semibold px-8 py-3 rounded-full text-[14px] hover:bg-white/10 transition-all">
                Apply Privilege
              </button>
            </div>
          </div>
        </div>

        {/* News */}
        <h2 className="text-[26px] font-bold text-gray-900 mb-8">Berita</h2>
        <div className="grid grid-cols-3 gap-6">
          {news.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[28px] overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-7 flex flex-col flex-grow">
                <h3 className="text-[15px] font-semibold text-gray-900 mb-3 line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13px] text-gray-400 line-clamp-3 leading-relaxed mb-6 flex-grow">
                  {item.summary}
                </p>
                <button className="mt-auto bg-[#00427a] text-white text-[12px] font-medium px-7 py-2.5 rounded-full self-start hover:bg-blue-900 transition-all">
                  Baca Selengkapnya
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-[#00427a] text-white mt-8">
        <div className="max-w-7xl mx-auto px-8 py-14">
          <div className="grid grid-cols-5 gap-10">
            {/* Brand column */}
            <div className="col-span-1">
              <Image
                src="/images/Garuda-logo.png"
                alt="Garuda Indonesia"
                width={130}
                height={40}
                className="object-contain brightness-0 invert mb-5"
              />
              <p className="text-[13px] text-white/60 leading-relaxed">
                Maskapai penerbangan nasional Indonesia yang melayani penerbangan ke lebih dari 150 destinasi.
              </p>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-white/50 mb-4">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[13px] text-white/70 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}