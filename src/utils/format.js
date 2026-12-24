import { STORE_INFO } from "../data/storeConfig";

export const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount || 0);

export const generateOrderId = () =>
  `SAZE-${Math.floor(1000 + Math.random() * 9000)}`;

export const buildWhatsAppUrl = (order) => {
  const itemLines = order.items
    .map((item) => `- ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})`)
    .join("\n");

  const message = [
    `Halo *${STORE_INFO.name}*, saya sudah melakukan pemesanan (Ambil di Kedai):`,
    ``,
    `*ID Pesanan:* ${order.id}`,
    `*Nama:* ${order.customer_name}`,
    `*No. WA:* ${order.customer_phone}`,
    `*Estimasi Ambil:* ${order.pickup_time || "Segera"}`,
    order.notes ? `*Catatan:* ${order.notes}` : null,
    ``,
    `*Daftar Pesanan:*`,
    itemLines,
    ``,
    `*Total Bayar:* ${formatRupiah(order.total_price)}`,
    `*Status:* Bukti pembayaran QRIS sudah diunggah di website. Mohon konfirmasinya ya!`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
};