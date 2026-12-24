import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

console.info("[SUPABASE DIAGNOSTIC]", {
  configured: isSupabaseConfigured,
  urlAvailable: Boolean(supabaseUrl),
  keyAvailable: Boolean(supabaseAnonKey)
});

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function uploadImage(file, folder = "uploads") {
  if (!file) return "";

  // Jika Supabase belum dikonfigurasi, pakai Base64 agar tetap bisa diuji di lokal
  if (!supabase) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  const fileExt = file.name.split(".").pop();
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

  const { error } = await supabase.storage.from("assets").upload(fileName, file);
  if (error) throw error;

  const { data } = supabase.storage.from("assets").getPublicUrl(fileName);
  return data.publicUrl;
}