const fmtPlate=p=>String(p).replace(/^([A-Z]+)(\d+)([A-Z]*)$/,(m,a,b,c)=>[a,b,c].filter(Boolean).join(" "));
const gal=c=>{const [p,k]=c.pics;return `<div class="gal">${Array.from({length:k},(_,j)=>`<img src="pic/${p}/${j+1}.jpg" alt="${esc(c.bname+" "+c.name)} gambar ${j+1}" loading="lazy" decoding="async">`).join("")}</div><span class="cnt">1/${k}</span><button class="nav l" aria-label="Gambar sebelum">‹</button><button class="nav r" aria-label="Gambar seterusnya">›</button>`};
const KEYF=[/360/,/SUNROOF|MOONROOF/,/PUSH START|KEYLESS/,/LEATHER/,/REVERSE CAM|CAMERA/,/ANDROID/,/PADDLE/,/POWER SEAT/];
const key1=d=>{for(const r of KEYF){const f=d.find(x=>r.test(x));if(f)return f}return d[0]};
const capF=t=>t.toLowerCase().replace(/\b\w/g,m=>m.toUpperCase()).replace(/\(.*?\)/g,"").trim();
const card=c=>`<article class="car" tabindex="0" role="button" data-id="${c.id}" aria-label="${esc(c.bname+" "+c.name)}, lihat butiran">
  <div class="pic">${c.pics?gal(c):svg(c)}<span class="pill ${c.s==="r"?"ready":"book"}">${c.s==="r"?"Ready":"Booking"}</span>${c.nw?'<span class="pill new">Baru masuk</span>':""}${c.pics?"":'<span class="ph">Gambar akan datang</span>'}</div>
  <div class="info"><div class="corow"><span class="co">${CO[c.co]}</span><span class="plt">${esc(fmtPlate(c.plt))}</span></div>
  <h2>${esc(c.bname)} ${esc(c.name)}</h2>
  <div class="spec">${esc(c.y)} <i>•</i> ${esc(c.tr)}${c.cc?` <i>•</i> ${esc(c.cc)}L`:""}<span class="ty"> <i>•</i> ${TYPE[c.type]}</span></div>
  <div class="feat1">${c.d.length?`<span>${esc(capF(key1(c.d)))}</span>`:""}</div>
  <div class="prow">${c.p?`<div class="pr">${c.was?`<s class="was">${rm(c.was)}</s>`:""}${rm(c.p)}<small>tunai</small></div>`:'<div class="pr na">Hubungi untuk harga</div>'}<button class="wa-mini" data-wa="${c.id}" aria-label="WhatsApp tentang kereta ini">${WAI}</button></div></div>
 </article>`;
