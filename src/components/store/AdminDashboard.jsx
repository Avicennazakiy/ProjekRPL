import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { LogOut, Plus, Trash2, Check, XCircle, QrCode } from "lucide-react";
import { formatRupiah } from "../../utils/format";
import { uploadImage } from "../../lib/supabase";

export default function AdminDashboard({
  products,
  orders,
  qrisUrl,
  onSaveProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onUpdateQris,
  onExit,
}) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState("overview");

  // Form tambah produk
  const [form, setForm] = useState({ name: "", category: "Coffee", price: "", description: "", image_url: "" });
  const [imgFile, setImgFile] = useState(null);

  const adminPass = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-espresso flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-sm w-full space-y-4">
          <h2 className="text-2xl font-serif font-bold text-espresso">Admin Login</h2>
          <input
            type="password"
            placeholder="Password Admin"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl p-3 text-sm"
          />
          <button
            onClick={() => (password === adminPass ? setAuthenticated(true) : alert("Password salah!"))}
            className="w-full bg-espresso text-cream py-3 rounded-xl font-semibold"
          >
            Masuk Dashboard
          </button>
          <button onClick={onExit} className="w-full text-xs text-espresso/60">Kembali ke Website</button>
        </div>
      </div>
    );
  }

  const validOrders = orders.filter((o) => o.status !== "Ditolak" && o.status !== "Menunggu Verifikasi");
  const totalRevenue = validOrders.reduce((s, o) => s + o.total_price, 0);

  // Data grafik per kategori
  const chartData = ["Coffee", "Food", "Non-Coffee"].map((cat) => ({
    category: cat,
    total: products.filter((p) => p.category === cat).length,
  }));

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const imageUrl = imgFile ? await uploadImage(imgFile, "products") : form.image_url;
    await onSaveProduct({ ...form, price: Number(form.price), image_url: imageUrl, is_available: true });
    setForm({ name: "", category: "Coffee", price: "", description: "", image_url: "" });
    setImgFile(null);
  };

  const handleQrisUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await uploadImage(file, "qris");
    await onUpdateQris(url);
    alert("QRIS berhasil diperbarui!");
  };

  return (
    <div className="min-h-screen bg-cream text-espresso p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Admin */}
        <div className="flex flex-wrap justify-between items-center gap-4 pb-6 border-b border-espresso/10">
          <h1 className="text-2xl font-serif font-bold">Dashboard Admin — Saze Coffee</h1>
          <div className="flex gap-2">
            {["overview", "orders", "products", "qris"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-sm capitalize ${tab === t ? "bg-espresso text-cream" : "bg-white"}`}
              >
                {t}
              </button>
            ))}
            <button onClick={onExit} className="px-4 py-2 rounded-xl bg-red-100 text-red-700 text-sm flex items-center gap-1">
              <LogOut className="w-4 h-4" /> Keluar
            </button>
          </div>
        </div>

        {/* TAB 1: OVERVIEW & GRAFIK */}
        {tab === "overview" && (
          <div className="mt-6 space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <p className="text-xs text-espresso/60">Total Omzet Terverifikasi</p>
                <p className="text-2xl font-bold text-caramel mt-1">{formatRupiah(totalRevenue)}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <p className="text-xs text-espresso/60">Total Pesanan Masuk</p>
                <p className="text-2xl font-bold mt-1">{orders.length}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <p className="text-xs text-espresso/60">Jumlah Menu Aktif</p>
                <p className="text-2xl font-bold mt-1">{products.length}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm h-72">
              <h3 className="font-bold mb-4">Distribusi Menu per Kategori</h3>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={chartData}>
                  <XAxis dataKey="category" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#B87A4B" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* TAB 2: KELOLA PESANAN & BUKTI QRIS */}
        {tab === "orders" && (
          <div className="mt-6 space-y-4">
            {orders.length === 0 && <p className="text-center py-10 text-espresso/60">Belum ada pesanan masuk.</p>}
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-5 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between gap-4">
                <div className="space-y-1 text-sm">
                  <p className="font-bold text-base">{order.id} — {order.customer_name} ({order.customer_phone})</p>
                  <p className="text-caramel font-semibold">{formatRupiah(order.total_price)} • Status: {order.status}</p>
                  <p className="text-xs text-espresso/70">
                    {order.items.map((i) => `${i.name} x${i.qty}`).join(", ")}
                  </p>
                  {order.payment_proof_url && (
                    <a href={order.payment_proof_url} target="_blank" rel="noreferrer" className="inline-block text-xs text-blue-600 underline mt-1">
                      Lihat Bukti Transfer QRIS
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button onClick={() => onUpdateOrderStatus(order.id, "Diproses")} className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Setujui & Proses
                  </button>
                  <button onClick={() => onUpdateOrderStatus(order.id, "Siap Diambil")} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs">
                    Siap Diambil
                  </button>
                  <button onClick={() => onUpdateOrderStatus(order.id, "Selesai")} className="px-3 py-1.5 bg-espresso text-white rounded-lg text-xs">
                    Selesai
                  </button>
                  <button onClick={() => onUpdateOrderStatus(order.id, "Ditolak")} className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-xs flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> Tolak
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: KELOLA PRODUK */}
        {tab === "products" && (
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <form onSubmit={handleAddProduct} className="bg-white p-5 rounded-2xl shadow-sm space-y-3 h-fit">
              <h3 className="font-bold flex items-center gap-2"><Plus className="w-4 h-4" /> Tambah Menu Baru</h3>
              <input required placeholder="Nama Menu" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl p-2.5 text-sm" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full border rounded-xl p-2.5 text-sm">
                <option value="Coffee">Coffee</option>
                <option value="Food">Food</option>
                <option value="Non-Coffee">Non-Coffee</option>
              </select>
              <input required type="number" placeholder="Harga (Rp)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full border rounded-xl p-2.5 text-sm" />
              <textarea placeholder="Deskripsi singkat" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border rounded-xl p-2.5 text-sm" />
              <input type="file" accept="image/*" onChange={(e) => setImgFile(e.target.files[0])} className="text-xs" />
              <button type="submit" className="w-full bg-espresso text-cream py-2.5 rounded-xl font-semibold text-sm">Simpan Menu</button>
            </form>

            <div className="md:col-span-2 grid sm:grid-cols-2 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm flex justify-between items-center">
                  <div>
                    <p className="font-bold">{p.name}</p>
                    <p className="text-xs text-espresso/60">{p.category} • {formatRupiah(p.price)}</p>
                  </div>
                  <button onClick={() => onDeleteProduct(p.id)} className="text-red-500 p-2 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PENGATURAN QRIS */}
        {tab === "qris" && (
          <div className="mt-6 bg-white p-6 rounded-2xl shadow-sm max-w-md space-y-4">
            <h3 className="font-bold flex items-center gap-2"><QrCode className="w-5 h-5 text-caramel" /> Unggah QRIS Statis Kedai</h3>
            {qrisUrl && <img src={qrisUrl} alt="QRIS" className="w-56 h-56 object-contain border rounded-xl p-2" />}
            <input type="file" accept="image/*" onChange={handleQrisUpload} className="text-sm" />
          </div>
        )}
      </div>
    </div>
  );
}