// Seçme, silme, silinenler ve Referanslar. index.html'deki ana betikten sonra yüklenir, onun adlarını Medya üzerinden kullanır.
{
const{$,el,duz,kapla,boy,TARIH,BOLUM,PROJE,ANA,N,satir,oku,poz,yenile}=Medya;
const bekle=n=>new Promise(k=>setTimeout(k,n));
const ozetle=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of s){const n=c.codePointAt(0);a=Math.imul(a^n,2654435761);b=Math.imul(b^n,1597334677)}
  a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const simdi=()=>new Date().toISOString(),blob=id=>/^[\w-]{8,80}$/.test(id||'')?'/_blob/'+id:'';
const BEN='Benim tarzım',ANAAD=PROJE.get(ANA)||'',BOLUMLER=DIZ.map(k=>BOLUM[k]),NE=dizi1(AYAR.neIcin).map(adi).filter(Boolean).length?dizi1(AYAR.neIcin).map(adi).filter(Boolean):['Kapak','Story','Reels','Video','Fotoğraf','Müzik','Logo','Reklam'],DIL=['Görsel','Metin','İçerik','Kurgu','Ses'];
let db=null,depo=null,R=[],C=[],hazir={},secim=false,secili=new Set,kimeF='',dilF='',neF='';const neE=new Set,ozel=new Set;
const yaz1=(k,v)=>{try{localStorage.setItem('medya-'+k,v)}catch{}},al1=k=>{try{return localStorage.getItem('medya-'+k)||''}catch{return''}};
// klasörden gelen ve gizlenen dosyalar: yol -> silinirkenki boyut
let gizliYol=new Map;try{gizliYol=new Map(JSON.parse(al1('gizli')||'[]'))}catch{}
const anahtar=x=>x.ref?'r:'+x.id:x.cop?'c:'+x.id:x.db?'m:'+x.db:'k:'+N(x.p);
const bul=k=>k[0]==='r'?R.find(r=>'r:'+r.id===k):k[0]==='c'?C.find(c=>'c:'+c.id===k):Medya.hepsi().find(x=>anahtar(x)===k);
async function dene(f){for(let d=0;;d++)try{return await f()}catch(e){if(d>3||!['resource_exhausted','unavailable','rate_limited','store_unavailable'].includes(e&&e.code))throw e;await bekle(900*(d+1)+Math.random()*400)}}
// ---- kısa bilgi satırı
let zt;function haber(t,ad,is){const h=$('haber');h.textContent='';h.append(el('span','',t));
  if(ad){const b=el('button','',ad);b.onclick=()=>{h.hidden=true;is()};h.append(b)}
  (document.querySelector('dialog[open]')||document.body).append(h);h.hidden=false;clearTimeout(zt);zt=setTimeout(()=>h.hidden=true,ad?9000:5000)}
for(const d of['bak','rb','pn'])$(d).addEventListener('close',()=>document.body.append($('haber')));
const neden=e=>({quota_exceeded:'Depo dolu. Silinenler bölümünden kalıcı silerek yer aç.',quota_or_state:'Depo dolu. Silinenler bölümünden kalıcı silerek yer aç.',too_large:'Dosya 32 MB sınırını aşıyor.',invalid_argument:'Buna izin yok.',not_granted:'Buna izin yok.'}[e&&e.code]||'Bağlantı kurulamadı, yeniden dene.');
let mesgul=false;
async function topluca(L,etiket,f){
  if(mesgul)return{ok:[],hata:null};mesgul=true;cubuk();let i=0,n=0,hata=null;const ok=[],is=async()=>{while(i<L.length){const x=L[i++];try{const s=await f(x);if(s!==false)ok.push(x)}catch(e){hata=e}$('cYazi').textContent=`${etiket} ${++n} / ${L.length}`}};
  await Promise.all([is(),is(),is()]);mesgul=false;return{ok,hata}}
// ---- seçme
function secAc(v){secim=v;secili.clear();document.body.classList.toggle('secim',v);$('sec').textContent=v?'Vazgeç':'Seç';$('sec').setAttribute('aria-pressed',v);isaretler();cubuk()}
function isaretler(){for(const k of document.querySelectorAll('#liste [data-k]')){const v=secili.has(k.dataset.k);if(secim)k.setAttribute('aria-pressed',v);else k.removeAttribute('aria-pressed')}}
let onay=0;
function cubuk(){const n=secili.size,g=Medya.gorunum();$('cubuk').hidden=!secim;$('cYazi').textContent=n?n+' seçili':'Dosyalara dokun';
  const L=g==='silinenler'?[['Geri al',()=>geriAl(secilenler())],['Kalıcı sil',kaliciSor]]:g==='referanslar'?[['Taşı',()=>refTasi(secilenler())],['Sil',()=>sil(secilenler())]]:[['Taşı',()=>tasi(secilenler())],['Durum',()=>durumSec(secilenler())],Medya.yayinda()?['Yayından çıkar',()=>yayinCikar(secilenler())]:['Yayınlandı',()=>yayinla(secilenler())],['Referansa ekle',()=>aktar(secilenler())],['İndir',()=>indirHepsi(secilenler())],['Adları kopyala',()=>adKopya(secilenler())],['Sil',()=>sil(secilenler())]];
  const B=$('cDug');B.textContent='';onay=0;for(const[t,f]of L){const b=el('button',/[Ss]il/.test(t)?'kir':'',t);b.disabled=!n||mesgul;b.onclick=f;B.append(b)}}
const secilenler=()=>[...secili].map(bul).filter(Boolean);
$('sec').onclick=()=>secAc(!secim);
addEventListener('keydown',e=>{if(e.key==='Escape'&&secim&&!document.querySelector('dialog[open]'))secAc(false)});
// karolara dokunma: seçim açıkken dosya açılmaz, işaretlenir
let sonK='';
$('liste').addEventListener('click',e=>{if(!secim)return;const k=e.target.closest('[data-k]'),h=e.target.closest('.hepsi');
  if(h){e.preventDefault();e.stopPropagation();const A=[...h.closest('.is,.gun,.rlar').querySelectorAll('[data-k]')].map(x=>x.dataset.k),t=A.every(x=>secili.has(x));A.forEach(x=>t?secili.delete(x):secili.add(x));isaretler();cubuk();return}
  if(!k)return;e.preventDefault();e.stopPropagation();const a=k.dataset.k,v=!secili.has(a);
  if(e.shiftKey&&sonK){const A=[...document.querySelectorAll('#liste [data-k]')].map(x=>x.dataset.k),i=A.indexOf(sonK),j=A.indexOf(a);if(i>=0)for(const x of A.slice(Math.min(i,j),Math.max(i,j)+1))v?secili.add(x):secili.delete(x)}
  v?secili.add(a):secili.delete(a);sonK=a;isaretler();cubuk()},true);
