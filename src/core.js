// Data: STOCK KERETA 2026 (READY & ONGOING sahaja; SOLD tak masuk), dikemas kini 7 Dis 2026
/*@@DATA@@*/
const CO={AF:"AL FALAH AUTO",PS:"PAKSHEIKH",MK:"MR KAR AUTO"};
const MPV=/EXORA|ALZA|GRANDIS|ESTIMA|ALPHARD|VELLFIRE|SERENA|AVANZA|WISH|STREAM|LIVINA|UNSER/;
const SUV=/CRV|HRV|RUSH|TUCSON|XTRAIL|ASX|KEMBARA/;
const HATCH=/MYVI|AXIA|VIVA|IRIZ|I10|JAZZ|KENARI|KANCIL|KELISA|GETZ|SWIFT|PRIUS C|INSIGHT|SATRIA|MATRIX/;
const COL=["#b8bec4","#2e3a46","#8a1c1c","#f2f2ee","#3f5d7a","#5b5f62","#7a6a55","#1e4d3a"];
const TYPE={mpv:"MPV",suv:"SUV",hatch:"Hatchback",sedan:"Sedan"};
const cap=s=>s.toLowerCase().replace(/\b([a-z])/g,m=>m.toUpperCase()).replace(/\b(Crv|Hrv|Gls|Cfe|Cps|Sx|Se|Ez|Ezi|Av|Fb|Gl|Gs|Xl|Vl|Vti-L|Vti|I-Vtec|Vtec|Idsi|Bmw|Yd|K5|I10|E90|Acr30|Iv|Fl|Flx)\b/g,m=>m.toUpperCase());
const cars=RAW.map(([co,y,m,s,p,pl,d,key,np,nw,plt,was],i)=>{
  const w=m.trim().split(/\s+/);const brand=w[0];
  const tr=/\bMT\b/.test(m)?"Manual":"Auto";
  const cc=(m.match(/\b(\d\.\d)/)||[])[1]||"";
  const name=cap(w.slice(1).join(" ").replace(/\s?\b(AT|MT)\b/,"").replace(/\b\d\.\d\s?/,"").trim());
  const type=MPV.test(m)?"mpv":SUV.test(m)?"suv":HATCH.test(m)?"hatch":"sedan";
  const pics=pl&&np?[pl,np]:undefined;
  return {id:i,plt,key,nw,raw:m,pics,d:d||[],co,y,yr:parseInt(y),brand,bname:cap(brand),name,tr,cc,type,s,p,was,col:COL[(i*5+brand.length)%COL.length]};
});
const SHAPE={
 sedan:"M18 70 L30 52 Q36 46 48 44 L70 30 Q76 27 86 27 L132 27 Q142 27 150 33 L170 46 L196 50 Q206 52 208 62 L208 72 Q208 78 202 78 L22 78 Q16 78 18 70Z",
 hatch:"M20 70 L26 50 Q30 44 40 42 L62 26 Q68 22 78 22 L140 22 Q152 22 160 32 L176 50 Q190 54 192 64 L192 72 Q192 78 186 78 L26 78 Q18 78 20 70Z",
 mpv:"M16 70 L20 48 Q24 40 34 38 L52 22 Q58 16 70 16 L172 16 Q184 16 190 26 L198 46 Q206 50 206 60 L206 72 Q206 78 200 78 L22 78 Q14 78 16 70Z",
 suv:"M16 68 L20 46 Q22 38 32 36 L50 20 Q56 14 68 14 L160 14 Q172 14 180 24 L194 42 Q206 46 206 58 L206 72 Q206 80 198 80 L22 80 Q14 80 16 68Z"};
const WIN={sedan:"M56 44 L74 32 Q78 30 86 30 L110 30 L110 44Z M116 30 L132 30 Q140 30 146 35 L156 44 L116 44Z",
 hatch:"M48 42 L66 28 Q70 25 78 25 L104 25 L104 42Z M110 25 L138 25 Q148 25 154 33 L162 42 L110 42Z",
 mpv:"M40 38 L58 22 Q62 19 70 19 L100 19 L100 38Z M106 19 L140 19 L140 38 L106 38Z M146 19 L170 19 Q180 19 184 27 L190 38 L146 38Z",
 suv:"M38 36 L56 20 Q60 17 68 17 L104 17 L104 36Z M110 17 L156 17 Q166 17 172 25 L180 36 L110 36Z"};
const svg=c=>{const x=c.type==="sedan"?[56,168]:c.type==="hatch"?[52,160]:[54,170];
 return `<svg viewBox="0 0 224 100" aria-hidden="true"><ellipse cx="112" cy="88" rx="104" ry="6" fill="#0002"/>
 <path d="${SHAPE[c.type]}" fill="${c.col}" stroke="#0004" stroke-width="1"/>
 <path d="${WIN[c.type]}" fill="#9fc3d8" opacity=".9"/>
 <path d="M24 60 L204 60" stroke="#fff5" stroke-width="2"/>
 ${x.map(cx=>`<circle cx="${cx}" cy="78" r="13" fill="#1b1d1f"/><circle cx="${cx}" cy="78" r="6" fill="#9aa0a6"/>`).join("")}</svg>`;};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rm=n=>"RM "+n.toLocaleString("en-MY");
