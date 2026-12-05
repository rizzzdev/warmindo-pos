# 📌 Project Spec: WarmindoPOS - Sistem Kasir, Rekap Arus Kas & Opname Bahan Baku

## 1. Problem Statement & Core Job-To-Be-Done
- **Target Pengguna**: Pemilik / Kasir Warung Makan Indomie (Warmindo) skala mandiri/tim kecil.
- **Masalah Utama**: 
  - Proses pencatatan pesanan manual (kertas/ingatan) rawan hilang, salah hitung saat jam sibuk, dan tidak terdokumentasi rapi.
  - Rekapitulasi keuangan di akhir bulan memakan banyak waktu dan energi karena harus merekap nota manual satu per satu.
  - Kesulitan memantau arus kas harian (pemasukan vs pengeluaran operasional warung).
  - Stok bahan baku (mie bks, keju gram, kornet gram, cabai gram, telur butir) sering bocor/hilang tanpa terlacak karena tidak ada sistem opname bahan yang praktis.
- **Core Job-To-Be-Done**: 
  > *"Software ini dibuat agar kasir/pemilik Warmindo dapat mencatat pesanan & pembayaran pelanggan secara kilat, melacak pengurangan & opname stok bahan baku hingga satuan gram/pcs, serta menghasilkan rekap penjualan & arus kas otomatis tanpa selisih."*

---

## 2. Tabel Batasan Fitur (Scope Isolation)

| Fitur In-Scope (Wajib V1 - Target 3 Hari) | Fitur Out-of-Scope (Add-On / V1.x) |
| :--- | :--- |
| **Katalog Menu Cepat & Kustomisasi Topping**: Pilihan instan mie (Goreng/Kuah), level pedas, topping (Telur, Kornet, Keju, Sawi, dll), dan minuman. | **Integrasi Payment Gateway / Dynamic QRIS API**: V1 hanya mendukung pencatatan metode bayar (Tunai & QRIS Statis). |
| **POS Checkout Kilat**: Keranjang belanja, hitung total otomatis, kalkulator uang kembalian instan, dan tombol simpan transaksi 1-klik. | **Sistem Multi-Gudang (Multi-Warehouse)** & Purchase Order (PO) otomatis ke supplier via email/EDI. |
| **Manajemen Resep & Pengurangan Stok Otomatis**: Tiap transaksi otomatis memotong stok bahan baku (contoh: 1 porsi = 1 bks mie, topping keju = 25 gram keju, kornet = 30 gram). | **Kitchen Display System (KDS)** & integrasi printer Bluetooth khusus via aplikasi mobile Android/iOS. |
| **Modul Opname Bahan Baku (Stocktake)**: Form pencatatan stok fisik harian/mingguan (satuan gram/pcs), hitung selisih sistem vs riil, dan log penyesuaian stok. | **Sistem Akuntansi Double-Entry / Pajak & Multi-cabang**: Sinkronisasi multi-outlet cloud terpusat. |
| **Digital Receipt / Struk Modal**: Preview struk ringkas yang siap cetak (browser print standard). | **Sistem Membership / Diskon Member / Poin Loyalitas**. |
| **Buku Kas Sederhana (Cashflow Tracker)**: Form cepat catat Pengeluaran Operasional (beli es batu, gas, belanja sayur/bahan) & Pemasukan Lainnya. | **Algoritma Prediksi Pembusukan Bahan Baku (Shelf-life tracking)**. |
| **Laporan & Rekap Otomatis**: Ringkasan Total Omzet, Total Pengeluaran, Laba Kotor, Item Terlaris, dan Laporan Pemakaian Bahan Baku (Filter: Hari Ini, Bulan Ini, Custom). | |
| **Ekspor Rekap (CSV/Excel Download)**: 1-klik unduh seluruh rekapan transaksi, arus kas, dan rekap stok/opname bahan. | |
| **Penyimpanan Lokal / Persisten Ringan**: Data tersimpan otomatis dan aman tanpa dependensi cloud rumit. | |

---

## 3. Format Data Masukan & Keluaran

### A. Input Data
1. **Transaksi Penjualan (POS)**:
   - `items`: List item `[{ menu_id, nama_menu, varian/topping, qty, harga_satuan, subtotal }]`
   - `total_bayar`: Angka nominal
   - `metode_pembayaran`: `Tunai` | `QRIS` | `Transfer`
   - `nominal_diterima`: Angka uang dari pelanggan (untuk hitung kembalian)
   - `catatan_pesanan`: Teks opsional (contoh: "Mie Nyemek kuah dikit")
