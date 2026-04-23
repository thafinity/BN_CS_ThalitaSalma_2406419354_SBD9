"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [tripType, setTripType] = useState("oneway");

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo =
        direction === "left"
          ? scrollLeft - scrollAmount
          : scrollLeft + scrollAmount;
      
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
    { from: "Bali", to: "Sydney", class: "Economy", date: "10 Jun 26", price: "4.500.000" },
  ];

  const news = [
    { id: 1, image: "/images/Berita1.png", title: "Garuda Indonesia urges the public to use official channels for travel information", summary: "In response to the widespread offering of abnormally priced tickets..." },
    { id: 2, image: "/images/Berita2.png", title: "Garuda Indonesia Opens New Flight Routes to 3 Major Cities", summary: "Garuda Indonesia President Director Irfan Setiaputra said..." },
    { id: 3, image: "/images/Berita3.png", title: "Pesawat Garuda Indonesia dengan Design Pikachu Berkemeja", summary: "Garuda Indonesia President Director Irfan Setiaputra revealed..." },
  ];

  const footerLinks = {
    Layanan: ["Pesan Tiket", "Upgrade Kelas", "Check-in Online", "Status Penerbangan", "Bagasi & Kargo"],
    Destinasi: ["Indonesia", "Asia Tenggara", "Asia Timur", "Eropa", "Australia"],
    Perusahaan: ["Tentang Kami", "Karir", "Ruang Pers", "Investor Relations", "Keberlanjutan"],
    Bantuan: ["Pusat Bantuan", "Hubungi Kami", "Kebijakan Privasi", "Syarat & Ketentuan", "Aksesibilitas"],
  };

  return (
    <div className="bg-white min-h-screen text-gray-900 selection:bg-blue-100 overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', sans-serif !important;
          -webkit-font-smoothing: antialiased;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* HERO */}
      <section className="relative min-h-[85vh] lg:min-h-[95vh] flex flex-col bg-cover bg-center" style={{ backgroundImage: "url('/images/Background.png')" }}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 py-6 lg:py-8 flex flex-col h-full">
          <nav className="flex justify-between items-center text-white mb-10 lg:mb-20">
            <Image src="/images/Garuda-logo.png" alt="Garuda" width={120} height={40} className="object-contain lg:w-[156px]" />
            <div className="hidden lg:flex gap-9 text-[14px] font-medium">
              {["Perjalanan", "Destinasi", "Penawaran", "To Do", "Lainnya"].map((item) => (
                <a key={item} href="#" className="hover:text-blue-200 transition-colors">{item}</a>
              ))}
            </div>
            <div className="text-[12px] lg:text-[14px] font-bold border border-white/40 px-5 py-2 rounded-full backdrop-blur-sm cursor-pointer hover:bg-white hover:text-blue-900 transition-all">
              Daftar / Masuk
            </div>
          </nav>

          <div className="text-white mb-10 lg:mb-20">
            <p className="text-base lg:text-lg opacity-80 mb-2 font-medium">Wujudkan liburan impianmu ke</p>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 w-full">
              <div>
                <h1 className="text-5xl lg:text-[88px] font-extrabold leading-tight tracking-tighter">Labuan Bajo</h1>
                <p className="text-lg lg:text-xl mt-2 lg:mt-4 opacity-90 font-medium">Bersama Garuda Indonesia</p>
              </div>
              <div className="lg:text-right border-l-4 lg:border-l-0 lg:border-r-4 border-white/30 pl-4 lg:pr-4">
                <p className="text-xs font-bold opacity-70 mb-1 uppercase tracking-widest">Mulai Dari</p>
                <p className="text-2xl lg:text-4xl font-black tracking-tight">IDR 2,000,000</p>
              </div>
            </div>
          </div>

          <div className="mt-auto mb-[-60px] lg:mb-[-80px] w-full max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-2 lg:gap-3 mb-[-18px] lg:mb-[-22px] relative z-20">
              {[{ label: "Penerbangan", icon: "/images/Logopesawat.png", active: true }, { label: "Upgrade", icon: "/images/Logoupgrade.png", active: false }, { label: "Layanan", icon: "/images/Logolayanan.png", active: false }].map(({ label, icon, active }) => (
                <button key={label} className={`flex items-center gap-2.5 px-6 py-3 rounded-full shadow-lg text-[13px] font-bold transition-all ${active ? "bg-white text-[#00427a]" : "bg-white/85 text-gray-400 backdrop-blur-md"}`}>
                  <Image src={icon} alt={label} width={18} height={18} className={active ? "" : "opacity-50"} />
                  {label}
                </button>
              ))}
            </div>
            <div className="bg-white rounded-[28px] p-6 lg:p-10 pt-12 lg:pt-14 shadow-2xl border border-gray-100">
              <div className="flex gap-8 mb-8 text-[13px] font-bold">
                {[{ id: "oneway", label: "Sekali jalan" }, { id: "roundtrip", label: "Pulang-pergi" }].map(({ id, label }) => (
                  <button key={id} onClick={() => setTripType(id)} className={`flex items-center gap-2.5 transition-colors ${tripType === id ? "text-blue-600" : "text-gray-400"}`}>
                    <div className={`w-4 h-4 rounded-full border-[3px] transition-all ${tripType === id ? "border-blue-600 bg-white" : "border-gray-200"}`} />
                    {label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3">
                <div className="lg:col-span-4 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Dari</p>
                  <p className="font-bold text-gray-800 uppercase">JAKARTA (CGK)</p>
                </div>
                <div className="hidden lg:flex lg:col-span-1 justify-center items-center text-gray-300 text-xl">⇌</div>
                <div className="lg:col-span-4 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Ke</p>
                  <p className="font-bold text-gray-800 uppercase">LABUAN BAJO (LBJ)</p>
                </div>
                <div className="md:col-span-1 lg:col-span-3 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Pergi</p>
                  <p className="font-bold text-gray-800">Sab, 11 Jun</p>
                </div>
                <button className="md:col-span-1 lg:col-span-12 lg:mt-2 bg-[#0064d2] text-white font-black h-full py-4.5 rounded-2xl hover:bg-blue-700 transition-all text-sm uppercase tracking-widest">
                  Cari Tiket
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white pt-36 lg:pt-48 pb-20">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 lg:grid-cols-4 text-center">
          {[["10,000+", "Daily Flight Hours"], ["150+", "Destinations Served"], ["200+", "Fleet Aircraft"], ["75", "Years of Excellence"]].map(([val, label], i) => (
            <div key={i} className={`py-8 ${i % 2 === 0 ? "" : "lg:border-l border-gray-100"} ${i > 1 ? "border-t lg:border-t-0 lg:border-l border-gray-100" : ""}`}>
              <h2 className="text-[#00427a] text-4xl lg:text-6xl font-black tracking-tight">{val}</h2>
              <p className="text-gray-400 text-[11px] font-bold tracking-[0.2em] uppercase mt-4">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROMO TIKET */}
      <section className="bg-[#00427a] py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Promo Tiket</h2>
            <a href="#" className="text-sm font-semibold text-white/50 hover:text-white transition-all">Lihat semua →</a>
          </div>

          <div className="relative flex items-center group">
            <button onClick={() => scroll("left")} className="absolute -left-6 z-20 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white hover:text-blue-900 transition-all opacity-0 group-hover:opacity-100 text-white shadow-2xl hidden lg:block">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button onClick={() => scroll("right")} className="absolute -right-6 z-20 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white hover:text-blue-900 transition-all opacity-0 group-hover:opacity-100 text-white shadow-2xl hidden lg:block">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>

            <div ref={scrollRef} className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory w-full scroll-smooth">
              {promos.map((promo, idx) => (
                <div key={idx} className="min-w-[88%] md:min-w-[46%] lg:min-w-[calc(33.333%-16px)] snap-start bg-white/10 border border-white/15 p-8 lg:p-9 rounded-[32px] flex flex-col justify-between min-h-[260px] hover:bg-white/20 transition-all cursor-pointer">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl lg:text-2xl font-bold text-white tracking-tight">{promo.from} <span className="text-white/40 font-normal">→</span> {promo.to}</h3>
                    <span className="text-[10px] font-black text-white bg-red-500 px-3 py-1.5 rounded-lg shadow-lg">PROMO</span>
                  </div>
                  <div>
                    <div className="w-full border-t border-dashed border-white/20 my-6" />
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">{promo.class} · Sekali jalan</p>
                        <p className="font-bold text-white/90 text-base mt-1">{promo.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">Mulai dari</p>
                        <p className="text-3xl font-black text-white mt-1 leading-none">IDR {promo.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GARUDA MILES */}
      <section className="bg-white py-20 max-w-7xl mx-auto px-8">
        <div className="relative rounded-[40px] overflow-hidden min-h-[480px] shadow-2xl flex items-center">
          <Image src="/images/Garuda-Miles.png" alt="Garuda Miles" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/40 to-transparent" />
          <div className="relative z-10 text-white p-10 lg:p-20 max-w-2xl">
            <h2 className="text-4xl lg:text-6xl font-black mb-4 tracking-tighter">Garuda Miles</h2>
            <p className="text-sm font-bold opacity-70 uppercase tracking-[0.4em] mb-6">Unlock Rewards as You Fly</p>
            <p className="text-base lg:text-lg opacity-80 leading-relaxed mb-10 font-medium">Earn miles when you fly with us and our airline partners. Experience world-class privileges.</p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-blue-900 font-black px-10 py-4.5 rounded-full text-sm shadow-xl hover:scale-105 transition-all">Beli Miles</button>
              <button className="border-2 border-white/40 text-white font-black px-10 py-4.5 rounded-full text-sm hover:bg-white/10 transition-all backdrop-blur-md">Apply Privilege</button>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="bg-white pb-24 max-w-7xl mx-auto px-8">
        <h2 className="text-2xl lg:text-[26px] font-extrabold text-gray-900 mb-10 tracking-tight">Berita Terbaru</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <div key={item.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-300 cursor-pointer">
              <div className="relative aspect-[16/10]">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-base lg:text-[17px] font-bold text-gray-900 mb-4 line-clamp-2 leading-snug tracking-tight">{item.title}</h3>
                <p className="text-[13px] text-gray-400 line-clamp-3 leading-relaxed mb-8 flex-grow font-medium">{item.summary}</p>
                <button className="mt-auto bg-[#00427a] text-white text-[11px] font-bold px-8 py-3 rounded-full self-start hover:bg-blue-900 transition-all tracking-widest uppercase">Baca Selengkapnya</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#00427a] text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
            <div className="col-span-2 lg:col-span-1">
              <Image src="/images/Garuda-logo.png" alt="Garuda" width={140} height={45} className="brightness-0 invert mb-8" />
              <p className="text-[13px] text-white/50 leading-relaxed font-semibold">Maskapai nasional Indonesia dengan standar layanan bintang lima.</p>
            </div>
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-white/30 mb-8">{category}</h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link}><a href="#" className="text-[14px] text-white/60 hover:text-white transition-colors font-medium">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-24 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[11px] text-white/20 font-bold tracking-[0.1em] uppercase">© 2026 Garuda Indonesia. All rights reserved.</p>
            <div className="flex gap-10 text-[11px] text-white/20 font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-all">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}