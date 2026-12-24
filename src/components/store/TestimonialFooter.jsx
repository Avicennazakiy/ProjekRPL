import { MapPin, Phone, Mail, Star } from "lucide-react";
import { STORE_INFO } from "../../data/storeConfig";
import logoSaze from "../../assets/logo-saze.png";

export default function TestimonialFooter() {
  const reviews = [
    { name: "Raka P.", text: "Aren Latte-nya pas banget manisnya, nggak bikin enek. Pesan lewat web tinggal ambil, praktis!" },
    { name: "Nadia S.", text: "Wanpaku Sandwich dan Matcha Latte jadi combo favorit tiap jam makan siang." },
    { name: "Dimas A.", text: "Mac n Cheese-nya lumer banget, Gimbap juga porsinya mengenyangkan." },
  ];

  return (
    <>
      <section className="py-20 bg-cream text-espresso">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-serif font-bold text-center">Kata Pelanggan Kami</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div key={rev.name} className="bg-white p-6 rounded-2xl shadow-sm border border-espresso/5">
                <div className="flex gap-1 text-caramel mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-espresso/80">"{rev.text}"</p>
                <p className="mt-4 font-semibold text-sm">— {rev.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-espresso text-cream py-14">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 items-start">
          <div>
            <img
              src={logoSaze}
              alt={STORE_INFO.name}
              className="h-16"
            />
            <p className="mt-3 text-sm text-cream/70">{STORE_INFO.serviceNote}</p>
          </div>
          <div className="space-y-3 text-sm text-cream/80">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-caramel" /> {STORE_INFO.address}</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-caramel" /> {STORE_INFO.whatsappDisplay}</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-caramel" /> {STORE_INFO.email}</p>
          </div>
          <div className="md:text-right text-sm text-cream/60 flex flex-col justify-end">
            <p>© {new Date().getFullYear()} {STORE_INFO.name}.</p>
            <p>All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}