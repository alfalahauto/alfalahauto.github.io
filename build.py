#!/usr/bin/env python3
"""Bina index.html dari src/ + data/stock.json + data/contact.json + folder pic/.
Guna: python3 build.py   (tiada pakej luar diperlukan)"""
import json, os, re, hashlib, datetime
ROOT = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(ROOT, *a)
stock = json.load(open(P('data', 'stock.json'), encoding='utf-8'))
contact = json.load(open(P('data', 'contact.json'), encoding='utf-8'))
today = datetime.date.fromisoformat(stock.get('updated') or datetime.date.today().isoformat())

def pics(plate):
    d = P('pic', plate)
    if not plate or not os.path.isdir(d):
        return 0
    return len([f for f in os.listdir(d) if re.fullmatch(r'\d+\.jpg', f)])

rows = []
for c in stock['cars']:
    if c.get('status') not in ('r', 'b'):
        continue  # SOLD / lain-lain tak dipaparkan
    n = pics(c.get('plate', ''))
    new = 0
    if c.get('date_in'):
        try:
            new = int((today - datetime.date.fromisoformat(c['date_in'])).days <= 7)
        except ValueError:
            pass
    key = hashlib.sha1(c['plate'].encode()).hexdigest()[:6]  # id link tanpa dedah no plate
    rows.append([c['co'], c['year'], c['model'], c['status'], int(c.get('price') or 0),
                 c['plate'] if n else 0, c.get('features', []), key, n, new, c['plate']])

staff = [s for s in contact.get('staff', []) if s.get('wa')]
loc = contact.get('location', {})
data = ("// Dijana oleh build.py dari data/stock.json — jangan edit terus\n"
        "// [syarikat, tahun, model, status, harga, folder gambar, ciri, id, bil gambar, baru masuk]\n"
        "const RAW = " + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ";\n"
        "const STAFF = " + json.dumps(staff, ensure_ascii=False) + ";\n"
        "const LOC = " + json.dumps(loc, ensure_ascii=False) + ";\n"
        "const NOTICE = " + json.dumps(contact.get("notice", []), ensure_ascii=False) + ";\n"
        "const UPDATED = " + json.dumps(today.strftime('%-d %b %Y')) + ";\n")
core = open(P('src', 'core.js'), encoding='utf-8').read().replace('/*@@DATA@@*/', data)
html = open(P('src', 'top.html'), encoding='utf-8').read() + core + open(P('src', 'tail.js'), encoding='utf-8').read()
# Versi build: app (home screen) semak version.json setiap kali dibuka, reload sendiri bila ada versi baru
ver = hashlib.sha1(html.encode('utf-8')).hexdigest()[:10]
autochk = ('<script>(()=>{const B=%s;const chk=()=>fetch("version.json?t="+Date.now(),{cache:"no-store"})'
           '.then(r=>r.ok?r.json():null).then(j=>{if(j&&j.v&&j.v!==B&&new URLSearchParams(location.search).get("v")!==j.v)'
           '{location.replace(location.pathname+"?v="+j.v+location.hash)}}).catch(()=>{});'
           'chk();document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")chk()});})();</script>\n' % json.dumps(ver))
html = html.replace('</body>', autochk + '</body>', 1)
open(P('version.json'), 'w', encoding='utf-8').write(json.dumps({'v': ver}) + '\n')
open(P('index.html'), 'w', encoding='utf-8').write(html)
print(f"{len(rows)} kereta, {sum(1 for r in rows if r[8])} ada gambar, {sum(r[9] for r in rows)} baru masuk, {len(staff)} staff")