const STN={r:"Ready",b:"Booking"};
const big=c=>{if(!c.pics)return `<div class="big">${svg(c)}</div>`;const [p,k]=c.pics;return `<div class="big">${gal(c).replace(/ loading="lazy"/g,"")}</div><div class="thumbs">${Array.from({length:k},(_,j)=>`<img src="pic/${p}/${j+1}.jpg" alt="" data-j="${j}"${j?"":' class="on"'}>`).join("")}</div>`};
const IC={y:'<path d="M3 5h14v12H3zM3 8h14M7 3v3M13 3v3"/>',t:'<circle cx="10" cy="10" r="7"/><path d="M10 6v8M6.5 8h7"/>',e:'<path d="M4 8h3l2-2h4v3h2v4h-2v2H9l-2-2H4z"/>',k:'<path d="M3 12l2-5h10l2 5v3H3zM6 15v2M14 15v2"/>',b:'<path d="M10 3l2 4 4.5.6-3.2 3 .8 4.4L10 13l-4.1 2 .8-4.4-3.2-3L8 7z"/>',s:'<path d="M4 10l4 4 8-8"/>'};
const ic=k=>`<svg viewBox="0 0 20 20" aria-hidden="true">${IC[k]}</svg>`;
const row=(k,l,v)=>`<div class="sp">${ic(k)}<span>${l}</span><b>${esc(v)}</b></div>`;
const WAI='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
const SHI='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/></svg>';
const link=c=>location.origin+"/k/"+String(c.plt).replace(/[^A-Z0-9]/gi,"").toUpperCase()+"/";
const waMsg=c=>`Salam, saya berminat dengan ${c.plt} ${c.bname} ${c.name} (${c.y}, ${c.tr}${c.cc?" "+c.cc+"L":""}) ${c.p?"harga "+rm(c.p):""} dari ${CO[c.co]}. Masih ada? ${link(c)}`;
const waGo=(c,n)=>window.open("https://wa.me/"+(n||"")+"?text="+encodeURIComponent(c?waMsg(c):"Salam, saya nak tanya pasal kereta dalam katalog. "+location.origin+location.pathname),"_blank","noopener");
const SR=(()=>{const n=STAFF.length;if(n<2)return STAFF;let o;try{const v=sessionStorage.getItem("waRot");o=v===null?-1:+v;if(!(o>=0&&o<n)){o=Math.floor(Math.random()*n);sessionStorage.setItem("waRot",o)}}catch(e){o=Math.floor(Math.random()*n)}return STAFF.map((_,i)=>STAFF[(i+o)%n])})();
const locBtns=()=>{const L=LOC||{};return (L.maps?`<a class="abtn" href="${esc(L.maps)}" target="_blank" rel="noopener"><img class="ico" src="icon/gmaps.svg" alt="" width="14" height="20"> Google Maps</a>`:"")+(L.waze?`<a class="abtn" href="${esc(L.waze)}" target="_blank" rel="noopener"><img class="ico" src="icon/waze.svg" alt="" width="20" height="20"> Waze</a>`:"")};
const ttBtn=()=>LOC&&LOC.tiktok?`<a class="abtn" href="${esc(LOC.tiktok)}" target="_blank" rel="noopener"><img class="ico" src="icon/tiktok.svg" alt="" width="20" height="20"> TikTok</a>`:"";
{const L=LOC||{},a=(u,i,n)=>u?`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="icon/${i}.svg" alt=""> ${n}</a>`:"";const h=document.getElementById("hsoc");if(h)h.innerHTML=a(L.maps,"gmaps","Maps")+a(L.waze,"waze","Waze")+a(L.tiktok,"tiktok","TikTok")}
const waPick=c=>{if(STAFF.length<2){waGo(c,STAFF[0]&&STAFF[0].wa);return}
 const p=$("pick");p.innerHTML=`<h3>Pilih staff untuk WhatsApp</h3><p class="mute">${c?esc(c.bname+" "+c.name)+" · ":""}semua staff boleh bantu</p>${SR.map((s,i)=>`<button class="staff" data-i="${i}">${WAI}<span>${esc(s.name||"Staff "+(i+1))}</span><small>${esc(s.wa.replace(/^6/,"").replace(/^(\d{3})(\d+)$/,"$1-$2"))}</small></button>`).join("")}<button class="link" data-x>Batal</button>`;
 p.onclick=e=>{const b=e.target.closest(".staff");if(b){waGo(c,SR[+b.dataset.i].wa);p.close()}else if(e.target.closest("[data-x]")||e.target===p)p.close()};p.showModal()};
const share=async c=>{const u=link(c),t=`${c.plt} · ${c.bname} ${c.name} ${c.y}${c.p?" · "+rm(c.p):""}`;
 if(navigator.share){try{await navigator.share({title:t,text:t,url:u});return}catch(e){if(e.name==="AbortError")return}}
 try{await navigator.clipboard.writeText(t+"\n"+u);toast("Link disalin")}catch{prompt("Salin link ini:",u)}};
const toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),1800)};
const noticeHTML=()=>NOTICE.length?`<div class="notice"><b>⚠ MAKLUMAN PENTING ⚠</b>${NOTICE.map(x=>`<p>✔ ${esc(x)}</p>`).join("")}</div>`:"";
const openDt=c=>{const d=$("dt");
 d.innerHTML=`<button class="x" aria-label="Tutup">✕</button><div class="dgrid"><div class="media">${big(c)}</div><div class="body">
 <div class="top"><span class="co">${CO[c.co]}</span><span class="plt">${esc(fmtPlate(c.plt))}</span><span class="pill ${c.s==="r"?"ready":"book"}" style="position:static">${STN[c.s]}</span></div>
 <h2>${esc(c.bname)} ${esc(c.name)}</h2>
 <div class="pbox">${c.p?`<small>Harga body cash</small><div class="pr">${rm(c.p)}${c.was?` <s class="was">${rm(c.was)}</s>`:""}</div>`:'<div class="pr na">Hubungi untuk harga</div>'}</div>
 <div class="acts"><button class="abtn wa" data-wa="${c.id}">${WAI} WhatsApp</button><button class="abtn sh" data-sh="${c.id}">${SHI} Kongsi</button></div>
 ${noticeHTML()}
 ${locBtns()||LOC.tiktok?`<div class="acts">${locBtns()}${ttBtn()}</div>`:""}
 <h3>Spesifikasi</h3>
 <div class="specs">${row("y","Tahun",c.y)}${row("t","Transmisi",c.tr)}${c.cc?row("e","Enjin",c.cc+"L"):""}${row("k","Jenis",TYPE[c.type])}${row("b","Jenama",c.bname)}${row("s","Status",STN[c.s])}</div>
 <h3>Kelebihan</h3>
 ${c.d.length?`<ul class="ok">${c.d.map(x=>`<li>${ic("s")}${esc(cap(x))}</li>`).join("")}</ul>`:'<p class="soon">Butiran lanjut akan dikemas kini. Hubungi kami untuk tanya.</p>'}
 </div></div>`;
 d.showModal();d.scrollTop=0;cur=c;history.replaceState(null,"","#k="+c.key);};
let cur=null;
const sync=g=>{const i=Math.round(g.scrollLeft/g.clientWidth),ct=g.parentNode.querySelector(".cnt");if(ct)ct.textContent=(i+1)+"/"+g.children.length;
 if(g.closest("dialog"))$("dt").querySelectorAll(".thumbs img").forEach((t,j)=>t.classList.toggle("on",j===i))};
