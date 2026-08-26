import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Status Pemain
let duit: number = 10;
let peluangMenang: number = 0.2; // 20% awal
let hargaUpgrade: number = 15;   // Harga awal untuk upgrade peluang

function tampilkanMenuUtama(): void {
  console.log(`\n=================================`);
  console.log(`💰 Uang Anda: $${duit}`);
  console.log(`📈 Peluang Menang Saat Ini: ${(peluangMenang * 100).toFixed(0)}%`);
  console.log(`=================================`);
  console.log(`1. 🎲 Gamble (Taruhan)`);
  console.log(`2. 🛒 Masuk Toko (Upgrade Peluang +3% -> Biaya: $${hargaUpgrade})`);
  console.log(`3. 🚪 Keluar Game`);
  
  rl.question('Pilih menu (1/2/3): ', (pilihan) => {
    if (pilihan === '1') {
      menuGamble();
    } else if (pilihan === '2') {
      beliUpgrade();
    } else if (pilihan === '3') {
      console.log('Terima kasih sudah bermain! Sampai jumpa.');
      rl.close();
    } else {
      console.log('❌ Pilihan tidak valid!');
      tampilkanMenuUtama();
    }
  });
}

function menuGamble(): void {
  if (duit <= 0) {
    console.log('\n😭 Uang Anda habis! Game Over.');
    rl.close();
    return;
  }

  rl.question(`Masukkan nominal taruhan (Maks $${duit}): `, (inputTaruhan) => {
    const taruhan = parseInt(inputTaruhan);

    // Validasi input angka dan jumlah duit
    if (isNaN(taruhan) || taruhan <= 0) {
      console.log('❌ Masukkan jumlah taruhan yang valid!');
      return menuGamble();
    }
    if (taruhan > duit) {
      console.log('❌ Uang Anda tidak cukup untuk taruhan tersebut!');
      return menuGamble();
    }

    // Mekanik 50/50 (atau sesuai upgrade) menggunakan Math.random()
    const roll = Math.random(); // Menghasilkan angka acak antara 0 sampai 1
    
    if (roll < peluangMenang) {
      // MENANG
      duit += taruhan;
      console.log(`\n🎉 MENANG! Anda mendapatkan $${taruhan}.`);
    } else {
      // KALAH
      duit -= taruhan;
      console.log(`\n💸 KALAH! Anda kehilangan $${taruhan}.`);
    }

    // Kembali ke menu utama setelah taruhan selesai
    tampilkanMenuUtama();
  });
}

function beliUpgrade(): void {
  if (peluangMenang >= 0.95) {
    console.log('\n⚠️ Peluang menang sudah maksimal (95%)! Anda tidak bisa upgrade lagi.');
    return tampilkanMenuUtama();
  }

  if (duit >= hargaUpgrade) {
    duit -= hargaUpgrade;          // Potong duit
    peluangMenang += 0.03;         // Tingkatkan peluang 3%
    hargaUpgrade = hargaUpgrade * 2; // Harga upgrade berikutnya naik 2x lipat
    console.log(`\n✅ Sukses! Peluang menang Anda sekarang menjadi ${(peluangMenang * 100).toFixed(0)}%`);
  } else {
    console.log(`\n❌ Uang tidak cukup! Anda butuh $${hargaUpgrade} untuk upgrade.`);
  }

  tampilkanMenuUtama();
}

// Jalankan game pertama kali
console.log('Selamat datang di Game Gamble 50/50 TypeScript!');
tampilkanMenuUtama();