// ---- silme: kayıt "cop" koleksiyonuna taşınır, geri alınabilir
const copKaydi=x=>x.ref?['r-'+x.id,{nereden:'referans',kimlik:x.id,veri:x.v}]:x.db?['m-'+x.db,{nereden:'medya',kimlik:x.db,veri:x.v}]:['k-'+ozetle(N(x.p)),{nereden:'klasor',yol:N(x.p),b:x.b||0}];
async function sil(L){if(!L.length||!db)return;const K=[];
  const{ok,hata}=await topluca(L,'Siliniyor',async x=>{const[id,v]=copKaydi(x);await dene(()=>db.doc('cop/'+id).set({...v,tarih:simdi()}));K.push(id);
    if(x.ref)await dene(()=>db.doc('referans/'+x.id).delete());else if(x.db)await dene(()=>db.doc('medya/'+x.db).delete())});
  if(secim)secAc(false);
  if(hata)haber(`${ok.length} silindi, ${L.length-ok.length} silinemedi. ${neden(hata)}`);
  else haber(ok.length===1?'Silindi.':ok.length+' dosya silindi.','Geri al',()=>geriAl(C.filter(c=>K.includes(c.id))));
  return ok.length}
async function geriAl(L){if(!L.length)return;const{ok,hata}=await topluca(L,'Geri alınıyor',async c=>{
    if(c.v.nereden!=='klasor')await dene(()=>db.doc((c.v.nereden==='referans'?'referans/':'medya/')+c.v.kimlik).set(JSON.parse(JSON.stringify(c.v.veri))));
    await dene(()=>db.doc('cop/'+c.id).delete())});
  if(secim)secAc(false);haber(hata?`${ok.length} geri alındı, ${L.length-ok.length} alınamadı. ${neden(hata)}`:ok.length+' dosya geri alındı.')}
function kaliciSor(e){const b=e.currentTarget;if(!onay){onay=1;b.textContent='Geri alınamaz, eminim';return}kalici(secilenler())}
async function kalici(L){
  const K=L.filter(c=>c.v.nereden==='klasor').length,S=L.filter(c=>c.v.nereden!=='klasor');
  if(!depo||!['medya','referans','cop'].every(k=>hazir[k]))return haber('Kayıtlar henüz tam yüklenmedi, birazdan yeniden dene.');
  const biten=new Set,dosyalar=v=>[v&&v.dosya,v&&v.kapak].filter(Boolean);
  // başka bir kaydın kullandığı dosya silinmez. Sırayla işlenir ki iki kayıt aynı dosyayı paylaşıyorsa sonuncusu silsin
  let kilit=Promise.resolve();
  const{ok,hata}=await topluca(S,'Kalıcı siliniyor',c=>kilit=kilit.catch(()=>{}).then(async()=>{
    const baska=new Set([...Medya.ham().map(a=>a[1]),...R.map(r=>r.v),...C.filter(o=>o!==c&&!biten.has(o.id)).map(o=>o.v.veri)].flatMap(dosyalar));
    for(const id of new Set(dosyalar(c.v.veri)))if(!baska.has(id))await dene(()=>depo.delete(id));
    await dene(()=>db.doc('cop/'+c.id).delete());biten.add(c.id)}));
  secAc(false);olc();
  haber([ok.length?ok.length+' dosya kalıcı silindi.':'',K?K+' dosya proje klasöründe durduğu için yalnız gizli kalıyor.':'',hata?neden(hata):''].filter(Boolean).join(' '))}
// ---- taşıma, durum, yayın: hepsi geri alınabilir
let pYap=null;
function panel(ad,L,tamam,kur,yap){$('pAd').textContent=ad;$('pAlt').textContent=L.length===1?(L[0].ref?L[0].baslik||L[0].pl||'':L[0].i+', '+L[0].ad):L.length+' dosya';$('pUy').textContent='';$('pG').textContent='';$('pTm').textContent=tamam;$('pTm').hidden=!tamam;pYap=yap;kur($('pG'));$('pn').showModal()}
$('pF').onsubmit=e=>{e.preventDefault();const u=pYap();if(u)$('pUy').textContent=u;else $('pn').close()};$('pVaz').onclick=()=>$('pn').close();
const alan=(g,ad,e)=>{const l=el('label','',ad);l.append(e);g.append(l);return e};
// değeri değişmeyebilen ya da elle yazılabilen seçim kutusu
function kutu(g,ad,yeniAd){const s=el('select'),y=el('input');y.hidden=true;y.placeholder=yeniAd;y.maxLength=80;y.setAttribute('aria-label',yeniAd);alan(g,ad,s).after(y);
  const o={s,doldur(L){const v=s.value;s.textContent='';s.append(new Option('Değişmesin',''));for(const k of L)s.append(new Option(k,k));s.append(new Option(yeniAd,'+'));s.value=v;if(s.selectedIndex<0)s.value='';y.hidden=s.value!=='+'},al:()=>s.value==='+'?y.value.trim().slice(0,80):s.value,degis:()=>{}};
  s.onchange=()=>{y.hidden=s.value!=='+';if(!y.hidden)y.focus();o.degis()};return o}