const $=id=>document.getElementById(id);
const n=s=>cars.filter(c=>c.s===s).length;
$("stats").innerHTML=`<div><b>${n("r")}</b><span>ready</span></div><div><b>${n("b")}</b><span>booking</span></div><div><b>${cars.filter(c=>c.p&&c.p<10000).length}</b><span>bawah RM10k</span></div>`;
[...new Set(cars.map(c=>c.brand))].sort().forEach(b=>{const o=document.createElement("option");o.value=b;o.textContent=cap(b);$("brand").appendChild(o)});
const F={price:"",type:"",st:""};let sortTouched=false;
const QP=["5","10","15","20"];
const LBL={price:{"5":"Bawah RM5k","10":"Bawah RM10k","15":"Bawah RM15k","20":"Bawah RM20k","20+":"RM20k ke atas"},type:TYPE,st:{r:"Ready",b:"Booking"}};
const okPrice=c=>!F.price||(F.price==="20+"?c.p>=20000:c.p>0&&c.p<+F.price*1000);
const render=()=>{
 const q=$("q").value.trim().toUpperCase(),b=$("brand").value,so0=$("sort").value,so=!sortTouched&&so0==="plo"&&F.price&&F.price!=="20+"?"phi":so0;
 let l=cars.filter(c=>okPrice(c)&&(!F.type||c.type===F.type)&&(!F.st||c.s===F.st)&&(!b||c.brand===b)&&(!q||(c.brand+" "+c.name.toUpperCase()+" "+c.y).includes(q)||(q.replace(/\s/g,"").length>=2&&String(c.plt||"").includes(q.replace(/\s/g,"")))));
 const pv=c=>c.p||1e9;
 const cmp=so==="plo"?(a,z)=>pv(a)-pv(z):so==="phi"?(a,z)=>z.p-a.p:so==="new"?(a,z)=>z.yr-a.yr:(a,z)=>a.yr-z.yr;
 l.sort((a,z)=>(z.pics?1:0)-(a.pics?1:0)||cmp(a,z));
 $("grid").innerHTML=l.map(card).join("");$("empty").hidden=l.length>0;
 $("count").textContent=l.length+" kereta";
 document.querySelectorAll(".chips").forEach(g=>g.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v===F[g.dataset.k])));
 const act=Object.keys(F).filter(k=>F[k]&&!(k==="price"&&QP.includes(F[k]))).map(k=>`<button class="tag" data-k="${k}">${esc(LBL[k][F[k]])} ✕</button>`);
 if(b)act.push(`<button class="tag" data-k="brand">${esc(cap(b))} ✕</button>`);
 $("active").innerHTML=act.join("");$("fn").textContent=act.length||"";
};
const toggle=o=>{$("panel").classList.toggle("open",o);$("fbtn").setAttribute("aria-expanded",o)};
$("fbtn").addEventListener("click",()=>toggle(!$("panel").classList.contains("open")));
$("done").addEventListener("click",()=>{toggle(false);$("grid").scrollIntoView({behavior:"smooth",block:"start"})});
$("reset").addEventListener("click",()=>{for(const k in F)F[k]="";$("brand").value="";render()});
$("active").addEventListener("click",e=>{const t=e.target.closest(".tag");if(!t)return;if(t.dataset.k==="brand")$("brand").value="";else F[t.dataset.k]="";render()});
document.querySelectorAll(".chips").forEach(g=>g.addEventListener("click",e=>{const t=e.target.closest(".chip");if(!t)return;const k=g.dataset.k;F[k]=g.classList.contains("quick")&&F[k]===t.dataset.v?"":t.dataset.v;render()}));
$("q").addEventListener("input",render);$("brand").addEventListener("change",render);$("sort").addEventListener("change",()=>{sortTouched=true;render()});
const slide=(b)=>{const g=b.parentNode.querySelector(".gal");g.scrollBy({left:(b.classList.contains("r")?1:-1)*g.clientWidth,behavior:"smooth"})};
$("grid").addEventListener("click",e=>{const w=e.target.closest(".wa-mini");if(w){e.stopPropagation();waPick(cars[+w.dataset.wa]);return}const b=e.target.closest(".nav");if(b){slide(b);return}const a=e.target.closest(".car");if(a)openDt(cars[+a.dataset.id])});
$("grid").addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const a=e.target.closest(".car");if(a&&e.target===a){e.preventDefault();openDt(cars[+a.dataset.id])}});
const dt=$("dt");
dt.addEventListener("close",()=>{history.replaceState(null,"",location.pathname+location.search)});
dt.addEventListener("click",e=>{if(e.target===dt||e.target.closest(".x")){dt.close();return}const w=e.target.closest("[data-wa]");if(w){waPick(cars[+w.dataset.wa]);return}const h=e.target.closest("[data-sh]");if(h){share(cars[+h.dataset.sh]);return}const b=e.target.closest(".nav");if(b){slide(b);return}const t=e.target.closest(".thumbs img");if(t){const g=dt.querySelector(".gal");g.scrollTo({left:+t.dataset.j*g.clientWidth,behavior:"smooth"})}});
dt.addEventListener("keydown",e=>{const g=dt.querySelector(".gal");if(!g)return;if(e.key==="ArrowRight")g.scrollBy({left:g.clientWidth,behavior:"smooth"});if(e.key==="ArrowLeft")g.scrollBy({left:-g.clientWidth,behavior:"smooth"})});
document.addEventListener("scroll",e=>{const g=e.target;if(g.classList&&g.classList.contains("gal"))sync(g)},true);
render();
$("fnotice").innerHTML=noticeHTML();
$("upd").textContent="Stok dikemas kini "+UPDATED;
{const L=LOC||{},f=$("loc");if(L.address||L.maps||L.waze||L.hours){f.innerHTML=`<h3>Lawati kami</h3>${L.name?`<p><b>${esc(L.name)}</b></p>`:""}${L.address?`<p>${esc(L.address)}</p>`:""}${L.phone?`<p>Tel: <a href="tel:${esc(L.phone.replace(/\D/g,""))}">${esc(L.phone)}</a></p>`:""}${L.hours?`<p class="mute">Waktu operasi: ${esc(L.hours)}</p>`:""}<div class="acts">${locBtns()}${STAFF.length?`<button class="abtn wa" id="wa-gen">${WAI} WhatsApp kami</button>`:""}${L.tiktok?`<a class="abtn" href="${esc(L.tiktok)}" target="_blank" rel="noopener"><img class="ico" src="icon/tiktok.svg" alt="" width="20" height="20"> TikTok</a>`:""}</div>`;f.hidden=false;
 const g=$("wa-gen");if(g)g.onclick=()=>waPick(null)}}
const fromHash=()=>{const m=location.hash.match(/k=([0-9a-f]{6})/);if(!m)return;const c=cars.find(x=>x.key===m[1]);if(c)openDt(c)};
fromHash();window.addEventListener("hashchange",fromHash);
}
</script>
</body>
</html>
