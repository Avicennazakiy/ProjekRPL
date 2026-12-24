import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY)

async function cekKoneksi() {
  // Ganti 'nama_tabel' dengan nama tabel yang ada di Supabase Anda
  const { data, error } = await supabase.from('nama_tabel').select('*').limit(1)

  if (error) {
    console.error('❌ Gagal terhubung ke Supabase:', error.message)
  } else {
    console.log('✅ Berhasil terhubung! Data:', data)
  }
}

cekKoneksi()