const duzKimlik=x=>'k-'+ozetle(N(x.p)),kopya=v=>JSON.parse(JSON.stringify(v));
// her dosyaya f uygulanır; f geri alma işini döndürür
async function uygula(L,etiket,bitti,f){if(!L.length||!db)return;const G=[];const{ok,hata}=await topluca(L,etiket,async x=>{const g=await f(x);if(!g)return false;G.push(g)});
  if(secim)secAc(false);
  if($('bak').open)setTimeout(()=>{const{L:A,i}=poz(),x=A[i];if(!x||!$('bak').open||x.y)return;const t=bul(anahtar(x));if(t){A[i]=t;Medya.bilgi(t)}},400);
  haber(hata?`${ok.length} tamam, ${L.length-ok.length} olmadı. ${neden(hata)}`:ok.length?(ok.length>1?ok.length+' dosya: ':'')+bitti:'Değişen bir şey yok.',G.length?'Geri al':'',async()=>{const r=await topluca(G,'Geri alınıyor',g=>g());haber(r.hata?neden(r.hata):'Geri alındı.')});return ok.length}
async function degistir(x,p){
  if(x.db){const e=kopya(x.v);await dene(()=>db.doc('medya/'+x.db).update(p));return()=>dene(()=>db.doc('medya/'+x.db).set(e))}
  const d=db.doc('duzen/'+duzKimlik(x)),e=Medya.duzen(N(x.p)),v={...(e?kopya(e):{}),yol:N(x.p),...p,tarih:simdi()};if(p.proje&&!v.bolum)v.bolum=BOLUM[x.s];
  await dene(()=>d.set(v));return()=>dene(()=>e?d.set(kopya(e)):d.delete())}
function tasi(L){if(!L.length)return;let P,B,I;const dl=el('datalist');dl.id='pIs';
  const jler=()=>{const p=P.al();if(p){const j=[...PROJE].find(a=>duz(a[1])===duz(p));return j?[j[0]]:[]}return[...new Set(L.map(x=>x.j))]};
  const yenidoldur=()=>{const J=jler(),H=Medya.hepsi().filter(x=>!x.yok&&J.includes(x.j));B.doldur([...new Set([...(J.includes(ANA)?BOLUMLER:[]),...H.map(x=>BOLUM[x.s])])]);
    dl.textContent='';for(const k of new Set(H.map(x=>x.i)))dl.append(new Option(k,k))};
  panel('Taşı',L,'Taşı',g=>{P=kutu(g,'Proje','Yeni proje');P.doldur([...PROJE.values()]);B=kutu(g,'Bölüm: marka, iş ya da konu','Yeni bölüm');P.degis=yenidoldur;
    I=alan(g,'İş',el('input'));I.placeholder='Değişmesin';I.setAttribute('list','pIs');I.maxLength=80;g.append(dl);yenidoldur()},
  ()=>{const p={},a=P.al(),b=B.al(),i=I.value.trim();if(P.s.value==='+'&&!a||B.s.value==='+'&&!b)return'Yeni adı yaz.';
    if(a)p.proje=[...PROJE.values()].find(k=>duz(k)===duz(a))||a;if(b)p.bolum=b;if(i)p.is=i;if(!Object.keys(p).length)return'Nereye taşınacağını seç.';
    uygula(L,'Taşınıyor','taşındı.',x=>degistir(x,p))})}
function durumSec(L){if(!L.length)return;panel('Durum',L,'',g=>{const c=el('div','cips');for(const t of['Yüklemeye hazır','Onaylı','Düzeltilecek','Seçilmedi',''])
    {const b=el('button','',t||'Durumu kaldır');b.type='button';if(L.every(x=>(x.et||'')===t))b.setAttribute('aria-pressed',true);b.onclick=()=>{$('pn').close();uygula(L,'İşleniyor',t?t+' yapıldı.':'durumu kaldırıldı.',x=>degistir(x,{durum:t}))};c.append(b)}g.append(c)},()=>'')}
