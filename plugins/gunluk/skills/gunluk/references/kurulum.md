# Kurulum

Önce kullanıcının Günlük'ü var mı bak (SKILL.md). Varsa yenisini kurma.

## 1. Sayfayı yayınla

1. `assets/sayfa/` içindeki dört dosyayı aynı adlarla yeni bir yapıt olarak yayınla. Başlık: Günlük. Simge: clipboard.
2. Yetenekleri tanımla: `surum.json` içindeki `yetenekler`.

Sıra önemlidir: önce yayın, sonra yetenek.

## 2. İlk işleri koy

Tek soru sor: "Şu an senden bekleyen ya da yakında yapacağın neler var?" Bu konuşmada ya da projede kullanıcıdan beklendiğini kesin bildiğin işler varsa onları yazıp onaylat, sıfırdan sordurma. Yanıt gelirse `kayitlar.md` biçimiyle ekle. Gelmezse sayfa boş kalsın, uydurma örnek koyma.

## 3. Denetle ve bitir

1. Sayfanın dosya listesinde dört dosyanın durduğunu, yazdığın kayıtların okunduğunu gör.
2. Proje belleği varsa bağlantıyı kaydet.
3. Kullanıcıya bağlantıyı ver ve tek kısa mesajda söyle: sayfada dokunup seçer, "Claude'a gönder" düğmesi görünürse basar, görünmezse Claude'a "Günlük'e bak" yazar; iş ekletmek için "Günlük'e ekle: ..." der; yeni sürüm için "Günlük'ü güncelle" yeter.

Kullanıcı seçimlerine kendiliğinden bakılmasını isterse ve zamanlanmış görev aracı varsa günde bir kez "Günlük'e bak" görevi öner, saatini sor. Sık kontrol kullanım hakkını tüketir, günde birden fazlasını önerme. Görev kurulursa saatini `ayar/site` kaydına yaz: `{"kontrol": "her sabah 09.30"}`. Görev yoksa bu alanı yazma.
