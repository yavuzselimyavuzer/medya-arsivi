# Güncelleme

Yalnız kod yenilenir. `ayar`, `medya`, `duzen`, `yayin`, `referans`, `cop` koleksiyonlarına ve yüklenmiş dosyalara dokunma.

1. Sayfayı bul, canlı `medya-surum` ile `assets/sayfa/surum.json` içindeki `surum` değerini karşılaştır. Aynıysa "Medya'n güncel" de ve bitir. Canlı olan yeniyse eskiye döndürme.
2. **Elle değişiklik var mı?** Sayfanın dosya listesindeki sha256 değerlerini, canlı sayfanın kendi `surum.json` dosyasındaki `dosyalar` değerleriyle karşılaştır. Farklı olan varsa kod elle değiştirilmiştir: güncellemenin o değişikliği sileceğini söyle ve onay al. sha256 göremiyorsan ya da canlı `surum.json` yoksa kullanıcıya elle değişiklik yapıp yapmadığını sor.
3. Sayfanın canlı yeteneklerini oku. Yeni `surum.json` içindeki `yetenekler`den eksik olan varsa var olanların **üstüne ekle** ve önce bunu yayınla. Var olan `files` ayarını aynen koru.
4. `assets/sayfa/` içindeki beş dosyayı aynı adlarla, aynı yapıta, yalnız bu dosyaları değiştirerek yayınla (patch). Başka dosya silme, başlığı değiştirme. Sayfa paylaşılmışsa aracın istediği paylaşım değerini aynen geri ver, paylaşımı değiştirme.
5. Denetle: canlı `medya-surum` yeni sürüm mü, `ayar/site` ve `medya` kayıtları yerinde mi (önce ve sonra say).
6. `references/yenilikler.md` dosyasından eski sürümden sonrakileri okuyup kullanıcıya en çok üç kısa cümleyle söyle. Açık sayfa eskiyse yenilemesi gerekir.

Yayın çakışma verirse canlı sürümü yeniden oku ve 2. adımdan başla.