const YER=dizi1(AYAR.yerler).map(adi).filter(Boolean).length?dizi1(AYAR.yerler).map(adi).filter(Boolean):['Instagram','Instagram story','TikTok','YouTube','YouTube Shorts','Facebook','X'],yayKaydi=x=>Medya.yayin().find(([,v])=>x.db?v.medya===x.db:v.yol&&N(v.yol)===N(x.p));
function yayinla(L){if(!L.length)return;const S=new Set;let T,K=null;const g2=new Date,bugun=[g2.getFullYear(),g2.getMonth()+1,g2.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
  panel('Yayınlandı',L,'Kaydet',g=>{g.append(el('span','et2','Nerede?'));const c=el('div','cips ne');g.append(c);
    neCiz(c,S,()=>{},()=>[...new Set([...YER,...Medya.yayin().flatMap(([,v])=>(Array.isArray(v.yerler)?v.yerler:[]).map(y=>y.yer))])],()=>{},'Örneğin X');
    T=alan(g,'Hangi gün?',el('input'));T.type='date';T.value=bugun;T.max=bugun;if(L.length===1){K=alan(g,'Bağlantısı, istersen',el('input'));K.type='text';K.inputMode='url'}},
  ()=>{if(!S.size)return'Nerede yayınlandığını seç.';let u=null;if(K&&K.value.trim()&&!(u=adresi(K.value.trim())))return'Bağlantı https ile başlamalı.';if(u&&S.size>1)return'Bağlantı yazınca tek yer seç.';
    const Y=[...S].map(yer=>({yer,...(T.value?{tarih:T.value}:{}),...(u?{link:String(u)}:{})}));
    uygula(L,'Kaydediliyor','Yayınlananlar\'a eklendi.',async x=>{const r=yayKaydi(x),id=r?r[0]:x.db?'m-'+x.db:duzKimlik(x),e=r&&kopya(r[1]),v=e?kopya(e):x.db?{medya:x.db}:{yol:N(x.p)},d=db.doc('yayin/'+id);
      const var1=Array.isArray(v.yerler)?v.yerler:[],ek=Y.filter(y=>!var1.some(o=>o.yer===y.yer&&!y.link&&String(o.tarih||'').slice(0,10)===(y.tarih||'')));if(!ek.length)return null;
      v.yerler=[...var1,...ek];await dene(()=>d.set(v));return()=>dene(()=>e?d.set(e):d.delete())})})}
function yayinCikar(L){return uygula(L,'Çıkarılıyor','yayın kaydı çıkarıldı, dosya duruyor.',async x=>{const r=yayKaydi(x);if(!r)return null;const d=db.doc('yayin/'+r[0]),e=kopya(r[1]);await dene(()=>d.delete());return()=>dene(()=>d.set(e))})}
async function indirHepsi(L){let dur=false,kilit=Promise.resolve();const{ok,hata}=await topluca(L,'İndiriliyor',x=>kilit=kilit.catch(()=>{}).then(async()=>{if(dur)return false;try{await Medya.indir(x)}catch(e){if(e&&e.code==='declined'){dur=true;return false}throw e}}));
  if(secim)secAc(false);haber(ok.length+' dosya indirildi.'+(hata?` ${L.length-ok.length} tanesi inmedi.`:''))}
async function adKopya(L){try{await navigator.clipboard.writeText(L.map(x=>x.db?[PROJE.get(x.j),BOLUM[x.s],x.i,x.ad].join(' / ')+(x.asil?' ('+x.asil+')':''):N(x.p)).join('\n'));secAc(false);haber(L.length+' dosyanın adı kopyalandı. Sohbete yapıştırıp ne istediğini yazabilirsin.')}catch{haber('Kopyalanamadı.')}}
function refTasi(L){if(!L.length)return;let P,s;const S=new Set;panel('Taşı',L,'Taşı',g=>{P=kutu(g,'Kimin için','Yeni firma ya da kişi');P.doldur(kimeler());s=el('select');s.append(new Option('Değişmesin',''));for(const k of BOLUMLER)s.append(new Option(k,k));alan(g,'Hangi bölüm',s);
    g.append(el('span','et2','Ne için? Seçtiklerin eklenir'));const c=el('div','cips ne');g.append(c);neCiz(c,S,()=>{})},
  ()=>{const a=P.al();if(P.s.value==='+'&&!a)return'Yeni adı yaz.';if(!a&&!s.value&&!S.size)return'Neyin değişeceğini seç.';
    uygula(L,'Taşınıyor','taşındı.',async x=>{const e=kopya(x.v),d=db.doc('referans/'+x.id),p={};if(a)p.kime=a;if(s.value)p.sarki=s.value;if(S.size)p.ne=[...new Set([...x.ne,...S])];await dene(()=>d.update(p));return()=>dene(()=>d.set(e))})})}
// ---- Medya'dan Referanslar'a aktarma
const kimeden=x=>MUSTERI.has(x.j)?BOLUM[x.s]:BEN;
async function kare(u){const v=el('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=u;
  try{await Promise.race([new Promise((k,r)=>{v.onloadeddata=()=>{v.currentTime=Math.min(1,(v.duration||2)/2)};v.onseeked=k;v.onerror=r}),bekle(9000).then(()=>{throw 0})]);
    const o=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight)),c=el('canvas');c.width=v.videoWidth*o;c.height=v.videoHeight*o;c.getContext('2d').drawImage(v,0,0,c.width,c.height);
    const b=await new Promise(k=>c.toBlob(k,'image/jpeg',.85));return{b,sure:Math.round(v.duration*10)/10||0}}catch{return{b:null,sure:0}}finally{v.removeAttribute('src');v.load()}}
async function aktar(L){if(!L.length||!db)return;let vardi=0;
  const{ok,hata}=await topluca(L,'Aktarılıyor',async x=>{const id=x.db?'m-'+x.db:'k-'+ozetle(N(x.p));if(R.some(r=>r.id===id)){vardi++;return false}
    const v={tur:{v:'video',i:'görsel',a:'ses'}[x.k],baslik:[BOLUM[x.s],x.i,x.ad].join(', '),kime:kimeden(x),sev:true,dil:[],neden:'',tarih:simdi(),kaynak:x.db?'medya/'+x.db:'klasör: '+N(x.p)};
    if(x.db){v.dosya=x.v.dosya;if(x.v.kapak)v.kapak=x.v.kapak}
    else{v.yol=N(x.p);if(x.f)v.medyaYolu='m/'+x.f;
      // dosyanın kendisi başka projenin klasöründe: Claude da görebilsin diye görselin ya da videodan bir karenin kopyası konur
      if(depo)try{let b=null;if(x.k==='i'&&x.b<32e6)b=await(await fetch(await oku(x))).blob();else if(x.k==='v'&&x.f)b=(await kare('m/'+x.f)).b;
        if(b)v[x.k==='i'?'dosya':'kapak']=(await dene(()=>depo.upload(b))).id}catch{}}
    await dene(()=>db.doc('referans/'+id).set(v))});
  if(secim)secAc(false);
  haber([ok.length?ok.length+' iş Referanslar\'a eklendi.':'',vardi?vardi+' tanesi zaten oradaydı.':'',hata?neden(hata):''].filter(Boolean).join(' '),ok.length?'Aç':'',()=>{$('bak').close();Medya.git('referanslar')})}
