#!/usr/bin/env python3
"""Bina index.html dari src/ + data/stock.json + data/contact.json + folder pic/.
Guna: python3 build.py   (tiada pakej luar diperlukan)"""
import json, os, re, hashlib, datetime
ROOT = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(ROOT, *a)
stock = json.load(open(P('data', 'stock.json'), encoding='utf-8'))
contact = json.load(open(P('data', 'contact.json'), encoding='utf-8'))
today = datetime.date.fromisoformat(stock.get('updated') or datetime.date.today().isoformat())

CO_NAME = {'AF': 'Al Falah Auto', 'PS': 'Paksheikh', 'MK': 'Mr Kar Auto'}

def pics(plate):
    d = P('pic', plate)
    if not plate or not os.path.isdir(d):
        return 0
    return len([f for f in os.listdir(d) if re.fullmatch(r'\d+\.jpg', f)])

# ONGOING (booking): papar label BOOKING hanya 14 hari dari tarikh booking (lajur DATE SOLD, dd/mm/yyyy).
# Lebih 14 hari -> sorok. Tarikh tak boleh dibaca (typo/kosong) -> kekal papar dan dilaporkan.
BOOK_DAYS = 14
today_my = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).date()

def book_date(t):
    m = re.fullmatch(r'(\d{1,2})/+(\d{1,2})/+(\d{2}|\d{4})', re.sub(r'\s+', '', str(t or '')))
    if not m:
        return None
    d, mo, y = int(m[1]), int(m[2]), int(m[3])
    y += 2000 if y < 100 else 0
    try:
        dt = datetime.date(y, mo, d)
    except ValueError:
        return None
    return dt if 2020 <= y and dt <= today_my + datetime.timedelta(days=1) else None

# Simpanan tarikh booking (plate -> teks DATE SOLD). Dipakai bila stock.json tiada "booked"
# (job harian tak tulis medan ni). Tambah plate baru di sini bila ada booking baru.
_bk = P('data', 'booked.json')
BOOKED = json.load(open(_bk, encoding='utf-8')) if os.path.exists(_bk) else {}

# Harga asal (plate -> harga pertama dalam katalog). Fail ini dikemas kini sendiri di sini:
# kereta yang baru ada harga ditambah, harga asal sedia ada tak diubah.
# Harga sekarang lebih rendah dari harga asal -> katalog papar harga asal kena potong.
_pa = P('data', 'price_asal.json')
ASAL = json.load(open(_pa, encoding='utf-8')) if os.path.exists(_pa) else {}
for c in stock['cars']:
    if int(c.get('price') or 0) > 0:
        ASAL.setdefault(c['plate'], int(c['price']))
open(_pa, 'w', encoding='utf-8').write(json.dumps(ASAL, ensure_ascii=False, indent=1, sort_keys=True) + '\n')

def was(c):
    asal, now = ASAL.get(c['plate'], 0), int(c.get('price') or 0)
    return asal if asal > now > 0 else 0

rows = []
hidden_book, bad_book = [], []
for c in stock['cars']:
    if c.get('status') not in ('r', 'b'):
        continue  # SOLD / lain-lain tak dipaparkan
    if c['status'] == 'b':
        booked = c.get('booked') or BOOKED.get(c['plate'], '')
        bd = book_date(booked)
        if bd is None:
            bad_book.append(f"{c['plate']} ({booked or 'kosong'})")
        elif (today_my - bd).days > BOOK_DAYS:
            hidden_book.append(c['plate'])
            continue
    n = pics(c.get('plate', ''))
    new = 0
    if c.get('date_in'):
        try:
            new = int((today - datetime.date.fromisoformat(c['date_in'])).days <= 7)
        except ValueError:
            pass
    key = hashlib.sha1(c['plate'].encode()).hexdigest()[:6]  # id link tanpa dedah no plate
    rows.append([c['co'], c['year'], c['model'], c['status'], int(c.get('price') or 0),
                 c['plate'] if n else 0, c.get('features', []), key, n, new, c['plate'], was(c)])


# Page kongsi setiap kereta: k/PLATE/index.html (preview WhatsApp = gambar depan + plate + model + harga)
# Domain laman: ikut fail CNAME (domain sendiri) kalau ada, kalau tak guna github.io
_cn = P('CNAME')
SITE = 'https://' + (open(_cn).read().strip() if os.path.exists(_cn) and open(_cn).read().strip() else 'alfalahauto.github.io')
UP = r'\b(Crv|Hrv|Gls|Cfe|Cps|Sx|Se|Ez|Ezi|Av|Fb|Gl|Gs|Xl|Vl|Vti-L|Vti|I-Vtec|Vtec|Idsi|Bmw|Yd|K5|I10|E90|Acr30|Iv|Fl|Flx)\b'
def cap(t):
    t = re.sub(r'\b([a-z])', lambda m: m.group(1).upper(), t.lower())
    return re.sub(UP, lambda m: m.group(0).upper(), t)
def jpg_size(f):
    try:
        b = open(f, 'rb').read(); i = 2
        while i < len(b) - 9:
            if b[i] != 0xFF: i += 1; continue
            m = b[i + 1]
            if m in (0xC0, 0xC1, 0xC2):
                return int.from_bytes(b[i+7:i+9], 'big'), int.from_bytes(b[i+5:i+7], 'big')
            i += 2 + int.from_bytes(b[i+2:i+4], 'big')
    except OSError:
        pass
    return None
