type AksiLanjutan = (total: number) => void;

function prosesPembayaranNyata(total: number, metode: string, callback: AksiLanjutan) {
  console.log(`\n--- Memproses Pembayaran ${metode} ---`);
  
  // REALITA NYATA: Status sukses ditentukan secara acak (Simulasi Saldo Cukup/Habis)
  // Math.random() > 0.5 akan menghasilkan true atau false secara acak setiap kali dijalankan
  const sukses: boolean = Math.random() > 0.1; // 10% kemungkinan gagal
  
  if (sukses) {
    console.log(`✅ Pembayaran Berhasil!`);
    callback(total); // Callback hanya berjalan JIKA sukses
  } else {
    // Jika gagal, callback tidak akan pernah dipanggil
    console.log(`❌ Pembayaran Gagal! Saldo Anda tidak mencukupi atau sistem sibuk.`);
  }
}

// Penggunaan fungsi
const kirimStruk = (nominal: number) => {
  console.log(`[Struk] Berhasil mengirim struk belanja Rp${nominal}`);
};

// Coba jalankan fungsi ini beberapa kali di komputer Anda
prosesPembayaranNyata(75000, "OVO", kirimStruk);