// ---- hızlı ekleme
const URLR=/(?:https?:\/\/|www\.)[^\s<>"']+/gi;
function platform(u){const h=u.hostname.replace(/^(www|m|mobile)\./,''),p=u.pathname;
  if(/(^|\.)youtube\.com$|^youtu\.be$/.test(h))return/^\/shorts\//.test(p)?'YouTube Shorts':'YouTube';
  if(/^(x|twitter)\.com$/.test(h))return'X';
  if(/(^|\.)instagram\.com$/.test(h))return/\/reels?\//.test(p)?'Instagram Reels':/^\/stories\//.test(p)?'Instagram story':/\/p\//.test(p)?'Instagram gönderisi':'Instagram';
  for(const[r,a]of[[/tiktok\.com$/,'TikTok'],[/pinterest\.|^pin\.it$/,'Pinterest'],[/spotify\.com$/,'Spotify'],[/vimeo\.com$/,'Vimeo'],[/linkedin\.com$/,'LinkedIn'],[/behance\.net$/,'Behance'],[/threads\.(net|com)$/,'Threads'],[/facebook\.com$/,'Facebook']])if(r.test(h))return a;
  return h}
function adresi(s){try{const u=new URL(s.replace(/[),.;!]+$/,'').replace(/^www\./i,'https://www.').replace(/^http:/i,'https:'));return u.protocol==='https:'?u:null}catch{return null}}
const soyle=t=>$('rDurum').textContent=t;
let sevE=true;
const kimE=()=>$('rKime').value==='+'?$('rYeni').value.trim()||BEN:$('rKime').value||BEN;
const temel=()=>({kime:kimE(),ne:[...neE],sarki:kimE()===ANAAD?$('rSarki').value:'',sev:sevE,dil:[],neden:'',tarih:simdi()});
async function metinEkle(){const t=$('rMetin').value.trim();if(!t)return $('rMetin').focus();if(!db)return soyle('Kayıt yeri henüz açılmadı, birazdan yeniden dene.');
  const U=[...new Set((t.match(URLR)||[]).map(adresi).filter(Boolean).map(String))],kalan=t.replace(URLR,' ').replace(/\s+/g,' ').trim();$('rEkle').disabled=true;
  try{if(U.length){for(const s of U)await dene(()=>db.collection('referans').add({...temel(),tur:'bağlantı',link:s,platform:platform(new URL(s)),neden:kalan}))}
    else await dene(()=>db.collection('referans').add({...temel(),tur:'metin',metin:t.slice(0,60000)}));
    $('rMetin').value='';yaz1('taslak','');sevSifir();const P=U.map(s=>platform(new URL(s)));
    soyle((U.length>1?U.length+' bağlantı eklendi.':U.length?P[0]+' bağlantısı eklendi.':'Metin eklendi.')+(P.includes('Instagram story')?' Story bir günde kaybolur, ekran kaydını da yükle.':P.some(p=>/^(Instagram|X$|TikTok)/.test(p))?' Karta dokunup ekran görüntüsünü de eklersen içeriğini kesin görürüm.':''));
  }catch(e){soyle('Eklenemedi. '+neden(e))}$('rEkle').disabled=false}
const UZ={mp4:'video/mp4',m4v:'video/mp4',webm:'video/webm',pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml'};
async function kucult(f){const b=await createImageBitmap(f),o=Math.min(1,3000/Math.max(b.width,b.height)),c=el('canvas');c.width=b.width*o;c.height=b.height*o;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);return new Promise((k,r)=>c.toBlob(x=>x?k(x):r(0),'image/jpeg',.9))}
async function gorselHazirla(f){const uz=f.name.split('.').pop().toLowerCase(),t=UZ[uz]||f.type;
  if(/^image\/(png|jpeg|gif|webp|svg\+xml)$/.test(t)&&f.size<=(t==='image/svg+xml'?2:32)*1048576)return[f,t];
  try{return[await kucult(f),'image/jpeg']}catch{throw{soz:'bu görsel türü açılamadı, jpg ya da png olarak kaydet'}}}
async function dosyaEkle(f){const uz=f.name.split('.').pop().toLowerCase(),t=UZ[uz]||f.type,ad=f.name.replace(/\.\w+$/,'');
  if(/^text\/|^$/.test(f.type)&&/^(txt|md|srt)$/.test(uz)){await dene(async()=>db.collection('referans').add({...temel(),tur:'metin',baslik:ad,metin:(await f.text()).slice(0,60000)}));return}
  if(/^audio\//.test(f.type))throw{soz:'ses dosyası buraya yüklenemiyor, bağlantısını yapıştır ya da mp4 yap'};
  if(uz==='mov'||t==='video/quicktime')throw{soz:'MOV kabul edilmiyor, mp4 olarak kaydet'};
  let g=f,tip=t,tur='görsel',kap=null,sure=0;
  if(/^video\/(mp4|webm)$/.test(t)||t==='application/pdf'){if(f.size>32*1048576)throw{soz:`${boy(f.size)}, sınır 32 MB`};
    if(t==='application/pdf')tur='belge';else{tur='video';const u=URL.createObjectURL(f),k=await kare(u);URL.revokeObjectURL(u);kap=k.b;sure=k.sure}}
  else if(/^image\//.test(t)||/^(heic|heif|avif|bmp|tiff?)$/.test(uz))[g,tip]=await gorselHazirla(f);
  else throw{soz:'bu dosya türü desteklenmiyor'};
  const y=await dene(()=>depo.upload(g,{type:tip})),v={...temel(),tur,baslik:ad,dosya:y.id,boyut:y.sizeBytes};if(sure)v.sure=sure;
  if(kap)try{v.kapak=(await dene(()=>depo.upload(kap))).id}catch{}
  try{await dene(()=>db.collection('referans').add(v))}catch(e){for(const id of[v.dosya,v.kapak])if(id)depo.delete(id).catch(()=>{});throw e}}
let yukleniyor=false;
async function dosyalar(F){F=[...F];if(!F.length)return;if(yukleniyor)return soyle('Önceki yükleme bitsin, sonra yeniden seç.');
  if(!db||!depo)return soyle('Dosya yükleme bu görünümde kapalı. Medya\'yı kendi sayfasında aç.');
  yukleniyor=true;let n=0;const H=[];for(const f of F){soyle(`Yükleniyor ${++n} / ${F.length}: ${f.name}`);try{await dosyaEkle(f)}catch(e){H.push(f.name+': '+(e&&e.soz||neden(e)))}}
  yukleniyor=false;sevSifir();soyle([F.length-H.length?F.length-H.length+' dosya eklendi.':'',...H].filter(Boolean).join(' '))}
$('ekle').onsubmit=e=>{e.preventDefault();metinEkle()};
$('rMetin').value=al1('taslak');$('rMetin').oninput=()=>yaz1('taslak',$('rMetin').value);
$('rMetin').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&/^\s*(https?:|www\.)\S+\s*$/i.test(e.target.value)){e.preventDefault();metinEkle()}};
$('rDosya').onclick=()=>$('rGir').click();$('rGir').onchange=e=>{dosyalar(e.target.files);e.target.value=''};
$('rKime').onchange=()=>{const y=$('rKime').value==='+';$('rYeni').hidden=!y;if(y)$('rYeni').focus();sarkiAc()};
for(const b of $('rSevE').children)b.onclick=()=>{sevE=b.value==='1';for(const o of $('rSevE').children)o.setAttribute('aria-pressed',o===b)};
function sevSifir(){$('rSevE').children[0].click()}
const refte=()=>Medya.gorunum()==='referanslar';
addEventListener('paste',e=>{const F=e.clipboardData&&e.clipboardData.files;if(refte()&&F&&F.length&&!$('rb').open){e.preventDefault();dosyalar(F)}});
addEventListener('dragover',e=>{if(refte()&&e.dataTransfer.types.includes('Files')){e.preventDefault();$('ekle').classList.add('ust')}});
addEventListener('dragleave',e=>{if(!e.relatedTarget)$('ekle').classList.remove('ust')});
addEventListener('drop',e=>{if(!refte()||!e.dataTransfer.files.length)return;e.preventDefault();$('ekle').classList.remove('ust');dosyalar(e.dataTransfer.files)});
// ---- Referanslar görünümü
// ne için: hazır işler, daha önce yazılanlar ve serbest yazı. Birden çoğu seçilebilir
const neler=()=>[...new Set([...NE,...ozel,...R.flatMap(r=>r.ne)])];
function neCiz(kut,S,degis,liste=neler,yeni=t=>ozel.add(t),ornek='Örneğin sahne ışığı'){if(kut.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')return;kut.textContent='';
  for(const t of new Set([...liste(),...S])){const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed',S.has(t));b.onclick=()=>{S.has(t)?S.delete(t):S.add(t);b.setAttribute('aria-pressed',S.has(t));degis()};kut.append(b)}
  const a=el('button','','Başka bir şey yaz');a.type='button';a.onclick=()=>{const g=el('input');g.placeholder=ornek;g.setAttribute('aria-label','Kendin yaz');g.maxLength=60;let bitti=false;
    const al=v=>{if(bitti)return;bitti=true;const t=v.trim();g.remove();if(t){const e=liste().find(o=>duz(o)===duz(t))||t;yeni(e);S.add(e);degis()}neCiz(kut,S,degis,liste,yeni,ornek)};
    g.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();al(g.value)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();al('')}};g.onblur=()=>al(g.value);a.replaceWith(g);g.focus()};
  kut.append(a)}
