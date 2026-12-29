/* Günlük. Sayfada kişisel hiçbir şey yazmaz, hepsi veri tablosundan gelir:
   isler/<id>    = Claude'un koyduğu iş ya da soru
   secimler/<id> = kişinin dokunuşu
   cevaplar/<id> = Claude'un kısa cevabı
   ayar/site     = isteğe bağlı ayar */
{
const $=i=>document.getElementById(i), pano=$("pano");
const isler={},S={},C={};let ayar={},db=null,yorum=null,hazir=false,yuklendi=false;
const k=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dizi=x=>Array.isArray(x)?x:[];
const dosya=x=>"/_blob/"+encodeURIComponent(String(x||""));
const uyar=x=>{$("uyari").textContent=x;$("uyari").hidden=!x};
const saat=x=>new Date(x).toLocaleTimeString("tr",{hour:"2-digit",minute:"2-digit"}).replace(":",".");
const gunAdi=d=>{const a=d.toDateString(),n=new Date(),y=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);
 return a===n.toDateString()?"Bugün":a===y.toDateString()?"Yarın":d.toLocaleDateString("tr",{day:"numeric",month:"long",...(d.getFullYear()!==n.getFullYear()&&{year:"numeric"})})};
// "2027-01-05" gün, "2027-01-05T18:00" yerel saat, sonunda +03:00 olan kesin saattir
const tarih=s=>{s=String(s||"");const gun=/^\d{4}-\d\d-\d\d$/.test(s),d=new Date(gun?s+"T00:00":s);if(isNaN(d))return null;
 const son=gun?new Date(d.getFullYear(),d.getMonth(),d.getDate()+1):d;
 return{d,yazi:gunAdi(d)+(gun?"":" "+saat(d)),gecti:Date.now()>+son}};
const link=l=>l&&/^https:\/\//i.test(l.url||"")?`<a href="${k(l.url)}" target="_blank" rel="noopener">${k(l.ad||"Aç")}</a>`:"";

const SONUC=`<div class="sonuc" role="status"><b></b><p></p><button class="duz geri">Geri al</button></div>`;
const bas=(x,h)=>`${x.proje?`<p class="proje">${k(x.proje)}</p>`:""}<${h}>${k(x.baslik)}</${h}>${x.alt?`<p class="alt">${k(x.alt)}</p>`:""}`;
const medya=x=>{const r=dizi(x.resimler),v=x.video;
 return(v&&v.dosya?`<video class="sec" controls playsinline preload="${v.kapak?"none":"metadata"}"${v.kapak?` poster="${dosya(v.kapak)}"`:""} src="${dosya(v.dosya)}"></video>`:"")
 +(r.length===1?`<button class="buyut sec" aria-label="Görseli büyüt"><img class="tek" src="${dosya(r[0])}" alt=""></button>`:r.length?`<div class="serit sec">${r.map((a,i)=>`<button class="buyut" aria-label="${i+1}. görseli büyüt"><img src="${dosya(a)}" alt=""></button>`).join("")}</div>`:"")};
const arac=x=>{const a=(x.metin?`<button class="kopya">${k(x.metinAd||"Metni kopyala")}</button>`:"")+dizi(x.linkler).map(link).join("");return a?`<div class="cip sec">${a}</div>`:""};
const not=(x,i)=>`<details class="sec"><summary>Not ekle, istersen</summary><textarea id="not-${k(x.id)}" aria-label="Not"></textarea><button class="duz notyolla">Notu kaydet</button></details>`;
const cip=(l,dolu)=>`<div class="cip sec">${l.map(a=>`<button${dolu?' class="dolu"':""} data-sec="${k(a)}" data-ad="${k(a)}">${k(a)}</button>`).join("")}</div>`;
const adlar=(x,yedek)=>{const l=dizi(x.secenekler).map(s=>s&&typeof s==="object"?s.ad:s).filter(Boolean);return l.length?l:yedek};
const secenek=x=>{const l=dizi(x.secenekler).map((s,i)=>({kod:"ABCDEFGHIJ"[i]||String(i+1),...(s&&typeof s==="object"?s:{ad:s})}));
 if(!l.length)return"";
 return l.every(s=>s.resim)?`<div class="ikili sec">${l.map(s=>`<button data-sec="${k(s.kod)}" data-ad="${k(s.ad||s.kod)}"><img src="${dosya(s.resim)}" alt=""><b>${k(s.kod)}${s.ad?", "+k(s.ad):""}</b>${s.not?`<small>${k(s.not)}</small>`:""}</button>`).join("")}</div>`
 :`<div class="dug sec">${l.map(s=>`<button data-sec="${k(s.kod)}" data-ad="${k(s.ad)}"><span class="h">${k(s.kod)}</span><span><b>${k(s.ad)}</b>${s.not?`<small>${k(s.not)}</small>`:""}</span></button>`).join("")}</div>`};