2. **Master Bahan Baku & Resep**:
   - `master_bahan`: `[{ id, nama_bahan, satuan: 'gram' | 'pcs' | 'bks' | 'ml', stok_saat_ini, batas_minimum }]`
   - `resep_item`: Pemetaan bahan per porsi (contoh: Indomie Goreng = 1 bks mie; Topping Keju = 25 gram keju; Sambal Pedas Lv3 = 30 gram cabai).
3. **Opname Bahan Baku (Stocktake Adjustment)**:
   - `tanggal`: Tanggal opname
   - `bahan_id`: ID bahan baku
   - `stok_fisik`: Jumlah hitungan riil (dalam satuan gram/pcs/bks)
   - `alasan_selisih`: `Rutin_Harian` | `Bahan_Rusak` | `Tumpah/Terbuang` | `Selisih_Tak_Tercatat`
4. **Arus Kas Masuk/Keluar (Cashflow)**:
   - `tanggal`: Tanggal transaksi (default: hari ini)
   - `jenis`: `Pemasukan_Lain` | `Pengeluaran_Operasional`
   - `kategori`: Belanja Bahan, Operasional/Gas/Listrik, Gaji/Uang Makan, Lain-lain
   - `nominal`: Angka
   - `keterangan`: Teks deskripsi pengeluaran

### B. Output Data
1. **Layar Kasir (Checkout)**:
   - Total Belanja & Kembalian Real-time.
   - Ringkasan Struk Pesanan.
2. **Dashboard & Rekapan**:
   - Kartu Metrik: `Total Omzet Hari Ini`, `Total Pengeluaran Hari Ini`, `Estimasi Kas Bersih`, `Total Pesanan Selesai`.
   - Tabel Riwayat Transaksi (Waktu, No. Nota, Rincian Pesanan, Metode, Total).
   - Tabel Buku Kas (Arus Kas Masuk & Keluar).
3. **Layar Inventori & Opname**:
   - Tabel Stok Bahan Baku (Sisa Stok dalam Gram/Pcs/Bks, Status Aman / Menipis).
   - Riwayat Log Opname (Tanggal, Stok Sistem, Stok Riil, Selisih Gram/Pcs, Catatan).
4. **Ekspor File**:
   - File `.csv` / `.xlsx` berisi tabel rekap transaksi, rekap kas, dan rekap mutasi bahan baku.

---

## 4. Definition of Done (DoD) V1
- [ ] **Alur Kasir Cepat**: Kasir dapat memilih menu Warmindo + opsi topping, hitung kembalian, dan cetak struk dalam < 10 detik.
- [ ] **Otomasi Pemotongan Bahan Baku**: Setiap transaksi penjualan yang sukses berhasil mengurangi stok bahan baku terkait sesuai takaran gram/pcs (contoh: 2 porsi keju memotong stok keju sebanyak 50 gram).
- [ ] **Modul Opname Bahan Akurat**: Kasir/pemilik dapat menginput hasil hitung fisik (opname) dan sistem menampilkan selisih (minus/plus) serta memperbarui stok akhir dengan tepat.
- [ ] **Peringatan Stok Menipis**: Memberikan visual alert ketika stok bahan baku (misal: sisa mie < 10 bks atau keju < 100 gram) mendekati batas minimum.
- [ ] **Buku Kas Berfungsi**: Catatan belanja bahan/operasional langsung sinkron dengan estimasi kas bersih warung.
- [ ] **Rekap & Ekspor Berhasil**: Rekapan transaksi, arus kas, dan mutasi bahan baku dapat difilter per tanggal/bulan serta diekspor ke file CSV/Excel yang rapi.
- [ ] **Uji Coba Data Sampel**: Berhasil menguji simulasi alur: 20 transaksi menu indomie + topping, 1 sesi stock opname bahan gramasi, dan 5 entri pengeluaran kas tanpa error.

---

## 5. Klausul Penambahan Fitur (Scope Defense)
- Seluruh fitur di luar daftar **Fitur In-Scope (Wajib V1)**, seperti sistem multi-gudang, purchase order supplier otomatis, integrasi hardware khusus/printer native, dan multi-outlet cloud sync, dikategorikan sebagai **Modul Add-on V1.x** dan akan dikerjakan pada fase berikutnya setelah V1 selesai dan disetujui.