function sarkiDoldur(s,v){s.textContent='';s.append(new Option('Bölüm fark etmez',''));for(const k of new Set([...BOLUMLER,...(v?[v]:[])]))s.append(new Option(k,k));s.value=v}
const sarkiAc=()=>$('rSarki').hidden=!BOLUMLER.length||$('rKime').value!==ANAAD;
function neSuz(){const L=[...new Set(R.flatMap(r=>r.ne))];if(neF&&!L.includes(neF))neF='';const s=$('neF');s.textContent='';s.append(new Option('Ne için: hepsi',''));for(const k of L)s.append(new Option(k,k));s.value=neF;s.hidden=!refte()||!L.length}
$('neF').onchange=e=>{neF=e.target.value;yenile()};
const kimeler=()=>[...new Set([BEN,...PROJE.values(),...Medya.hepsi().filter(x=>x.db&&x.j!==ANA).map(x=>BOLUM[x.s]),...R.map(r=>r.kime)])];
function kimeDoldur(s,v){s.textContent='';for(const k of kimeler())s.append(new Option(k,k));s.append(new Option('Yeni firma ya da kişi','+'));s.value=v;if(s.selectedIndex<0)s.value=BEN}
const klasorden=r=>r.v.yol?Medya.hepsi().find(x=>!x.db&&N(x.p)===r.v.yol):null;
function refOku(id,v){const m=k=>typeof v[k]==='string'?v[k]:'';let u=null;if(m('link'))u=adresi(m('link'));
  return{ref:1,id,v,tur:m('tur'),kime:m('kime')||BEN,sarki:m('sarki'),ne:Array.isArray(v.ne)?v.ne.filter(d=>typeof d==='string'&&d.trim()).map(d=>d.slice(0,60)):[],sev:v.sev!==false,dil:Array.isArray(v.dil)?v.dil.filter(d=>DIL.includes(d)):[],neden:m('neden'),metin:m('metin'),u,pl:m('platform')||(u?platform(u):''),
    baslik:m('baslik'),cikarim:m('cikarim'),dosya:blob(v.dosya),kapak:blob(v.kapak),d:Date.parse(v.tarih)||0,t:+v.sure||0}}
function refResim(k,r){const x=!r.kapak&&!(r.dosya&&r.tur==='görsel')&&klasorden(r),u=r.kapak||(r.tur==='görsel'?r.dosya:'');
  if(u){const m=new Image;m.alt='';m.loading='lazy';m.src=u;k.append(m)}else if(x&&x.k!=='a')kapla(k,x,false);
  else if(r.tur==='video'&&r.dosya){const m=el('video');m.muted=true;m.playsInline=true;m.preload='metadata';m.tabIndex=-1;m.src=r.dosya+'#t=0.5';k.append(m)}
  else k.append(r.tur==='metin'?el('q','',r.metin.slice(0,220)):el('b','bas',r.pl||{belge:'PDF',ses:'Ses'}[r.tur]||'Dosya'));
  if(r.tur==='bağlantı'&&u)k.append(el('span','oyn duzet',r.pl));else if(r.tur==='video'&&!k.querySelector('.oyn'))k.append(el('span','oyn',r.t?Math.floor(r.t/60)+':'+String(Math.round(r.t%60)).padStart(2,'0'):'Video'))}
function refKart(r,tikla){const d=el('div'),k=el('button','kare');k.dataset.k=anahtar(r);refResim(k,r);const ad=r.baslik||(r.u?r.pl+(r.u.pathname.length>1?' '+r.u.pathname.slice(0,28):''):r.metin.slice(0,40));
  k.setAttribute('aria-label',(ad||'Referans')+' aç');k.onclick=tikla;const y=el('div','yazi'),s=el('small');y.append(el('b','',r.neden||ad));
  if(!r.neden)y.append(el('small','et','Nedenini yaz'));if(!r.sev)s.append(el('span','et','Beğenmedim'),' · ');s.append([r.kime,r.sarki,...r.ne,...r.dil].filter(Boolean).join(' · '));y.append(s);d.append(k,y);return d}