const kutu=(x,e,sinif,ic)=>`<${e} class="${sinif}" data-id="${k(x.id)}">${ic}${SONUC}</${e}>`;
const bolum=(ad,l,ic,sinif="liste")=>l.length?`<h2>${ad}</h2><ul class="${sinif}">${l.map(ic).join("")}</ul>`:"";

let son=null,bekleyenCizim=false;
const mesgul=()=>document.activeElement?.tagName==="TEXTAREA"||[...document.querySelectorAll("video")].some(v=>!v.paused&&!v.ended);
const TURLER=["karar","paylas","soru","yap","tarih","fikir","bekleyen"];
function yazPano(){
 const hepsi=Object.values(isler).filter(x=>!x.bitti&&x.baslik).sort((a,b)=>(a.sira??1e9)-(b.sira??1e9)||(a.eklendi||0)-(b.eklendi||0)||(a.id<b.id?-1:1));
 const t=n=>hepsi.filter(x=>(TURLER.includes(x.tur)?x.tur:"yap")===n);
 const tarihli=t("tarih").map(x=>({...x,t:tarih(x.zaman)})).sort((a,b)=>(a.t?+a.t.d:9e15)-(b.t?+b.t.d:9e15));
 const html=t("karar").map(x=>kutu(x,"section","karar",bas(x,"h2")+medya(x)+secenek(x)+arac(x)+not(x))).join("")
 +(t("paylas").length?"<h2>Paylaşılacaklar</h2>":"")
 +t("paylas").map(x=>kutu(x,"section","karar",bas(x,"h2")+medya(x)+arac(x)+cip([x.dugme||"Paylaştım"],1))).join("")
 +bolum("Kısa sorular",t("soru"),x=>kutu(x,"li","",bas(x,"h3")+medya(x)+arac(x)+cip(adlar(x,["Evet","Hayır"]))))
 +bolum("Sıradaki işlerin",t("yap"),x=>kutu(x,"li","",bas(x,"h3")+medya(x)+arac(x)+cip([x.dugme||"Yaptım"],1)))
 +bolum("Yaklaşanlar",tarihli,x=>`<li>${x.t?`<p class="proje">${k(x.t.yazi)}${x.t.gecti?", zamanı geçti":""}</p>`:""}${bas(x,"h3")}${arac(x)}</li>`)
 +bolum("Fikirler",t("fikir"),x=>kutu(x,"li","",medya(x)+bas(x,"h3")+cip(adlar(x,["Yapalım","Geçelim"]))),"fikirler")
 +bolum("Başkasından beklenenler",t("bekleyen"),x=>`<li>${bas(x,"h3")}${arac(x)}</li>`);
 if(html!==son){
  if(son!==null&&mesgul()){bekleyenCizim=true;return}
  bekleyenCizim=false;son=html;pano.innerHTML=html;
  pano.querySelectorAll("textarea").forEach(a=>{try{a.value=localStorage.getItem(a.id)||""}catch(e){}});
 }
 const g=Math.max(0,...hepsi.map(x=>x.guncel||x.eklendi||0));$("guncel").textContent=g?`${gunAdi(new Date(g))} ${saat(g)}`:"";
 Object.keys(S).forEach(ciz);say();cubuk();
}
const kart=id=>pano.querySelector(`[data-id="${CSS.escape(id)}"]`);
const verildi=id=>!!(S[id]&&(S[id].secim||S[id].not));
function say(){if(!yuklendi)return;
 const acik=Object.values(isler).filter(x=>!x.bitti&&x.baslik&&!verildi(x.id)),n=acik.filter(x=>x.tur==="karar"||x.tur==="soru").length,y=acik.filter(x=>x.tur==="yap"||x.tur==="paylas"||!TURLER.includes(x.tur)).length;
 $("kac").textContent=n?`${n} seçim seni bekliyor`:y?`Seçim yok, ${y} iş seni bekliyor`:"Şu an senden beklenen bir şey yok";
 $("giris").textContent=Object.values(isler).some(x=>!x.bitti)?"Dokunman yeter, yazman gerekmiyor.":"Claude sana bir şey sorunca burada görünür. Kendin de ekletebilirsin: Claude'a \"Günlük'e ekle\" yazıp işi söyle."}
