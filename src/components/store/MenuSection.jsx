import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { formatRupiah } from "../../utils/format";

const CATEGORIES = ["Semua", "Coffee", "Food", "Non-Coffee"];

export default function MenuSection({ products, onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = products.filter((item) => {
    const matchCat = selectedCategory === "Semua" || item.category === selectedCategory;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="menu" className="py-20 bg-white text-espresso">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-caramel font-semibold text-xs uppercase tracking-widest">
            Our Menu
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">
            Pilihan Kopi & Hidangan Kami
          </h2>
        </div>

        {/* Filter Kategori & Pencarian */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                  selectedCategory === cat
                    ? "bg-espresso text-cream shadow"
                    : "bg-cream text-espresso hover:bg-caramel/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-espresso/40 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Cari menu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-espresso/15 bg-cream/50 text-sm focus:outline-none focus:border-caramel"
            />
          </div>
        </div>

        {/* Grid Produk */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl border border-espresso/10 bg-cream/40 overflow-hidden flex flex-col hover:shadow-lg transition"
            >
              <div className="relative h-48 bg-espresso/10">
                <img
                  src={product.image_url || "https://via.placeholder.com/400x300?text=Saze+Coffee"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full bg-espresso/80 text-cream">
                  {product.category}
                </span>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-xs text-espresso/70 mt-1 flex-1">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-caramel">
                    {formatRupiah(product.price)}
                  </span>
                  <button
                    disabled={!product.is_available}
                    onClick={() => onAddToCart(product)}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                      product.is_available
                        ? "bg-espresso text-cream hover:bg-caramel"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    {product.is_available ? "Tambah" : "Habis"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}