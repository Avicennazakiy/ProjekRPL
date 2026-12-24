import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { supabase, isSupabaseConfigured } from "./lib/supabase";
import { INITIAL_PRODUCTS } from "./data/storeConfig";
import HeroSection from "./components/store/HeroSection";
import StorySection from "./components/store/StorySection";
import MenuSection from "./components/store/MenuSection";
import TestimonialFooter from "./components/store/TestimonialFooter";
import CartCheckoutModal from "./components/store/CartCheckoutModal";
import OrderTrackerModal from "./components/store/OrderTrackerModal";
import AdminDashboard from "./components/store/AdminDashboard";

export default function App() {
  const [view, setView] = useState("store"); // 'store' | 'admin'
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState([]);
  const [qrisUrl, setQrisUrl] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);

  // Ambil data dari Supabase saat pertama kali dibuka
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const loadData = async () => {
      const [{ data: prodData }, { data: ordData }, { data: setData }] = await Promise.all([
        supabase.from("products").select("*").order("created_at", { ascending: true }),
        supabase.from("orders").select("*").order("created_at", { ascending: false }),
        supabase.from("store_settings").select("qris_url").eq("id", 1).single(),
      ]);
      if (prodData?.length) setProducts(prodData);
      if (ordData) setOrders(ordData);
      if (setData?.qris_url) setQrisUrl(setData.qris_url);
    };

    loadData();
  }, []);

  // Fungsi Keranjang
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  // Simpan Pesanan
  const handleSubmitOrder = async (newOrder) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from("orders").insert([newOrder]);
      if (error) throw error;
    }
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  // Aksi Admin
  const handleSaveProduct = async (product) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from("products").insert([product]).select().single();
      if (error) return alert(error.message);
      setProducts((prev) => [...prev, data]);
    } else {
      setProducts((prev) => [...prev, { ...product, id: Date.now().toString() }]);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (isSupabaseConfigured) await supabase.from("products").delete().eq("id", id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleUpdateOrderStatus = async (id, status) => {
    if (isSupabaseConfigured) await supabase.from("orders").update({ status }).eq("id", id);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const handleUpdateQris = async (url) => {
    if (isSupabaseConfigured) await supabase.from("store_settings").upsert({ id: 1, qris_url: url });
    setQrisUrl(url);
  };

  if (view === "admin") {
    return (
      <AdminDashboard
        products={products}
        orders={orders}
        qrisUrl={qrisUrl}
        onSaveProduct={handleSaveProduct}
        onDeleteProduct={handleDeleteProduct}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateQris={handleUpdateQris}
        onExit={() => setView("store")}
      />
    );
  }

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-cream">
      <HeroSection onOpenTracker={() => setTrackerOpen(true)} onOpenAdmin={() => setView("admin")} />
      <StorySection />
      <MenuSection products={products} onAddToCart={addToCart} />
      <TestimonialFooter />

      {/* Tombol Keranjang Mengambang */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-espresso hover:bg-caramel text-cream px-5 py-3.5 rounded-full shadow-xl transition"
      >
        <ShoppingBag className="w-5 h-5" />
        <span className="font-semibold text-sm">Keranjang ({totalItems})</span>
      </button>

      <CartCheckoutModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        qrisUrl={qrisUrl}
        onSubmitOrder={handleSubmitOrder}
      />

      <OrderTrackerModal isOpen={trackerOpen} onClose={() => setTrackerOpen(false)} orders={orders} />
    </div>
  );
}