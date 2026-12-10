# Katalog Stok Kereta

Laman: https://alfalahautosenai.com (dulu alfalahauto.github.io, auto redirect)

## Cara kemas kini
1. `data/stock.json`: senarai kereta READY (`"status":"r"`) dan ONGOING (`"status":"b"`) dari STOCK KERETA 2026. Kereta SOLD jangan dimasukkan.
   Medan yang dibenarkan sahaja: plate, co (AF/PS/MK), year, model, status, price (BODY CASH dari INFO doc, atau PRICE sheet), features (dari INFO doc), date_in.
   **Jangan masukkan** kos, modal, untung, OTR, bayaran, baki, nama staff jualan, nama pembeli atau sumber kereta.
2. `pic/NOPLATE/1.jpg, 2.jpg, ...`: gambar dari folder Drive "PIC - NOPLATE - ...", kecilkan ke 960px, buang metadata.
3. `data/contact.json`: nombor WhatsApp staff, alamat, link Maps/Waze, waktu buka.
4. Jalankan `python3 build.py`, kemudian commit dan push.

## Link kongsi kereta
`build.py` juga jana `k/NOPLATE/index.html` untuk setiap kereta READY/ONGOING (preview WhatsApp: gambar depan `pic/NOPLATE/1.jpg`, plate, model, harga) dan buang page kereta yang dah tiada. Butang Kongsi dan WhatsApp dalam katalog guna link ini. Link lama kereta SOLD pergi ke `404.html` yang bawa ke katalog.
