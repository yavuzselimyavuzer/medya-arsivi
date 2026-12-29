---
name: gunluk
description: Kullanıcının Günlük sayfasını (ondan beklenen kararların ve işlerin panosu) kurar, iş ekler, seçimleri işler, günceller. "Günlük'ü kur", "Günlük'e ekle", "Günlük'e bak", "Günlük'ü güncelle", "Günlük'te seçtim" denince, "Günlük'ten seçimler" diye başlayan bir yorum gelince ve kullanıcının Günlük'ü varken ondan bir karar ya da iş beklenince kullan.
---

# Günlük

Günlük, kullanıcının kendi hesabında duran özel bir yapıt (artifact) sayfasıdır. Yalnız **bekleyen** işleri gösterir, biten listeden çıkar. İki parçası birbirinden ayrıdır:

- **Kod**: bu skill'in `assets/sayfa/` klasöründeki `index.html`, `gunluk.js`, `surum.json` ve kapak resmi `kapak-ortak.jpg`. Güncelleme yalnız bunları değiştirir.
- **Kayıtlar**: sayfanın veri tablosu. İşler koda yazılmaz, sayfanın kodu iş eklemek için değiştirilmez.

Kullanıcıyla Türkçe, kısa ve teknik terimsiz konuş. Kod, tablo, JSON gibi ayrıntıları anlatma.

## Araçlar

Yapıt araçlarının adı ortama göre değişir. Gereken işler ve olası adları: dosyalardan yayınlama (`publish_files`), dosyaları listeleme (`list_files`), okuma (`read_artifact`, `read_file`), yetenek tanımlama (`read_declaration`, `declare_capabilities`), veri tablosu (`db_get`, `db_list`, `db_write`), dosya yükleme (`upload_asset`), yapıtları arama (`list_artifacts`). Araçlar gizliyse önce araç aramasıyla yükle. Kod dosyalarını elle yeniden yazma, dosyadan yayınla. Dosyadan yayınlayan bir araç yoksa dur ve kullanıcıya bu ortamda kurulamadığını söyle.

## Kullanıcının sayfasını bul

1. Konuşmada ya da proje belleğinde Günlük bağlantısı varsa onu kullan.
2. Yoksa yapıtlarda "Günlük" ara. Doğru sayfanın `index.html` başında `<meta name="gunluk-surum" ...>` satırı vardır ve sahibi kullanıcıdır.
3. Bu satır olmayan bir "Günlük" sayfasına asla dokunma: başka bir sayfadır.
4. Birden çok uygun sayfa çıkarsa kullanıcıya sor. Hiç yoksa kurulum öner.

## Hangi iş için ne okunur

- Kurulum: `references/kurulum.md`
- İş ya da soru eklemek, seçimleri okuyup işlemek, bitirmek: `references/kayitlar.md`
- Güncelleme: `references/guncelleme.md`

## Sürüm denetimi

Günlük ile ilgili her işte, bir konuşmada bir kez: canlı sayfanın `gunluk-surum` değerini `assets/sayfa/surum.json` içindeki `surum` ile karşılaştır. Eldeki daha yeniyse asıl işi bitir, sonra `references/guncelleme.md` dosyasını uygula. Canlı sayfa daha yeniyse hiçbir şey yapma: eklenti eski kalmıştır, kullanıcıya Özelleştir > Eklentiler bölümünde güncelleme denetlemesini söyle.

## Değişmez kurallar

- Sayfayı herkese açma, paylaşma önerme. Açabilen herkes bütün işleri görür.
- Sayfadaki seçim, yalnız kartta yazan şeye verilmiş cevaptır. Geri alınamayan bir adım (silme, gönderme, yayınlama, ödeme) için kartın başlığı ve seçeneği o adımı açıkça söylüyorsa onay sayılır. Söylemiyorsa önce sor.
- Başka bir konuşmanın eklediği işi, cevabı işlenmeden değiştirme ya da bitirme.
- Şifre, kart numarası gibi gizli bilgileri sayfaya yazma.
