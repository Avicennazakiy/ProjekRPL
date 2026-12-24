import { Coffee, ArrowDown, Search, ShieldCheck } from "lucide-react";
import { STORE_INFO } from "../../data/storeConfig";

export default function HeroSection({ onOpenTracker, onOpenAdmin }) {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-espresso text-cream overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600"
        alt="Saze Coffee"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/60 to-espresso" />

      {/* Tombol Akses Admin di Pojok Kanan Atas */}
      <button
        onClick={onOpenAdmin}
        className="absolute top-5 right-5 z-20 flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-cream text-xs px-4 py-2 rounded-full border border-white/20 transition"
      >
        <ShieldCheck className="w-4 h-4 text-caramel" />
        Admin
      </button>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">

        <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight leading-tight">
          {STORE_INFO.name}
        </h1>
        <p className="mt-5 text-base md:text-lg text-cream/80 max-w-2xl mx-auto">
          Racikan kopi pilihan dan hidangan hangat buatan dapur kami. Pesan dari rumah, bayar via QRIS, lalu tinggal ambil di kedai tanpa antre.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 bg-caramel hover:bg-[#a0683c] text-white font-semibold px-7 py-3.5 rounded-full transition shadow-lg"
          >
            Jelajahi Menu
            <ArrowDown className="w-4 h-4" />
          </a>
          <button
            onClick={onOpenTracker}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-cream font-medium px-7 py-3.5 rounded-full border border-white/25 transition"
          >
            <Search className="w-4 h-4" />
            Lacak Status Pesanan
          </button>
        </div>
      </div>
    </section>
  );
}