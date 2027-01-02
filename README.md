# Katalog Stok Kereta

Laman: https://alfalahautosenai.com (dulu alfalahauto.github.io, auto redirect)

## Cara kemas kini
1. `data/stock.json`: senarai kereta READY (`"status":"r"`) dan ONGOING (`"status":"b"`) dari STOCK KERETA 2027 (STOCK KERETA 2026 untuk ONGOING sahaja). Kereta SOLD jangan dimasukkan.
   Medan yang dibenarkan sahaja: plate, co (AF/PS/MK), year, model, status, price (PRICE dari sheet STOCK KERETA; BODY CASH dari INFO doc hanya kalau harga sheet kosong), features (dari INFO doc), date_in.
   Kereta ONGOING tambah `booked`: teks asal lajur DATE SOLD (tarikh booking, dd/mm/yyyy). `build.py` papar label BOOKING hanya 7 hari dari tarikh itu (waktu Malaysia); lebih lama disorok dan page `k/` dibuang. Tarikh tak boleh dibaca: kekal papar dan build.py cetak AMARAN. Kalau stock.json tiada `booked`, build.py guna `data/booked.json` (plate -> teks DATE SOLD); jangan buang fail ni, tambah plate booking baru di situ.
   **Jangan masukkan** kos, modal, untung, OTR, bayaran, baki, nama staff jualan, nama pembeli atau sumber kereta.
2. `pic/NOPLATE/1.jpg, 2.jpg, ...`: gambar dari folder Drive "PIC - NOPLATE - ...", kecilkan ke 960px, buang metadata. `photos_checked` dalam `data/stock.json` = masa (UTC) semakan gambar terakhir; gambar Drive yang dimuat naik/diubah selepas masa tu bermakna gambar kereta tu perlu diambil semula, walaupun jumlah sama.
3. `data/contact.json`: nombor WhatsApp staff, alamat, link Maps/Waze, waktu buka.
   `data/price_asal.json` (plate -> harga asal) dikemas kini sendiri oleh `build.py`; commit sekali, jangan buang. Kalau harga sekarang lebih rendah dari harga asal, katalog papar harga asal kena potong. Kalau harga asal tu silap taip, betulkan nombor plate itu dalam fail ini.
4. Jalankan `python3 build.py`, kemudian commit dan push.

## Link kongsi kereta
`build.py` juga jana `k/NOPLATE/index.html` untuk setiap kereta READY/ONGOING (preview WhatsApp: gambar depan `pic/NOPLATE/1.jpg`, plate, model, harga) dan buang page kereta yang dah tiada. Butang Kongsi dan WhatsApp dalam katalog guna link ini. Link lama kereta SOLD pergi ke `404.html` yang bawa ke katalog.
