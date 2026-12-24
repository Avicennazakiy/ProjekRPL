import { useState } from "react";
import { X, Trash2, Upload, CheckCircle2, MessageCircle } from "lucide-react";
import { formatRupiah, generateOrderId, buildWhatsAppUrl } from "../../utils/format";
import { uploadImage } from "../../lib/supabase";

export default function CartCheckoutModal({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  qrisUrl,
  onSubmitOrder,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("15 menit lagi");
  const [notes, setNotes] = useState("");
  const [proofFile, setProofFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!proofFile) return alert("Mohon unggah bukti pembayaran QRIS terlebih dahulu.");

    setLoading(true);
    try {
      const proofUrl = await uploadImage(proofFile, "payment-proofs");
      const newOrder = {
        id: generateOrderId(),
        customer_name: name,
        customer_phone: phone,
        pickup_time: pickupTime,
        notes,
        items: cart,
        total_price: total,
        payment_proof_url: proofUrl,
        status: "Menunggu Verifikasi",
        created_at: new Date().toISOString(),
      };
      await onSubmitOrder(newOrder);
      setCompletedOrder(newOrder);
    } catch (err) {
      alert("Gagal mengirim pesanan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 text-espresso">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="text-xl font-serif font-bold">
            {completedOrder ? "Pesanan Tercatat" : "Keranjang & Pembayaran"}
          </h3>
          <button onClick={() => { setCompletedOrder(null); onClose(); }}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {completedOrder ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto" />
            <h4 className="text-lg font-bold">ID Pesanan: {completedOrder.id}</h4>
            <p className="text-sm text-espresso/75">
              Bukti pembayaran Anda sudah diterima dan sedang menunggu verifikasi admin. Simpan ID di atas untuk melacak status pesanan.
            </p>
            <a
              href={buildWhatsAppUrl(completedOrder)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl"
            >
              <MessageCircle className="w-5 h-5" />
              Konfirmasi via WhatsApp Sekarang
            </a>
          </div>
        ) : cart.length === 0 ? (
          <p className="py-10 text-center text-espresso/60">Keranjang masih kosong.</p>
        ) : (
          <form onSubmit={handleCheckout} className="mt-4 space-y-4">
            {/* Daftar Item */}
            <div className="space-y-3 max-h-44 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm bg-cream/60 p-3 rounded-xl">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-caramel">{formatRupiah(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => onUpdateQty(item.id, -1)} className="px-2 py-0.5 bg-white rounded border">-</button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => onUpdateQty(item.id, 1)} className="px-2 py-0.5 bg-white rounded border">+</button>
                    <button type="button" onClick={() => onRemove(item.id)} className="text-red-500 ml-1"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between font-bold text-lg border-t pt-3">
              <span>Total Bayar</span>
              <span className="text-caramel">{formatRupiah(total)}</span>
            </div>

            {/* Data Pemesan */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <input required placeholder="Nama Lengkap" value={name} onChange={(e) => setName(e.target.value)} className="border rounded-xl p-2.5" />
              <input required placeholder="No. WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} className="border rounded-xl p-2.5" />
            </div>
            <input placeholder="Estimasi waktu ambil (mis. 15 menit lagi)" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="w-full border rounded-xl p-2.5 text-sm" />
            <input placeholder="Catatan (mis. less sugar, less ice)" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full border rounded-xl p-2.5 text-sm" />

            {/* QRIS Statis */}
            <div className="p-4 rounded-xl bg-cream text-center border border-caramel/30">
              <p className="text-xs font-semibold uppercase tracking-wider text-caramel mb-2">
                Scan QRIS untuk Pembayaran
              </p>
              {qrisUrl ? (
                <img src={qrisUrl} alt="QRIS Saze Coffee" className="w-48 h-48 object-contain mx-auto bg-white p-2 rounded-lg" />
              ) : (
                <p className="text-xs text-espresso/60 py-6">QRIS belum diunggah oleh admin.</p>
              )}
            </div>

            {/* Upload Bukti Bayar */}
            <label className="flex items-center justify-center gap-2 border-2 border-dashed border-caramel/50 rounded-xl p-3 cursor-pointer hover:bg-cream/50 text-sm">
              <Upload className="w-4 h-4 text-caramel" />
              <span>{proofFile ? proofFile.name : "Unggah Bukti Pembayaran QRIS *"}</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => setProofFile(e.target.files[0])} />
            </label>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-espresso hover:bg-caramel text-white font-semibold py-3 rounded-xl transition"
            >
              {loading ? "Memproses..." : "Kirim Pesanan & Lanjut ke WhatsApp"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}