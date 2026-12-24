import { useState } from "react";
import { X, Search } from "lucide-react";
import { formatRupiah } from "../../utils/format";

export default function OrderTrackerModal({ isOpen, onClose, orders }) {
  const [queryId, setQueryId] = useState("");
  if (!isOpen) return null;

  const found = orders.find((o) => o.id.toLowerCase() === queryId.trim().toLowerCase());

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 text-espresso">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="font-serif font-bold text-lg">Lacak Status Pesanan</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>

        <div className="mt-4 flex gap-2">
          <input
            placeholder="Masukkan ID (contoh: SAZE-1234)"
            value={queryId}
            onChange={(e) => setQueryId(e.target.value)}
            className="flex-1 border rounded-xl px-3 py-2 text-sm"
          />
          <div className="p-2.5 bg-espresso text-white rounded-xl"><Search className="w-4 h-4" /></div>
        </div>

        {queryId && (
          <div className="mt-5 p-4 rounded-xl bg-cream text-sm">
            {found ? (
              <div className="space-y-1.5">
                <p className="font-bold text-base">{found.id} — {found.customer_name}</p>
                <p>Total: <span className="font-semibold text-caramel">{formatRupiah(found.total_price)}</span></p>
                <p>Status: <span className="px-2.5 py-0.5 rounded-full bg-espresso text-cream text-xs">{found.status}</span></p>
              </div>
            ) : (
              <p className="text-espresso/60">Pesanan dengan ID tersebut tidak ditemukan.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}