function ciz(id){const e=kart(id);if(!e)return;const s=S[id],c=C[id],v=verildi(id);e.classList.toggle("secili",v);if(!v)return;
 const r=e.querySelector(".sonuc"),cevapli=c&&c.zaman>=s.zaman;
 r.querySelector("b").textContent=s.secim?`Alındı: ${s.ad||s.secim}`:"Notun alındı";
 r.querySelector("p").textContent=cevapli?c.metin||"":s.bekle?"Kaydediliyor":s.haber?`${saat(s.zaman)} seçimin Claude'a gönderildi.`:yorum?"Kaydedildi. Alttaki düğmeyle Claude'a gönder.":`Kaydedildi. ${ayar.kontrol?`Claude sıradaki kontrolde görür (${ayar.kontrol}).`:"Claude'a \"Günlük'e bak\" yazınca işler."}`;
 r.querySelector(".geri").hidden=!!(s.bekle||cevapli&&c.kilit)}
const bekleyen=()=>Object.keys(S).filter(id=>kart(id)&&verildi(id)&&!S[id].bekle&&!S[id].haber&&!(C[id]&&C[id].zaman>=S[id].zaman));
let konu=null,gonderiyor=false;
function cubuk(){const n=bekleyen().length;$("gonder").hidden=!n||!yorum;if(!gonderiyor)$("gonder").firstElementChild.textContent=n>1?`${n} seçimi Claude'a gönder`:"Seçimi Claude'a gönder"}
async function gonder(){const ids=bekleyen();if(!ids.length||gonderiyor)return;gonderiyor=true;const b=$("gonder").firstElementChild;b.disabled=true;b.textContent="Gönderiliyor";
 const anlik=ids.map(id=>[id,S[id].zaman]);
 const satir=ids.map(id=>`${id}: ${S[id].secim?`${S[id].secim}${S[id].ad&&S[id].ad!==S[id].secim?` (${S[id].ad})`:""}`:"yalnız not"}${S[id].not?`, not: ${S[id].not.slice(0,200)}`:""}`).join("\n");
 // Yorum 4 KB ile sınırlı; tamamı zaten secimler tablosunda
 let text="Günlük'ten seçimler (tamamı secimler tablosunda):\n"+satir;while(new TextEncoder().encode(text).length>3800)text=text.slice(0,-100);
 try{konu=(await yorum.sendToClaude(konu?{threadId:konu,text}:{anchor:await yorum.anchorFor($("kac")),text})).threadId;uyar("");
  for(const[id,z]of anlik){if(S[id].zaman!==z)continue;S[id]={...S[id],haber:true};ciz(id);db.doc("secimler/"+id).set(S[id]).catch(()=>{})}}
 catch(e){if(e?.code==="reply_limit")konu=null;uyar("Şu an gönderilemedi. Seçimlerin kayıtlı. Claude'a \"Günlük'e bak\" yazman yeter.")}
 gonderiyor=false;b.disabled=false;cubuk()}
