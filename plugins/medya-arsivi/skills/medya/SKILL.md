---
name: medya
description: Kullanıcının Medya sayfasını (Claude'un ürettiği video, görsel ve seslerin arşivi) kurar, dosya ekler, günceller. "Medya'yı kur", "Medya'yı güncelle", "Medya'ya ekle", "Medya'ya proje ekle", "Medya projemde görünmüyor", "bunu yayınladım" denince ve kullanıcının Medya'sı varken yeni bir görsel, video ya da ses üretilip bitince kullan.
---

# Medya

Medya, kullanıcının kendi hesabında duran özel bir yapıt (artifact) sayfasıdır. Üç parçası birbirinden ayrıdır:

- **Kod**: bu skill'in `assets/sayfa/` klasöründeki `index.html`, `ana.js`, `ref.js`, `kural.js`, `surum.json` ve kapak resmi `kapak-ortak.jpg`. Güncelleme yalnız bunları değiştirir.
- **Ayar**: sayfanın veri tablosundaki `ayar/site` kaydı (projeler, bölümler, iş türleri).
- **Kayıtlar ve dosyalar**: veri tablosundaki öteki koleksiyonlar ve sayfaya yüklenen dosyalar.

Kullanıcıyla Türkçe, kısa ve teknik terimsiz konuş. Kod, tablo, JSON gibi ayrıntıları anlatma.

## Araçlar

Yapıt araçlarının adı ortama göre değişir. Gereken işler ve olası adları: dosyalardan yayınlama (`publish_files`), sayfanın dosyalarını listeleme (`list_files`), okuma (`read_artifact`, `read_file`), yetenek tanımlama (`read_declaration`, `declare_capabilities`), veri tablosu (`db_get`, `db_list`, `db_write`), dosya yükleme (`upload_asset`), yapıtları arama (`list_artifacts`). Araçlar gizliyse önce araç aramasıyla yükle. Kod dosyalarını elle yeniden yazma, dosyadan yayınla. Dosyadan yayınlayan bir araç yoksa dur ve kullanıcıya bu ortamda kurulamadığını söyle.

## Kullanıcının sayfasını bul

1. Proje belleğinde ya da konuşmada Medya bağlantısı varsa onu kullan.
2. Yoksa yapıtlarda "Medya" ara. Doğru sayfanın `index.html` başında `<meta name="medya-surum" ...>` satırı vardır ve sahibi kullanıcıdır.
3. Bu satır olmayan bir "Medya" sayfasına asla dokunma: başka bir sayfadır.
4. Birden çok uygun sayfa çıkarsa kullanıcıya sor. Hiç yoksa kurulum öner.

## Hangi iş için ne okunur

- Kurulum: `references/kurulum.md`
- Güncelleme: `references/guncelleme.md`
- Dosya, yayın, referans ya da proje eklemek, ayar değiştirmek: `references/kayitlar.md`
- Medya bir projede görünmüyor, bir projenin işleri gelmiyor ya da bütün projelerde kullanılacak: `references/projeler.md`

## Sürüm denetimi

Medya ile ilgili her işte, bir konuşmada bir kez: canlı sayfanın `medya-surum` değerini bu skill'in `assets/sayfa/surum.json` dosyasındaki `surum` ile karşılaştır. Eldeki daha yeniyse asıl işi bitir, sonra kullanıcının istemesini beklemeden `references/guncelleme.md` dosyasını uygula ve bir cümleyle haber ver. Yalnız kod elle değiştirilmişse önce sor. Canlı sayfa daha yeniyse hiçbir şey yapma: eklenti eski kalmıştır, kullanıcıya Özelleştir > Eklentiler bölümünde güncelleme denetlemesini söyle.

## Değişmez kurallar

- Sayfayı herkese açma, paylaşma önerme. Açabilen herkes bütün dosyaları ve kayıtları görür.
- Kaydı ya da dosyayı kullanıcı istemeden silme. Güncelleme hiçbir kaydı, ayarı ya da proje talimatını değiştirmez.
- Tahminle "yayınlandı" kaydı yazma.
