// Dosya yolundan bölümü ve işi bulur. Kişiye özel hiçbir ad burada durmaz: hepsi sayfanın veri tablosundaki ayar/site kaydından gelir.
const AYAR=window.MEDYA_AYAR||{};
const duz=s=>String(s).normalize('NFC').toLocaleLowerCase('tr').replace(/[ıçğöşü]/g,c=>({'ı':'i','ç':'c','ğ':'g','ö':'o','ş':'s','ü':'u'})[c]);
const kisaAd=t=>duz(t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const dizi1=v=>Array.isArray(v)?v:[],adi=v=>typeof v==='string'?v.normalize('NFC').trim():'';
const PROJELER=dizi1(AYAR.projeler).filter(p=>p&&kisaAd(adi(p.ad)));
// klasörü canlı okunan proje (varsa), sabit bölümleriyle
const ANAP=PROJELER.find(p=>p.klasor)||null,ANA=ANAP?kisaAd(ANAP.ad):'';
// bölümleri müşteri ya da firma olan projeler
const MUSTERI=new Set(PROJELER.filter(p=>p.musteri).map(p=>kisaAd(p.ad)));
const BOLUM={},KALIP=[];
for(const b of dizi1(ANAP&&ANAP.bolumler)){const ad=adi(b&&b.ad||b);if(!kisaAd(ad))continue;const k=ANA+'/'+kisaAd(ad);BOLUM[k]=ad;KALIP.push([k,[ad,...dizi1(b.kelimeler)]])}
const DIZ=Object.keys(BOLUM);
const LISTE=[],KOPYA=[];
const HAZIR_IS=[['Kapak',['kapak','thumbnail','cover']],['Story',['story','hikaye']],['Reels',['reels','reel']],['Shorts',['shorts']],['Afiş',['afis','poster']],['Logo',['logo']],['Fragman',['fragman','trailer','teaser']],['Klip',['klip']],['Reklam',['reklam']],['Seslendirme',['seslendirme','voiceover']],['Müzik',['muzik','sarki']]];
const ISLER=[...dizi1(AYAR.isler).filter(i=>i&&adi(i.ad)).map(i=>[adi(i.ad),[i.ad,...dizi1(i.kelimeler)],i.parca?1:0]),...HAZIR_IS];
const sade=s=>' '+duz(s).replace(/[^a-z0-9]+/g,' ').trim()+' ';
// kısa adlar tam sözcük olarak, uzunlar sözcük başında aranır
const gecer=(y,L)=>L.some(w=>{const k=sade(w).trim();return k&&y.includes(' '+k+(k.length<4?' ':''))});
function gizli(p){const y=duz(p);return dizi1(AYAR.gizle).some(g=>{const k=duz(g).replace(/^\/+|\/+$/g,'');return k&&(y.startsWith(k+'/')||y===k)})||/^uploads\//.test(y)||/(^|\/)(node_modules|kod|\.[^/]*)\//.test(y)||!/\.(mp4|mov|webm|png|jpe?g|webp|gif|mp3|wav)$/.test(y)}
const buyut=s=>s?s[0].toLocaleUpperCase('tr')+s.slice(1):s;
const surumsuz=f=>f.replace(/[\s_-]*(\(\d+\)|v(ersiyon)?\s*\d+|s[üu]r[üu]m\s*\d+|kopya|son|final)\s*$/i,'').trim();
function siniflandir(p){
  const par=p.normalize('NFC').split('/'),f=par.pop().replace(/\.\w+$/,''),yf=sade(f),yk=sade(par.join(' '));
  const b=KALIP.find(k=>gecer(yf,k[1]))||KALIP.find(k=>gecer(yk,k[1]));let s=b&&b[0],alt=par.slice();
  if(!s){const ad=buyut((par.length?par[0]:'Genel').replace(/[_-]+/g,' ').trim())||'Genel';s=ANA+'/'+(kisaAd(ad)||'genel');if(!BOLUM[s])BOLUM[s]=ad;alt=par.slice(1)}
  let n=ISLER.findIndex(i=>gecer(yf,i[1]));if(n<0)n=ISLER.findIndex(i=>gecer(yk,i[1]));
  const son=alt.length&&!gecer(sade(alt[alt.length-1]),[BOLUM[s]])?alt[alt.length-1]:'';
  const is=n>=0?ISLER[n]:[buyut((son||surumsuz(f)||f).replace(/_+/g,' ')),[],son?1:0];
  let ad=f.replace(/_+/g,' ').trim();
  if(duz(ad).startsWith(duz(BOLUM[s])))ad=ad.slice(BOLUM[s].length).replace(/^[\s,:-]+/,'');
  ad=buyut(ad)||(/\.(mp4|mov|webm)$/i.test(p)?'Video':'Görsel');
  const y=duz(p);let et='';
  for(const[r,t]of[[/yuklemeye hazir/,'Yüklemeye hazır'],[/onayli/,'Onaylı'],[/duzeltilecek/,'Düzeltilecek'],[/secilmedi/,'Seçilmedi'],[/elenen|elendi/,'Elendi']])if(r.test(y)){et=t;break}
  return{s,i:is[0],set:is[2]||0,o:n>=0?n:80,ad,et};
}
if(typeof module!=='undefined')module.exports={gizli,siniflandir,BOLUM};
