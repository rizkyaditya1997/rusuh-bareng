# Ronda Malam

Game detektif untuk 4 sampai 10 HP, buatan **Risky Gems**. Semua ikut ronda malam, tapi salah satunya maling.

- Satu orang menekan **Buat kamar**, yang lain memindai kode QR atau mengetik 4 huruf kodenya.
- Warga menyelesaikan tugas kampung. Maling menghabisi warga, mematikan listrik, dan menjebol pintu air.
- Peran khusus yang dibagi diam-diam: dokter (melindungi), polisi (menangkap), dukun (menerawang korban), hansip (senter terang), dan maling penyamar.
- Ada korban atau curiga? Lapor atau pukul kentongan, lalu voting.
- Tombol **Mik** untuk ngobrol. Saat keliling hanya orang yang dekat yang mendengar, saat musyawarah semua yang masih hidup mendengar.
- Kurang orang? Tambah bot, atau tekan **Latihan** untuk main sendiri.

HP yang membuat kamar menjadi tuan rumah, jadi layarnya harus tetap terbuka selama main.
Sambungan antar HP memakai WebRTC lewat [PeerJS](https://peerjs.com) (MIT). Kode QR memakai [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
