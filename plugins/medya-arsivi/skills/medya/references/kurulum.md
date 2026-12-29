# Kurulum

Önce kullanıcının Medya'sı var mı bak (SKILL.md). Varsa yenisini kurma, güncellemeye geç.

## 1. Üç kısa soru

Bildiklerini (konuşmadan, projeden, klasörden) sorma, tahminini yazıp onaylat. Kalanları tek mesajda sor:

1. Hangi projelerin var? İçinde ayrı markalar, müşteriler ya da işler varsa onları da yaz.
2. Daha çok ne üretiyorsun? (kapak, reels, logo, albüm, seslendirme...)
3. Nerelerde paylaşıyorsun?

Kullanıcı kısa ya da eksik yanıt verirse olanla kur. Sonradan her şey eklenebilir. Birinci soruya yanıt yoksa tek proje aç.

## 2. Klasör okunabilir mi

Yalnız bir Claude projesinin içindeysen ve o projenin kimliğini (`chan_` ile başlar) kesin biliyorsan sayfa projenin ortak klasörünü canlı okuyabilir: klasöre konan dosya kendiliğinden görünür. Bu yalnız **tek** proje için olur. Kimliği tahmin etme. Bilmiyorsan ya da sohbetteysen bu özelliği atla, dosyalar tek tek yüklenir.

## 3. Sayfayı yayınla

1. `assets/sayfa/` içindeki altı dosyayı aynı adlarla yeni bir yapıt olarak yayınla. Başlık: Medya. Simge: archive.
2. Yetenekleri tanımla: `surum.json` içindeki `yetenekler`. Klasör okunacaksa yanına `"files": {"project": "<proje kimliği>"}` ekle.

Sıra önemlidir: önce yayın, sonra yetenek.

## 4. Ayarı yaz

Veri tablosunda `ayar/site` kaydını oluştur. Aşağıdaki adların hepsi yer tutucudur, sayfaya yazılmaz. Biçim:

```json
{
  "projeler": [
    {"ad": "Proje adı 1", "klasor": true, "bolumler": ["İş adı 1", {"ad": "İş adı 2", "kelimeler": ["dosya adında geçen kısaltma"]}]},
    {"ad": "Proje adı 2", "musteri": true}
  ],
  "isler": [{"ad": "Albüm", "kelimeler": ["album"], "parca": true}],
  "yerler": ["Instagram", "YouTube"],
  "neIcin": ["Kapak", "Reels", "Albüm"],
  "gizle": ["notlar"]
}
```

- `projeler`: üstteki sekmeler, sırasıyla. Başka alan gerekmez.
- `klasor`: yalnız klasörü canlı okunan projede `true`, en çok bir projede. Klasör okunmuyorsa hiç yazma.
- `bolumler`: yalnız `klasor` projesinde işe yarar. Dosya adında ya da klasöründe bölümün adı veya `kelimeler`den biri geçerse dosya oraya düşer. Öbür projelerin bölümleri kayıtlardan kendiliğinden açılır.
- `musteri`: bölümleri müşteri ya da firma olan projede `true`.
- `isler`: kullanıcının iş türleri. `parca: true`, dosyaların birbirinin sürümü değil bir takımın parçaları olduğunu söyler (albüm, kaydırmalı gönderi). Kapak, story, reels, logo, afiş gibi yaygın türler hazır gelir.
- `yerler`: "Yayınlandı" penceresindeki yerler. `neIcin`: referanslardaki "Ne için" seçenekleri.
- `gizle`: klasörde gösterilmeyecek alt klasörler.

Örnekteki "Proje adı 1", "İş adı 1" gibi adları ve listeleri olduğu gibi yazma, yalnız kullanıcının verdiklerini yaz. Vermediği alanı hiç yazma.

## 5. Denetle ve bitir

1. `ayar/site` kaydını geri oku, sayfanın dosya listesinde altı dosyanın durduğunu gör.
2. Proje belleği varsa bağlantıyı ve "bitip beğenilen işler Medya'ya eklenir" kuralını kaydet.
3. Öbür projeler için bir şey yaptırma: eklenti orada da yüklüdür ve sayfayı kendisi bulur (`references/projeler.md`).
4. Kullanıcıya bağlantıyı ver ve şunları tek kısa mesajda söyle: bütün projelerinde yeni açtığı konuşmalarda biten işler Medya'ya kendiliğinden eklenir, eski konuşmalarda ve düz sohbette "Medya'ya ekle" der; yeni sürüm, Medya'ya bir sonraki iş eklenirken kendiliğinden gelir, hemen isterse "Medya'yı güncelle" der; sayfanın kodunu elle değiştirirse güncelleme o değişikliği siler; Özelleştir > Eklentiler'de "Sync automatically" açıksa yeni sürüm ona kendiliğinden gelir.
