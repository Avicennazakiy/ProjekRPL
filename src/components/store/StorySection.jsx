import { Coffee, Utensils, Clock } from "lucide-react";

export default function StorySection() {
  const highlights = [
    { icon: Coffee, title: "Biji Kopi Pilihan", desc: "Diseduh segar setiap pesanan dengan takaran presisi." },
    { icon: Utensils, title: "Freshly Made Food", desc: "Wanpaku, Gimbap, dan Mac n Cheese dibuat hangat saat dipesan." },
    { icon: Clock, title: "Pickup Cepat", desc: "Pesan online dan ambil langsung di kedai tanpa menunggu lama." },
  ];

  return (
    <section className="py-20 bg-cream text-espresso">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-caramel font-semibold text-xs uppercase tracking-widest">
            Our Story
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">
            Menghadirkan kebahagiaan
            dan koneksi yang bermakna 
            di setiap cangkir kopi yang 
            disajikan.
          </h2>
          <p className="mt-4 text-espresso/75 leading-relaxed">
            Sazee Coffee and Eatery hadir pada Agustus 2026 di bawah pengelolaan 
            Ibu Helmi, berawal dari keinginan untuk menghadirkan tempat yang lebih dari 
            sekadar menikmati makanan dan minuman.
            Kami menyajikan beragam pilihan kopi, minuman non-kopi, dan makanan
            dengan cita rasa serta variasi yang dapat dinikmati sesuai selera. Bagi kami, 
            setiap sajian bukan hanya tentang rasa, tetapi juga tentang menciptakan 
            momen, kenyamanan, dan hubungan hangat dengan pelanggan.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600"
            alt="Coffee"
            className="rounded-2xl h-64 w-full object-cover shadow-md"
          />
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600"
            alt="Cafe Atmosphere"
            className="rounded-2xl h-64 w-full object-cover shadow-md mt-8"
          />
        </div>
      </div>
    </section>
  );
}