def h(t):
    return (str(t).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;'))
KDIR = P('k')
os.makedirs(KDIR, exist_ok=True)
keep = set()
for r in rows:
    co, year, model, st, price, _, feats, key, n, _, plate, _ = r
    plate = re.sub(r'[^A-Z0-9]', '', str(plate).upper())
    if not plate or plate in keep:
        continue
    keep.add(plate)
    w = model.split()
    name = cap(w[0]) + ' ' + cap(re.sub(r'\s?\b(AT|MT)\b', '', ' '.join(w[1:])).strip())
    tr = 'Manual' if re.search(r'\bMT\b', model) else 'Auto'
    title = f"{plate} · {name.strip()} {year}" + (f" · RM {price:,}" if price else "")
    desc = ' · '.join([x for x in [tr, 'Booking' if st == 'b' else 'Ready', ('Harga tunai RM %s' % f'{price:,}') if price else 'Hubungi untuk harga', CO_NAME.get(co, '')] if x])
    if feats:
        desc += '. ' + ', '.join(feats[:4]).capitalize()
    if n:
        img = f"{SITE}/pic/{plate}/1.jpg"; sz = jpg_size(P('pic', plate, '1.jpg'))
    else:
        img = f"{SITE}/og-v5.jpg"; sz = (1200, 630)
    url = f"{SITE}/k/{plate}/"
    page = f"""<!DOCTYPE html>
<html lang="ms"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{h(title)}</title>
<meta name="description" content="{h(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Al Falah Auto · Paksheikh · Mr Kar">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{h(title)}">
<meta property="og:description" content="{h(desc)}">
<meta property="og:image" content="{img}">
<meta property="og:image:secure_url" content="{img}">
<meta property="og:image:type" content="image/jpeg">
""" + (f'<meta property="og:image:width" content="{sz[0]}"><meta property="og:image:height" content="{sz[1]}">\n' if sz else '') + f"""<meta property="og:image:alt" content="{h(plate + ' ' + name + ' ' + year)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{h(title)}">
<meta name="twitter:image" content="{img}">
<link rel="icon" href="/favicon.ico">
<script>location.replace("/#k={key}")</script>
<style>body{{font-family:system-ui,sans-serif;text-align:center;padding:24px;color:#222}}img{{max-width:100%;border-radius:10px}}a{{color:#0a7c3e;font-weight:600}}</style>
</head><body>
<p><img src="{img}" alt="{h(name)}"></p>
<h1 style="font-size:20px">{h(title)}</h1>
<p><a href="/#k={key}">Lihat kereta ini dalam katalog</a></p>
</body></html>
"""
    d = os.path.join(KDIR, plate); os.makedirs(d, exist_ok=True)
    f = os.path.join(d, 'index.html')
    if not os.path.exists(f) or open(f, encoding='utf-8').read() != page:
        open(f, 'w', encoding='utf-8').write(page)
for d in os.listdir(KDIR):  # buang page kereta yang dah SOLD / tiada dalam senarai
    if d not in keep and os.path.isdir(os.path.join(KDIR, d)):
        for x in os.listdir(os.path.join(KDIR, d)):
            os.remove(os.path.join(KDIR, d, x))
        os.rmdir(os.path.join(KDIR, d))

staff = [s for s in contact.get('staff', []) if s.get('wa')]
loc = contact.get('location', {})
data = ("// Dijana oleh build.py dari data/stock.json — jangan edit terus\n"
        "// [syarikat, tahun, model, status, harga, folder gambar, ciri, id, bil gambar, baru masuk, plate, harga asal (0 = tak turun)]\n"
        "const RAW = " + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ";\n"
        "const STAFF = " + json.dumps(staff, ensure_ascii=False) + ";\n"
        "const LOC = " + json.dumps(loc, ensure_ascii=False) + ";\n"
        "const NOTICE = " + json.dumps(contact.get("notice", []), ensure_ascii=False) + ";\n"
        "const UPDATED = " + json.dumps(today.strftime('%-d %b %Y')) + ";\n")
core = open(P('src', 'core.js'), encoding='utf-8').read().replace('/*@@DATA@@*/', data)
html = open(P('src', 'top.html'), encoding='utf-8').read().replace('https://alfalahauto.github.io', SITE) + core + open(P('src', 'tail.js'), encoding='utf-8').read()
# Versi build: app (home screen) semak version.json setiap kali dibuka, reload sendiri bila ada versi baru
ver = hashlib.sha1(html.encode('utf-8')).hexdigest()[:10]
autochk = ('<script>(()=>{const B=%s;const chk=()=>fetch("version.json?t="+Date.now(),{cache:"no-store"})'
           '.then(r=>r.ok?r.json():null).then(j=>{if(j&&j.v&&j.v!==B&&new URLSearchParams(location.search).get("v")!==j.v)'
           '{location.replace(location.pathname+"?v="+j.v+location.hash)}}).catch(()=>{});'
           'chk();document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")chk()});})();</script>\n' % json.dumps(ver))
html = html.replace('</body>', autochk + '</body>', 1)
open(P('version.json'), 'w', encoding='utf-8').write(json.dumps({'v': ver}) + '\n')
open(P('index.html'), 'w', encoding='utf-8').write(html)
print(f"{len(keep)} page kongsi (k/), {len(rows)} kereta, {sum(1 for r in rows if r[8])} ada gambar, {sum(r[9] for r in rows)} baru masuk, {len(staff)} staff")
if hidden_book:
    print(f"Booking > {BOOK_DAYS} hari (disorok): " + ', '.join(hidden_book))
if bad_book:
    print("AMARAN tarikh booking tak boleh baca (kekal papar): " + ', '.join(bad_book))
