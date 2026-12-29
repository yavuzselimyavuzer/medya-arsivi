# Güncelleme

Yalnız kod yenilenir. `isler`, `secimler`, `cevaplar`, `ayar` koleksiyonlarına ve yüklenmiş dosyalara dokunma. Sayfanın bağlantısı değişmez, yeni sayfa açma.

1. Sayfayı bul, canlı `gunluk-surum` ile `assets/sayfa/surum.json` içindeki `surum` değerini karşılaştır. Aynıysa "Günlük'ün güncel" de ve bitir. Canlı olan yeniyse eskiye döndürme.
2. **Elle değişiklik var mı?** Sayfanın dosya listesindeki sha256 değerlerini canlı `surum.json` dosyasındaki `dosyalar` değerleriyle karşılaştır. Farklı olan varsa kod elle değiştirilmiştir: güncellemenin o değişikliği sileceğini tek cümleyle söyle ve onay almadan yayınlama. sha256 göremiyorsan kullanıcıya elle değişiklik yapıp yapmadığını sor.
3. Canlı yetenekleri oku. Yeni `surum.json` içindeki `yetenekler`den eksik olan varsa var olanların **üstüne ekle** ve önce bunu yayınla.
4. `assets/sayfa/` içindeki dört dosyayı aynı adlarla, aynı yapıta, yalnız bu dosyaları değiştirerek yayınla (patch). Başka dosya silme, başlığı ve paylaşımı değiştirme.
5. Denetle: canlı `gunluk-surum` yeni sürüm mü, `isler` kayıtları yerinde mi.
6. `references/yenilikler.md` dosyasından eski sürümden sonrakileri en çok üç kısa cümleyle söyle. Açık sayfa eskiyse yenilemesi gerekir.

Yayın çakışma verirse canlı sürümü yeniden oku ve 2. adımdan başla.