function cizRef(M){
  const q=duz($('ara').value.trim()).split(/\s+/).filter(Boolean),L=R.filter(r=>(!kimeF||r.kime===kimeF)&&(!dilF||r.dil.includes(dilF))&&(!neF||r.ne.includes(neF))&&q.every(w=>duz([r.baslik,r.neden,r.metin,r.pl,r.kime,r.sarki,...r.ne,r.cikarim,r.u||'',...r.dil,r.sev?'beğendim':'beğenmedim'].join(' ')).includes(w))).sort((a,b)=>b.d-a.d);
  const n=R.filter(r=>!r.neden).length;$('ozet').textContent=hazir.referans||R.length?`${R.length} referans`+(n?`, ${n} tanesinin nedeni yazılmamış`:''):'Yükleniyor';
  if(!L.length)return M.append(el('p','bos',R.length?'Bu seçime uyan referans yok.':'Beğendiğin bir bağlantıyı yapıştır ya da ekran görüntüsü yükle. Kendi işlerini aktarmak için Medya\'da Seç\'e bas.'));
  const S=el('div','rlar'),E=el('div','eski genis');const h=el('button','hepsi','Hepsini seç');S.append(h);L.forEach(r=>E.append(refKart(r,()=>refAc(r.id))));S.append(E);M.append(S)}
// ---- Silinenler görünümü
let olcum='';
async function olc(){if(!depo)return;try{const{usage:u}=await depo.list();olcum=`Depo: ${boy(u.bytes)} / ${boy(u.maxBytes)}`}catch{olcum=''}if(Medya.gorunum()==='silinenler')yenile()}
function cizCop(M){
  $('ozet').textContent=[`${C.length} silinmiş dosya`,olcum].filter(Boolean).join('. ');
  if(!C.length)return M.append(el('p','bos','Silinen dosya yok.'));
  M.append(el('p','bos kisa','Seç\'e basıp geri alabilir ya da kalıcı silebilirsin. Depoda yer yalnız kalıcı silince açılır. Proje klasöründen gelen dosyalar burada gizlenir, asılları klasörde kalır.'));
  const S=el('div','rlar'),E=el('div','eski genis');S.append(el('button','hepsi','Hepsini seç'));
  for(const c of[...C].sort((a,b)=>b.d-a.d)){const v=c.v,sec=()=>{secAc(true);secili.add('c:'+c.id);isaretler();cubuk()};let d;
    if(v.nereden==='referans')d=refKart(refOku(c.id,v.veri||{}),sec);
    else{const x=v.nereden==='klasor'?Medya.hepsi().find(o=>!o.db&&N(o.p)===v.yol):satir(c.id,v.veri||{},true);d=el('div');const k=el('button','kare');
      if(x&&x.k!=='a')kapla(k,x,false);else k.append(el('b','bas',x?'Ses':'Dosya'));k.onclick=sec;const y=el('div','yazi');y.append(el('b','',x?x.i+', '+x.ad:v.yol||'Dosya'),el('small','',x?BOLUM[x.s]:''));d.append(k,y)}
    const k=d.querySelector('.kare');k.dataset.k='c:'+c.id;k.setAttribute('aria-label','Seç');d.querySelector('.yazi').append(el('small','',TARIH.format(c.d)+(v.nereden==='klasor'?', klasörde duruyor':'')));E.append(d)}
  S.append(E);M.append(S)}
