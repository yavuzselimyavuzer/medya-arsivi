// Medya'nın ana kodu. Elle değiştirilen satırlar güncellemede silinir.
const Medya={};{
const $=i=>document.getElementById(i),N=p=>p.replace(/^\/+/,'').normalize('NFC');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const KIS={};
const TARIH=new Intl.DateTimeFormat('tr',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const boy=s=>s>1e9?(s/1e9).toFixed(1).replace('.',',')+' GB':s>1e6?Math.round(s/1e6)+' MB':Math.max(1,Math.round(s/1e3))+' KB';
const sure=t=>Math.floor(t/60)+':'+String(Math.round(t%60)).padStart(2,'0');
const tip=p=>/\.(mp4|mov|webm)$/i.test(p)?'v':/\.(mp3|wav)$/i.test(p)?'a':'i';
const bosAd=x=>x.ad==='Görsel'||x.ad==='Video';
const hazirla=x=>Object.assign(x,siniflandir(x.p),{ham:duz(x.p),j:ANA});
// ---- projeler: ayardakiler sabit, tabloya yeni bir proje adı gelince sekmesi kendiliğinden açılır
const kisa=t=>duz(t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const PROJE=new Map(PROJELER.map(p=>[kisa(p.ad),adi(p.ad)]));
const medya=x=>x.db?x.u:'m/'+x.f;
const metin=v=>typeof v==='string'||typeof v==='number'?String(v).normalize('NFC').trim():'';
const depo=v=>/^[\w-]{8,80}$/.test(metin(v))?'/_blob/'+metin(v):'';
function yerBul(pr,bolum,sessiz){const j=kisa(pr);if(!PROJE.has(j)&&!sessiz)PROJE.set(j,pr);
  const s=j+'/'+kisa(bolum);if(!BOLUM[s])BOLUM[s]=bolum;return{j,s}}
// klasörden gelen dosyanın yeri ve durumu elle değiştirildiyse tablodaki kayıt uygulanır, dosyanın kendisi yerinde kalır
let DUZEN=new Map;
function duzenle(x){if(x.db)return x;const D=DUZEN.get(N(x.p));if(!D&&!x.dz)return x;Object.assign(x,siniflandir(x.p),{j:ANA,dz:0});
  if(D){x.dz=1;if(metin(D.proje)||metin(D.bolum))Object.assign(x,yerBul(metin(D.proje)||PROJE.get(ANA),metin(D.bolum)||BOLUM[x.s]));
    if(metin(D.is)){x.i=metin(D.is);const o=hepsi.find(y=>y!==x&&!y.dz&&!y.db&&y.i===x.i);x.set=o?o.set:0;x.o=o?o.o:40}
    if(typeof D.durum==='string')x.et=D.durum}return x}
function satir(id,v,sessiz){
  const pr=metin(v.proje),j=kisa(pr),u=depo(v.dosya);if(!j||!u)return null;
  const bolum=metin(v.bolum)||'Genel',is=metin(v.is)||'Öteki',ad=metin(v.ad)||'Dosya',t=duz(metin(v.tur));
  const{s}=yerBul(pr,bolum,sessiz);
  const p=[PROJE.get(j)||pr,bolum,is,ad].join('/');
  return{db:id,v,j,s,i:is,ad,et:metin(v.durum),set:0,o:40,p,ham:duz(p),k:t[0]==='v'?'v':t[0]==='s'?'a':'i',u,kap:depo(v.kapak),f:1,
    b:+v.boyut||0,w:+v.en||0,h:+v.boy||0,t:+v.sure||0,d:Date.parse(v.tarih)||Date.now(),asil:metin(v.asil)}}
let gorunum='',ham=[],hepsi=LISTE.map(hazirla),dosya=null,sarki='',tur='',proje='',dizi='',goster='',kac=60,acik=new Set,izleme=[],goz;
// ---- canlı dosyalar: yeni gelenler kendiliğinden eklenir
const bellek=new Map;let isle=0;const kuyruk=[];
function oku(x,ilerle){
  if(bellek.has(x.p))return bellek.get(x.p);
  const s=(async()=>{const b=[];let o=0,r;do{for(let d=0;;d++)try{r=await dosya.read(x.yol||x.p,{offset:o});break}catch(e){if(d>3||e.code!=='rate_limited'&&e.code!=='changed')throw e;await new Promise(k=>setTimeout(k,e.retryAfterMs||900*(d+1)))}
    if(!r.bytes.length)break;b.push(r.bytes);o+=r.bytes.length;ilerle&&ilerle(o/r.size)}while(o<r.size);
    const u=x.p.split('.').pop().toLowerCase(),m={v:'video/'+(u==='webm'?'webm':'mp4'),a:u==='wav'?'audio/wav':'audio/mpeg',i:'image/'+(u==='png'||u==='webp'||u==='gif'?u:'jpeg')}[x.k];
    return URL.createObjectURL(new Blob(b,{type:m}))})();
  bellek.set(x.p,s);s.catch(()=>bellek.delete(x.p));
  if(bellek.size>60){const[k,v]=bellek.entries().next().value;bellek.delete(k);v.then(u=>setTimeout(()=>URL.revokeObjectURL(u),2e4),()=>{})}
  return s}
function sirala(f){kuyruk.push(f);(function don(){while(isle<3&&kuyruk.length){isle++;kuyruk.shift()().catch(()=>{}).finally(()=>{isle--;don()})}})()}
async function canli(){
  if(!ANA)return;
  dosya=await claude.use('files').catch(()=>null);if(!dosya)return;
  const v=new Map(hepsi.filter(x=>!x.db).map(x=>[N(x.p),x])),gor=new Set;let c,ek=0;
  try{do{const r=await dosya.list({recursive:true,...(c?{cursor:c}:{})});
    for(const e of r.entries){if(e.isDirectory)continue;const p=N(e.path);gor.add(p);if(gizli(p)||KOPYA.includes(p))continue;
      const x=v.get(p);
      if(x){x.yol=e.path;if(x.b!==e.size){x.b=e.size;x.a=x.f=null;x.taze=1;if(e.createdAt)x.d=Math.max(x.d,Date.parse(e.createdAt)||0)}}
      else{hepsi.push(duzenle(hazirla({p,yol:e.path,b:e.size,k:tip(p),d:Date.parse(e.createdAt)||Date.now(),taze:1})));ek++}}
    c=r.cursor}while(c);
    for(const x of hepsi)if(!x.db&&!gor.has(N(x.p)))x.yok=1;
  }catch(e){if(e.code==='not_granted'||e.code==='not_found'){dosya=null;return}}
  ciz()}
// ---- yayınlananlar: tablodaki kayıt dosyayı yoluyla ya da kimliğiyle gösterir, kaydı olmayan dosya burada çıkmaz
const YAY='yayinlananlar';let yayin=[],yayKopya=new Map;
const secili=x=>proje===YAY?x.y:!x.y&&(!proje||x.j===proje);
const gunAy=new Intl.DateTimeFormat('tr',{day:'numeric',month:'long'});
function yayinlar(){
  const yol=new Map,kim=new Map;for(const x of hepsi)if(!x.yok)x.db?kim.set(x.db,x):yol.set(N(x.p),x);
  const E=new Map;for(const[id,v]of yayin){
    const Y=(Array.isArray(v.yerler)?v.yerler:[]).filter(y=>y&&metin(y.yer)).map(y=>({yer:metin(y.yer),gun:/^\d{4}-\d\d-\d\d$/.test(y.tarih),d:Date.parse(/^\d{4}-\d\d-\d\d$/.test(y.tarih)?y.tarih+'T12:00':y.tarih)||0,link:/^https:\/\//.test(metin(y.link))?metin(y.link):''}));if(!Y.length)continue;
    let x=v.yol?yol.get(N(metin(v.yol))):v.medya?kim.get(metin(v.medya)):null;
    if(!x){if(!metin(v.is))continue;x=satir('y-'+id,{...v,dosya:'yokyokyok'});if(!x)continue;x.bos=1;x.u=''}
    const e=yayKopya.get(id)||{};Object.assign(e,x,{w:x.w||e.w,h:x.h||e.h,y:Y,d:Math.max(...Y.map(y=>y.d))||x.d});E.set(id,e)}
  yayKopya=E;return[...E.values()]}
// ---- öteki projelerin dosyaları: depo ve veri tablosu
let onceki='[]',inen=null;
async function tablo(){
  claude.use('downloads').then(d=>inen=d,()=>{});
  const db=await claude.use('db').catch(()=>null);if(!db)return;
  db.collection('duzen').onSnapshot(q=>{DUZEN=new Map(q.docs.map(d=>d.data()).filter(v=>v.yol).map(v=>[N(v.yol),v]));hepsi.forEach(duzenle);yenile()},()=>{});
  db.collection('yayin').onSnapshot(q=>{yayin=q.docs.map(d=>[d.id,d.data()]);if(proje===YAY)yenile()},()=>{});
  Medya.basla(db);db.collection('medya').onSnapshot(q=>{
    if(!q.metadata.fromCache)Medya.medyaHazir();const V=q.docs.map(d=>[d.id,d.data()]),y=JSON.stringify(V);if(y===onceki)return;onceki=y;ham=V;
    hepsi=hepsi.filter(x=>!x.db).concat(V.map(([id,v])=>satir(id,v)).filter(Boolean));yenile()},()=>{})}
let zyen;function yenile(){clearTimeout(zyen);zyen=setTimeout(()=>{const M=$('liste'),y=scrollY;M.style.minHeight=M.offsetHeight+'px';sekmeler();adres();scrollTo(0,y);M.style.minHeight=''},120)}
// ---- çizim
function kapla(k,x,buyuk){
  if(x.bos){k.append(el('span','yokdosya','Dosyası burada yok'));return}
  if(x.a){const[s,c,r,w,h]=x.a,i=el('i'),kw=k.dataset.or==='1';
    // karo içindeki görsel w*h, karo 440; kutuya sığdır
    const o=w/h,kare=!buyuk;let W=100,H=100;if(kare){if(o>1)H=100/o;else W=100*o}
    i.style.cssText=`inset:auto;left:${(100-W)/2}%;top:${(100-H)/2}%;width:${W}%;height:${H}%;background-image:url(atlas/${s}.jpg);background-size:${1760/w*100}% ${2200/h*100}%;background-position:${c*440/(1760-w)*100}% ${r*440/(2200-h)*100}%`;k.append(i)}
  if(x.db){const u=x.k==='i'?x.kap||x.u:x.kap;let m;
    const olcu=(w,h)=>{if(x.w||!w)return;x.w=w;x.h=h;if(buyuk){const o=w/h;k.style.aspectRatio=o;k.style.maxWidth=o<1?`min(100%,${Math.round(480*o)}px)`:'100%'}};
    if(u){m=new Image;m.alt='';m.loading='lazy';m.onload=()=>olcu(m.naturalWidth,m.naturalHeight);m.src=u}
    else if(x.k==='v'){m=el('video');m.muted=true;m.playsInline=true;m.preload='metadata';m.tabIndex=-1;m.onloadedmetadata=()=>olcu(m.videoWidth,m.videoHeight);m.src=x.u+'#t=0.5'}
    m&&k.append(m)}
  else if(x.k==='i'&&!x.yok&&(buyuk||!x.a)&&x.b<26e6)k._x=x,goz.observe(k);
  if(x.k==='v')k.append(el('span','oyn',x.t?sure(x.t):'Video'))}
function yazi(x,ilk,set){const y=el('div','yazi'),b=el('b','',x.ad),s=el('small');y.append(b,s);
  if(x.y){s.textContent=x.y.map(a=>a.yer+(a.d?' '+gunAy.format(a.d):'')).join(', ');return y}
  if(x.et)s.append(el('span','et',x.et),' · ');else if(ilk&&!set)s.append(el('span','et','En yeni'),' · ');
  s.append(TARIH.format(x.d));return y}
function karo(x,L,buyuk,set,duzM){const d=el('div',buyuk?'buyuk':''),k=el('button','kare');
  if(!x.bos)k.dataset.k=Medya.anahtar(x);k.setAttribute('aria-label',x.i+', '+x.ad+' aç');
  if(buyuk){const o=(x.w||1)/(x.h||1);k.style.aspectRatio=o;k.style.maxWidth=o<1?`min(100%,${Math.round(480*o)}px)`:'100%'}
  kapla(k,x,buyuk);k.onclick=()=>ac(L,L.indexOf(x));const y=yazi(x,buyuk,set);if(duzM){y.firstChild.textContent=x.i;y.insertBefore(el('small','',((!proje||x.y)&&x.j!==ANA?PROJE.get(x.j)+' · ':'')+BOLUM[x.s]+(bosAd(x)?'':', '+x.ad)),y.lastChild)}d.append(k,y);return d}
function sesler(L,duzM){const d=el('div');for(const x of L){const r=el('div','ses'),sb=el('div','sb'),ik=el('button','isr');ik.dataset.k=Medya.anahtar(x);ik.setAttribute('aria-label',x.ad+' seç');sb.append(ik);r.append(sb);sb.append(el('b','',(duzM?((!proje||x.y)&&x.j!==ANA?PROJE.get(x.j)+' · ':'')+BOLUM[x.s]+', ':'')+x.ad));r.append(el('small','',TARIH.format(x.d)+(x.b?' · '+boy(x.b):'')));
  if(x.f){const a=el('audio');a.controls=true;a.preload="metadata";a.src=medya(x);a.onplay=()=>document.querySelectorAll('audio').forEach(o=>o!==a&&o.pause());r.append(a)}
  else{const b=el('button','daha','Dinle');b.onclick=async()=>{b.textContent='Yükleniyor';try{const a=el('audio');a.controls=true;a.src=await oku(x);b.replaceWith(a);a.play().catch(()=>{})}catch{b.textContent='Açılamadı, yeniden dene'}};r.append(b)}
  d.append(r)}return d}
// ---- sıralama ve durum
const ELENEN=new Set(['Seçilmedi','Anlaşılmadı','Yazı istenmedi','Elendi']);
const oncelik=x=>x.et==='Yüklemeye hazır'||x.et==='Onaylı'?1:0,adla=(a,b)=>a.p.localeCompare(b.p,'tr',{numeric:true}),yeniden=(a,b)=>oncelik(b)-oncelik(a)||b.d-a.d||adla(a,b);
function durum(){if(proje===YAY)return()=>true;if(goster==='hazir')return x=>x.et==='Yüklemeye hazır';if(goster==='ele')return x=>!ELENEN.has(x.et);
  if(goster==='son'){const m=new Map;for(const x of hepsi){if(x.yok||x.sil||x.set||ELENEN.has(x.et))continue;const k=x.s+x.i+(x.k==='a'?'a':''),y=m.get(k);if(!y||yeniden(x,y)<0)m.set(k,x)}const t=new Set(m.values());return x=>x.set||t.has(x)}
  return()=>true}
const gunAd=d=>{const g=new Date(d),b=new Date,f=Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(g.getFullYear(),g.getMonth(),g.getDate()))/864e5);
  return f===0?'Bugün':f===1?'Dün':g.toLocaleDateString('tr',{day:'numeric',month:'long',weekday:'long'})};
function duzListe(M,A){
  const ad=x=>x.i+' '+BOLUM[x.s]+' '+x.ad;
  A.sort({yeni:(a,b)=>b.d-a.d||adla(a,b),eski:(a,b)=>a.d-b.d||adla(a,b),boy:(a,b)=>b.b-a.b,ad:(a,b)=>ad(a).localeCompare(ad(b),'tr',{numeric:true})}[dizi]);
  const gunlu=dizi==='yeni'||dizi==='eski',G=[],say={};
  if(gunlu)for(const x of A){const g=gunAd(x.d);say[g]=(say[g]||0)+1}
  for(const x of A.slice(0,kac)){const g=gunlu?gunAd(x.d):'';if(!G.length||G[G.length-1][0]!==g)G.push([g,[]]);G[G.length-1][1].push(x)}
  const gor=A.filter(x=>x.k!=='a');
  for(const[g,L]of G){const D=el('div','gun duz');if(g){const h=el('h3','',g);h.append(el('span','',say[g]+' dosya'),hepsiDug());D.append(h)}else D.append(hepsiDug());
    const v=L.filter(x=>x.k!=='a'),a=L.filter(x=>x.k==='a');
    if(v.length){const E=el('div','eski');v.forEach(x=>{const k=karo(x,gor,false,true,true);if(dizi==='boy')k.querySelector('.yazi').lastChild.textContent=boy(x.b);E.append(k)});D.append(E)}
    if(a.length)D.append(sesler(a,true));M.append(D)}
  if(A.length>kac){const b=el('button','daha',`Devamını göster (${A.length-kac} dosya daha)`);b.onclick=()=>{kac+=60;ciz()};M.append(b)}}
// o anki sekmenin bölümleri: ayardakiler kendi sırasında, ötekiler en yenisi üstte
function bolumler(){const m=new Map;for(const x of(proje===YAY?yayinlar():hepsi))if(!x.yok&&!x.sil&&secili(x)&&!DIZ.includes(x.s))m.set(x.s,Math.max(m.get(x.s)||0,x.d));
  return[...(proje===YAY?DIZ.filter(s=>[...yayKopya.values()].some(x=>x.s===s)):!proje||proje===ANA?DIZ:[]),...[...m].sort((a,b)=>b[1]-a[1]).map(a=>a[0])]}
function ciz(){for(const x of hepsi)x.sil=Medya.gizliMi(x);cizim();Medya.isaretler()}
const hepsiDug=()=>el('button','hepsi','Hepsini seç');
function cizim(){
  goz&&goz.disconnect();
  goz=new IntersectionObserver(E=>{for(const e of E)if(e.isIntersecting&&dosya){const k=e.target,x=k._x;goz.unobserve(k);sirala(async()=>{const u=await oku(x);const im=new Image;im.alt='';im.src=u;await im.decode().catch(()=>{});
    if(!x.w){x.w=im.naturalWidth;x.h=im.naturalHeight;if(k.parentNode.className==='buyuk'){const o=x.w/x.h;k.style.aspectRatio=o;k.style.maxWidth=o<1?`min(100%,${Math.round(480*o)}px)`:'100%'}}k.append(im)})}},{rootMargin:'300px'});
  if(gorunum){const M=$('liste');M.textContent='';return Medya.cizEk(gorunum,M)}
  const dur=durum(),q=duz($('ara').value.trim()).split(/\s+/).filter(Boolean),kaynak=proje===YAY?yayinlar():hepsi,sec=kaynak.filter(x=>!x.yok&&!x.sil&&secili(x)&&dur(x)&&(!sarki||x.s===sarki)&&(!tur||x.k===tur)&&q.every(w=>(x.ham+' '+duz(x.i+' '+x.ad+' '+x.et+' '+BOLUM[x.s]+' '+PROJE.get(x.j)+(x.y?' '+x.y.map(a=>a.yer).join(' '):''))).includes(w)));
  const t={v:0,i:0,a:0};sec.forEach(x=>t[x.k]++);
  $('ozet').textContent=`${t.v} video, ${t.i} görsel, ${t.a} ses`;
  const M=$('liste');M.textContent='';if(dizi&&sec.length)return duzListe(M,sec);
  for(const s of bolumler()){const A=sec.filter(x=>x.s===s);if(!A.length)continue;
    const S=el('section');S.append(el('h2','',((!proje||A[0].y)&&A[0].j!==ANA?PROJE.get(A[0].j)+': ':'')+BOLUM[s]));
    const G=new Map;for(const x of A)(G.get(x.i)||G.set(x.i,[]).get(x.i)).push(x);
    for(const[ad,L]of[...G].sort((a,b)=>a[1][0].o-b[1][0].o)){
      const set=L[0].set;
      L.sort(set?(a,b)=>oncelik(b)-oncelik(a)||adla(a,b):yeniden);
      const D=el('div','is'),h=el('h3','',ad);D.append(h);
      if(L.length>1)h.append(el('span','',L.length+(set?' parça':' sürüm ve deneme')));h.append(hepsiDug());
      const g=L.filter(x=>x.k!=='a'),se=L.filter(x=>x.k==='a');
      if(g.length){const Z=el('div','duzen'),id=s+ad,ilk=set?[]:g.slice(0,1),es=set?g:g.slice(1);
        ilk.forEach(x=>Z.append(karo(x,g,true,set)));
        if(es.length){if(ilk.length)Z.classList.add('iki');const w=el('div'),E=el('div','eski');w.append(E);Z.append(w);
          const doldur=n=>es.slice(E.children.length,n).forEach(x=>E.append(karo(x,g,false,set)));
          doldur(acik.has(id)?1e3:6);
          if(es.length>6&&!acik.has(id)){const b=el('button','daha',`Kalan ${es.length-6} taneyi göster`);b.onclick=()=>{acik.add(id);doldur(1e3);b.remove()};w.append(b)}}
        D.append(Z)}
      if(se.length)D.append(sesler(se));
      S.append(D)}
    M.append(S)}
  if(!M.children.length)M.append(el('p','bos',proje===YAY&&!kaynak.length?'Yayın kaydı yok.':kaynak.some(x=>!x.yok&&!x.sil&&secili(x))?'Bu seçime uyan dosya yok.':'Henüz dosya yok. Claude ürettiklerini Medya\'ya ekledikçe burada görünür.'))}
// ---- tek dosya görünümü
let AL=[],AI=0,no=0;
Object.assign(Medya,{$,el,duz,kapla,boy,TARIH,BOLUM,PROJE,ANA,N,satir,oku,ac,git:a=>git(a),yenile,poz:()=>({L:AL,i:AI}),hepsi:()=>hepsi,ham:()=>ham,gorunum:()=>gorunum,dosyaVar:()=>!!dosya,indir,bilgi,duzen:p=>DUZEN.get(p),yayin:()=>yayin,yayinda:()=>!gorunum&&proje===YAY});
function bilgi(x){
  $('bAd').textContent=x.i+(!bosAd(x)&&x.ad!==x.i?', '+x.ad:'');
  $('bAlt').textContent=[x.j===ANA?'':PROJE.get(x.j),BOLUM[x.s],TARIH.format(x.d),x.w?x.w+'×'+x.h:'',x.b?boy(x.b):'',x.et,x.asil?'Asıl dosya: '+x.asil:''].filter(Boolean).join(' · ');
  if(x.y){$('bAlt').textContent=[x.j===ANA?'':PROJE.get(x.j),BOLUM[x.s],x.asil].filter(Boolean).join(' · ');for(const a of x.y){const t=a.yer+(a.d?', '+(a.gun?gunAy:TARIH).format(a.d):'');$('bAlt').append(el('br'));if(a.link){const l=el('a','',t);l.href=a.link;l.target='_blank';l.rel='noopener';$('bAlt').append(l)}else $('bAlt').append(t)}}}
async function ac(L,i){AL=L;AI=i;const x=L[i],S=$('sahne'),bu=++no;S.textContent='';bilgi(x);
  for(const b of['bSil','bRef','bTas','bDur','bYay'])$(b).hidden=!!x.bos||$('sec').hidden;$('onc').disabled=i<1;$('son').disabled=i>=L.length-1;$('ind').hidden=x.bos?true:x.db?!inen:!dosya;$('ind').textContent='Dosyayı indir';$('kop').textContent='Adını kopyala';
  const kp=el('button','kapat','Kapat');kp.onclick=()=>$('bak').close();
  S.append(el('span','sayi',`${i+1} / ${L.length}`),kp);if(!$('bak').open)$('bak').showModal();
  const koy=u=>{if(bu!==no)return;const v=el('video');v.controls=true;v.playsInline=true;v.src=u;S.querySelector('.kare')?.remove();S.querySelector('.bos')?.remove();S.append(v);v.play().catch(()=>{})};
  if(x.bos){S.append(el('p','bos','Bu işin dosyası projede yok.'));return}
  if(x.k==='v'&&x.f)return koy(medya(x));
  const k=el('div','kare');if(x.a){const o=x.w/x.h;k.style.cssText=`aspect-ratio:${o};width:min(100%,calc((100dvh - 260px)*${o}))`;kapla({dataset:{},append:n=>n.tagName==='I'&&k.append(n)},{...x,k:'s'},true);S.append(k)}
  if(x.db){const im=new Image;im.alt=x.ad;im.src=x.u;try{await im.decode();if(bu===no)S.append(im)}catch{if(bu===no)S.append(el('p','bos','Açılamadı. Kapatıp yeniden dene.'))}return}
  if(x.k==='v'&&x.b>9e7){S.append(el('p','bos','Bu dosya sayfada oynamak için çok büyük. İndirerek izleyebilirsin.'));return}
  if(!dosya){if(!x.a)S.append(el('p','bos','Dosyaya şu an ulaşılamıyor.'));return}
  const d=x.k==='v'?el('p','bos','Yükleniyor'):null;d&&S.append(d);
  try{const u=await oku(x,p=>{if(d)d.textContent='Yükleniyor, %'+Math.round(p*100)});if(bu!==no)return;if(x.k==='v')return koy(u);
    const im=new Image;im.alt=x.ad;im.src=u;await im.decode();if(bu!==no)return;k.remove();S.append(im)}
  catch{if(bu===no&&!x.a){(d||S.appendChild(el('p','bos'))).textContent='Açılamadı. Kapatıp yeniden dene.'}}}
$('onc').onclick=()=>ac(AL,AI-1);$('son').onclick=()=>ac(AL,AI+1);
$('kop').onclick=async()=>{try{await navigator.clipboard.writeText(AL[AI].p);$('kop').textContent='Kopyalandı'}catch{$('kop').textContent='Kopyalanamadı'}};
$('ind').onclick=async()=>{const b=$('ind'),x=AL[AI];b.textContent='Hazırlanıyor';try{await indir(x);b.textContent='İndirildi'}catch(e){b.textContent=e.code==='declined'?'Dosyayı indir':e.code==='too_large'?'Telefona fazla büyük':'İnmedi, yeniden dene'}};
async function indir(x){if(x.db){const c=await fetch(x.u);if(!c.ok)throw 0;const B=await c.blob(),u=(B.type.split('/')[1]||'').replace('jpeg','jpg').replace('quicktime','mov').replace('mpeg','mp3');await inen.save({filename:[BOLUM[x.s],x.i,x.ad].join(' - ').replace(/[\\/:*?"<>|]/g,' ')+(u?'.'+u:''),data:B})}else await dosya.download(x.yol||x.p)}
$('bak').addEventListener('close',()=>{no++;$('sahne').textContent=''});
$('bak').addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowLeft'&&AI>0)ac(AL,AI-1);if(e.key==='ArrowRight'&&AI<AL.length-1)ac(AL,AI+1)});
// ---- süzgeçler
const sakla=(k,v)=>{try{localStorage.setItem('medya-'+k,v)}catch{}},al=k=>{try{return localStorage.getItem('medya-'+k)||''}catch{return''}};
for(const k of['dizi','goster']){const e=$(k);if(k==='goster'){e.value=al(k);if(e.selectedIndex<0)e.value='';goster=e.value}
  e.onchange=()=>{if(k==='dizi')dizi=e.value;else goster=e.value;if(k==='goster')sakla(k,e.value);else if(proje&&proje!==YAY)sakla(diziAd(),e.value);kac=60;ciz();if(scrollY>$('liste').offsetTop)$('liste').scrollIntoView()}}
// Tümü her açılışta en yeniden başlar, öteki sekmeler kendi sıralamasını hatırlar
const diziAd=()=>proje===ANA?'dizi':'dizi-'+proje;
const yaz=()=>{for(const b of $('projeler').children)b.setAttribute('aria-pressed',b.v===(gorunum?'#'+gorunum:proje));const z=Medya.suzgec(gorunum);for(const b of $('sarkilar').children)b.setAttribute('aria-pressed',b.v===(z?z.ustSec:sarki));for(const b of $('tur').children)b.setAttribute('aria-pressed',b.v===(z?z.altSec:tur))};
const git=a=>{history.replaceState(null,'','#'+a);adres();if(a!=='silinenler')sakla('sekme',a);scrollTo(0,0)};
function sekmeler(){const sl=$('projeler').scrollLeft;$('projeler').textContent='';for(const[v,t]of[['','Tümü'],[YAY,'Yayınlananlar'],...PROJE]){const b=el('button','',t);b.v=v;b.onclick=()=>git(v||'tumu');$('projeler').append(b)}
  const b=el('button','','Referanslar');b.v='#referanslar';b.onclick=()=>git('referanslar');$('projeler').children[0].after(b);$('projeler').scrollLeft=sl}
function sarkilar(){const z=Medya.suzgec(gorunum);turler(z);if(z){$('sarkilar').hidden=false;$('sarkilar').textContent='';for(const[v,t]of z.ust){const b=el('button','',t);b.v=v;b.onclick=()=>{z.ustDegis(v);yaz();ciz()};$('sarkilar').append(b)}return}
  const L=proje?bolumler():[];$('sarkilar').hidden=!L.length;$('sarkilar').textContent='';if(L.length)for(const[v,t]of[['','Hepsi'],...L.map(s=>[s,BOLUM[s]])]){const b=el('button','',t);b.v=v;b.onclick=()=>git(proje!==YAY&&KIS[v]||(v?proje+'/'+(KIS[v]||v.split('/').pop()):proje));$('sarkilar').append(b)}}
function turler(z){$('tur').textContent='';if(gorunum==='silinenler')return;for(const[v,t]of z?z.alt:[['','Tümü'],['v','Video'],['i','Görsel'],['a','Ses']]){const b=el('button','',t);b.v=v;b.onclick=()=>{if(z)z.altDegis(v);else tur=v;kac=60;yaz();ciz()};$('tur').append(b)}}
let za;$('ara').oninput=()=>{clearTimeout(za);za=setTimeout(()=>{kac=60;ciz()},180)};
let acikYer=null;
function adres(){
  const h=decodeURIComponent(location.hash.slice(1))||al('sekme')||'tumu',sk=DIZ.find(s=>KIS[s]===h),[a,b]=h.split('/'),g=h==='referanslar'||h==='silinenler'?h:'';if(g!==gorunum||!adres.ilk){adres.ilk=1;gorunum=g;Medya.gecis(g)}
  proje=sk||h==='hepsi'?ANA:a===YAY||PROJE.has(a)?a:'';sarki=sk||(a===YAY?bolumler().find(s=>(KIS[s]||s.split('/').pop())===b)||'':b&&BOLUM[a+'/'+b]?a+'/'+b:'');
  if(acikYer!==proje){acikYer=proje;dizi=proje&&proje!==YAY?al(diziAd()):'yeni';$('dizi').value=dizi;if($('dizi').selectedIndex<0)$('dizi').value=dizi=''}
  if(acikYer+sarki!==adres.son){adres.son=acikYer+sarki;kac=60}
  $('goster').hidden=!!gorunum||proje===YAY;sarkilar();yaz();ciz()}
addEventListener('hashchange',adres);
Medya.ac1=()=>{sekmeler();adres();if(window.claude&&claude.use){canli();tablo()}}
}