const sira={};
function yaz(id,d){return sira[id]=(sira[id]||Promise.resolve()).then(async()=>{const eski=S[id];
 if(!db){uyar(hazir?"Seçim burada kaydedilemedi. Sayfayı Claude'da kendi hesabınla aç.":"Günlük bağlanıyor, bir saniye sonra yeniden dokun.");return false}
 const{bekle,...on}=eski||{},y={not:"",...on,...d,zaman:Date.now(),haber:false};
 S[id]={...y,bekle:true};ciz(id);
 try{await db.doc("secimler/"+id).set(y);uyar("");S[id]=y;return true}
 catch(e){if(eski)S[id]=eski;else delete S[id];kart(id)?.classList.toggle("secili",verildi(id));uyar("Kaydedilemedi, yeniden dokun.");return false}
 finally{ciz(id);say();cubuk()}})}
pano.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.classList.contains("buyut")){$("buyuk").firstChild.src=b.querySelector("img").src;$("buyuk").showModal();return}
 const kt=b.closest("[data-id]"),kap=b.closest("[data-id],li");
 if(b.classList.contains("kopya")){const id=kt?.dataset.id,x=isler[id];if(!x)return;navigator.clipboard.writeText(x.metin).then(()=>b.textContent="Kopyalandı",()=>uyar("Kopyalanamadı. Metin: "+x.metin));return}
 if(!kt)return;const id=kt.dataset.id;
 if(b.dataset.sec!==undefined){kt.querySelector("video")?.pause();yaz(id,{secim:b.dataset.sec,ad:b.dataset.ad,baslik:isler[id]?.baslik||""})}
 else if(b.classList.contains("geri"))yaz(id,{secim:"",ad:"",not:""});
 else if(b.classList.contains("notyolla")){const a=kt.querySelector("textarea"),m=a.value.trim();if(m)yaz(id,{not:m,baslik:isler[id]?.baslik||""}).then(ok=>{if(ok){a.value="";sakla(a)}})}});
const sakla=a=>{try{a.value?localStorage.setItem(a.id,a.value):localStorage.removeItem(a.id)}catch(e){}};
pano.addEventListener("input",e=>{if(e.target.tagName==="TEXTAREA")sakla(e.target)});
const sonra=()=>setTimeout(()=>{if(bekleyenCizim&&!mesgul())yazPano()},300);
for(const o of["focusout","pause","ended"])pano.addEventListener(o,sonra,true);
$("gonder").firstElementChild.addEventListener("click",gonder);
$("buyuk").addEventListener("click",e=>e.currentTarget.close());
(async()=>{
 const gec=setTimeout(()=>{if(!yuklendi)$("kac").textContent="Günlük'e bağlanılamadı. Sayfayı Claude'da kendi hesabınla aç ya da yenile."},15000);
 try{db=window.claude?await claude.use("db"):null}catch(e){}hazir=true;
 if(!db){clearTimeout(gec);$("kac").textContent="Günlük burada açılamıyor";$("giris").textContent="Sayfayı Claude'da kendi hesabınla aç.";return}
 const dinle=(ad,H,sonrasi)=>db.collection(ad).onSnapshot(q=>{const var_=new Set();
  q.docs.forEach(d=>{var_.add(d.id);const v=d.data();if(H===S&&S[d.id]&&S[d.id].zaman>v.zaman)return;H[d.id]={...v,id:d.id}});
  Object.keys(H).forEach(i=>{if(!var_.has(i)&&!H[i].bekle)delete H[i]});sonrasi(q)},()=>uyar("Kayıtlar okunamadı, sayfayı yenile."));
 dinle("isler",isler,()=>{yuklendi=true;clearTimeout(gec);yazPano()});
 const yenile=()=>{pano.querySelectorAll(".secili").forEach(e=>{if(!verildi(e.dataset.id))e.classList.remove("secili")});Object.keys(S).forEach(ciz);say();cubuk()};
 dinle("secimler",S,yenile);dinle("cevaplar",C,yenile);
 db.doc("ayar/site").onSnapshot(d=>{ayar=d.exists?d.data():{};yenile()},()=>{});
 try{const c=await claude.use("comments");if(c&&await c.canSendToClaude()==="available"){yorum=c;yenile()}}catch(e){}
})();
}