// ---- tek referans: yazılan her şey kendiliğinden kaydedilir
let rA=null,bek=null,zy,sira=Promise.resolve();
function kaydet(p,hemen){if(!rA)return;bek={id:rA.id,p:{...(bek&&bek.id===rA.id?bek.p:{}),...p}};$('rKay').textContent='Kaydediliyor';clearTimeout(zy);if(hemen)gonder();else zy=setTimeout(gonder,700)}
function gonder(){clearTimeout(zy);if(!bek)return;const{id,p}=bek;bek=null;sira=sira.then(()=>dene(()=>db.doc('referans/'+id).update(p))).then(()=>$('rKay').textContent=bek?'Kaydediliyor':'Kaydedildi',e=>{$('rKay').textContent='Kaydedilemedi. '+neden(e)})}
addEventListener('pagehide',gonder);
function cipler(kut,L,sec,degis){kut.textContent='';for(const[v,t]of L){const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed',sec(v));b.onclick=()=>{degis(v);cipler(kut,L,sec,degis)};kut.append(b)}}
async function refAc(id){const r=R.find(o=>o.id===id);if(!r)return;gonder();rA=r;let sev=r.sev,dil=[...r.dil];const S=$('rS'),x=klasorden(r);S.textContent='';
  $('rAd').textContent=r.baslik||r.pl||'Metin';$('rAlt').textContent=[r.u?String(r.u):'',TARIH.format(r.d)].filter(Boolean).join(' · ');$('rKay').textContent='';
  $('rNeden').value=r.neden;const et=()=>$('rNEt').textContent=sev?'Neden beğendin?':'Neden beğenmedin?';et();
  cipler($('rSev'),[[true,'Beğendim'],[false,'Beğenmedim']],v=>v===sev,v=>{sev=v;et();kaydet({sev},1)});
  cipler($('rDil'),DIL.map(d=>[d,d]),v=>dil.includes(v),v=>{dil=dil.includes(v)?dil.filter(d=>d!==v):[...dil,v];kaydet({dil},1)});
  kimeDoldur($('rK2'),r.kime);const S2=new Set(r.ne);neCiz($('rNe2'),S2,()=>{if(rA===r)kaydet({ne:[...S2]},1)});sarkiDoldur($('rSarki2'),r.sarki);$('rS2Et').hidden=!BOLUMLER.length||r.kime!==ANAAD;$('rYeni2').hidden=true;$('rYeni2').value='';
  $('rCik').textContent=r.cikarim?'Claude\'un çıkardığı: '+r.cikarim:'';$('rCik').hidden=!r.cikarim;
  $('rAc').hidden=!r.u;if(r.u){$('rAc').href=String(r.u);$('rAc').textContent=r.pl+' üzerinde aç'}$('rGor').hidden=r.tur!=='bağlantı'||!depo;$('rGor').textContent=r.kapak?'Ekran görüntüsünü değiştir':'Ekran görüntüsü ekle';
  if(!$('rb').open)$('rb').showModal();$('rb').scrollTop=0;
  if(r.tur==='metin')S.append(el('p','duzyazi',r.metin));
  else if(r.tur==='video'&&(r.dosya||x&&x.f)){const v=el('video');v.controls=true;v.playsInline=true;if(r.kapak)v.poster=r.kapak;v.src=r.dosya||'m/'+x.f;S.append(v)}
  else if(r.tur==='ses'&&x&&x.f){const a=el('audio');a.controls=true;a.src='m/'+x.f;S.append(a)}
  else if(r.tur==='belge'&&r.dosya){const a=el('a','bas','PDF\'i aç');a.href=r.dosya;a.target='_blank';S.append(a)}
  else if(r.kapak||r.dosya||x&&x.k==='i'&&Medya.dosyaVar()){try{const u=r.kapak||r.dosya||await oku(x);if(rA!==r)return;const m=new Image;m.alt=r.baslik;m.src=u;S.append(m)}catch{S.append(el('p','bos','Görsel açılamadı.'))}}
  else S.append(el('b','bas',r.pl||'Dosya'))}
$('rNeden').oninput=e=>kaydet({neden:e.target.value});
$('rK2').onchange=e=>{const y=e.target.value==='+';$('rYeni2').hidden=!y;if(y)$('rYeni2').focus();else kaydet({kime:e.target.value},1);$('rS2Et').hidden=!BOLUMLER.length||e.target.value!==ANAAD};
$('rSarki2').onchange=e=>kaydet({sarki:e.target.value},1);
$('rYeni2').onchange=e=>{const v=e.target.value.trim();if(v)kaydet({kime:v},1)};
$('rGor').onclick=()=>$('rGir2').click();
$('rGir2').onchange=async e=>{const f=e.target.files[0],id=rA&&rA.id,eski=rA&&rA.v.kapak;e.target.value='';if(!f||!id)return;$('rKay').textContent='Yükleniyor';
  try{const[g,t]=await gorselHazirla(f),y=await dene(()=>depo.upload(g,{type:t}));await dene(()=>db.doc('referans/'+id).update({kapak:y.id}));if(eski)depo.delete(eski).catch(()=>{});$('rKay').textContent='Kaydedildi';if(rA&&rA.id===id){const m=new Image;m.alt='';m.src=y.url;$('rS').replaceChildren(m)}}
  catch(e){$('rKay').textContent='Yüklenemedi. '+(e&&e.soz||neden(e))}};
$('rSil').onclick=async()=>{const r=rA;if(!r)return;gonder();await sira;$('rb').close();sil([R.find(o=>o.id===r.id)||r])};
$('rTamam').onclick=()=>$('rb').close();$('rb').addEventListener('close',()=>{gonder();rA=null;$('rS').textContent=''});
// ---- tek dosya görünümündeki düğmeler
$('bSil').onclick=async()=>{const{L,i}=poz(),x=L[i];if(!x)return;$('bSil').disabled=true;const n=await sil([x]);$('bSil').disabled=false;if(!n||!$('bak').open)return;const K=L.filter(o=>o!==x);if(K.length)Medya.ac(K,Math.min(i,K.length-1));else $('bak').close()};
for(const[b,f]of[['bTas',tasi],['bDur',durumSec],['bYay',yayinla]])$(b).onclick=()=>{const{L,i}=poz();f([L[i]])};
$('bRef').onclick=async()=>{const{L,i}=poz();$('bRef').disabled=true;await aktar([L[i]]);$('bRef').disabled=false};
// ---- ana betiğin çağırdıkları
Object.assign(Medya,{
  gizliMi(x){if(x.db)return false;const b=gizliYol.get(N(x.p));return b!=null&&!(x.taze&&b&&x.b!==b)},
  anahtar,isaretler,
  cizEk(g,M){(g==='referanslar'?cizRef:cizCop)(M)},
  gecis(g){if(secim)secAc(false);$('ekle').hidden=g!=='referanslar';neSuz();for(const i of['goster','dizi'])$(i).hidden=!!g;$('copAc').hidden=!!g;if(g==='silinenler')olc()},
  suzgec(g){if(g!=='referanslar')return null;if(document.activeElement!==$('rKime')&&$('rKime').value!=='+'){kimeDoldur($('rKime'),$('rKime').value||BEN);sarkiAc()}if(kimeF&&!kimeler().includes(kimeF))kimeF='';
    return{ust:[['','Hepsi'],...kimeler().map(k=>[k,k])],ustSec:kimeF,ustDegis:v=>kimeF=v,alt:[['','Tümü'],...DIL.map(d=>[d,d])],altSec:dilF,altDegis:v=>dilF=v}},
  async basla(d){db=d;for(const b of['sec','bSil','bRef','bTas','bDur','bYay'])$(b).hidden=false;
    claude.use('assets').then(a=>{depo=a;if(Medya.gorunum()==='silinenler')olc()},()=>{});
    const dinle=(k,f)=>db.collection(k).onSnapshot(q=>{if(!q.metadata.fromCache)hazir[k]=1;f(q.docs.map(o=>[o.id,o.data()]));yenile()},()=>{hazir[k]=0;if(refte())soyle('Kayıtlara ulaşılamıyor, sayfayı yeniden aç.')});
    dinle('referans',D=>{R=D.map(([i,v])=>refOku(i,v));if(document.activeElement!==$('rKime')&&$('rKime').value!=='+')kimeDoldur($('rKime'),$('rKime').value||BEN);sarkiAc();neCiz($('rNe'),neE,()=>{});neSuz()});
    dinle('cop',D=>{C=D.map(([id,v])=>({cop:1,id,v,d:Date.parse(v.tarih)||0}));gizliYol=new Map(C.filter(c=>c.v.nereden==='klasor').map(c=>[c.v.yol,c.v.b||0]));yaz1('gizli',JSON.stringify([...gizliYol]));$('copAc').textContent=C.length?`Silinenler (${C.length})`:'Silinenler'})},
  medyaHazir(){hazir.medya=1}});
$('copAc').onclick=()=>Medya.git('silinenler');
kimeDoldur($('rKime'),BEN);sarkiDoldur($('rSarki'),'');sarkiAc();neCiz($('rNe'),neE,()=>{});
}
