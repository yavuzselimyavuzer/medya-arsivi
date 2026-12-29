# Dosya, yayın, referans ve ayar

Var olan bir kaydı değiştirmeden önce oku, sürüm numarasıyla yaz. Tarihler ISO biçiminde.

## Üretilen dosyayı eklemek

Ayarda `klasor: true` olan projenin dosyası ise ve sayfa klasörü okuyorsa: dosyayı proje klasörüne açık bir adla koymak yeter ("İş adı 1 - kapak v2.jpg"). Ayrıca yükleme, iki kez görünür.

Öteki her durumda:

1. Dosyayı sayfaya yükle (`upload_asset`). Dönen `opaque_id` dosyanın kimliğidir (`/_blob/` olmadan). Sınır dosya başına 32 MB, toplam 1 GB. Büyük videonun küçük bir kopyasını yap. Ses dosyası kabul edilmezse kapak görselli mp4 yap.
2. Videoda bir kareyi jpg olarak ayrıca yükle, kapak olur.
3. `medya` koleksiyonuna yeni kayıt yaz:

Örnekteki adlar yer tutucudur, kullanıcının gerçek adlarını yaz:

```json
{"proje": "Proje adı 2", "bolum": "Müşteri adı 1", "is": "Kapak", "ad": "v2, koyu zemin", "tur": "görsel",
 "dosya": "<yüklenen dosyanın kimliği>", "kapak": "<kapağın kimliği>", "tarih": "2027-01-05T14:30:00Z",
 "boyut": 184000, "en": 1080, "boy": 1920, "sure": 12.5, "durum": "", "asil": "<asıl büyük dosyanın yeri>"}
```

- Zorunlu: `proje`, `bolum`, `is`, `ad`, `tur` (`video`, `görsel`, `ses`), `dosya`, `tarih`.
- Aynı işin yeni sürümünde `proje`, `bolum`, `is` birebir aynı yazılır, `ad` sürümü anlatır. Eskisi silinmez, altında durur.
- `proje` için ayardaki adı kullan. Yeni bir ad yazılırsa sekmesi kendiliğinden açılır.
- `durum`: boş, `Yüklemeye hazır`, `Onaylı`, `Düzeltilecek`, `Seçilmedi`.

Her denemeyi değil, kullanıcıya gösterilen işleri ekle.

## Yayınlandı

Kullanıcı bir işi paylaştığını söyleyince `yayin` koleksiyonuna yaz: `{"medya": "<medya kaydının kimliği>", "yerler": [{"yer": "Instagram", "tarih": "2027-01-06", "link": "https://..."}]}`. Klasörden gelen dosyada `medya` yerine `"yol": "<klasördeki yolu>"`. Aynı işin kaydı varsa yeni kayıt açma, `yerler` listesine ekle.

## Klasörden gelen dosyanın yeri ve durumu

Kullanıcının sayfada verdiği yer ve durum `duzen` koleksiyonunda durur (`yol`, `proje`, `bolum`, `is`, `durum`). Bir işe devam etmeden önce bak: "Düzeltilecek" denmiş olabilir.

## Referanslar

Kullanıcının beğendiği bağlantı, görsel ve metinler `referans` koleksiyonundadır: `tur`, `link`, `metin`, `dosya`, `kapak`, `kime`, `ne` (liste), `sev` (beğendi mi), `dil`, `neden`, `tarih`. Yeni bir görsel, video ya da metin işine başlarken o işe ve kişiye ait olanlara bak. Bir referansı inceleyince gördüğünü kısa bir cümleyle `cikarim` alanına yazabilirsin, öbür alanlara dokunma.

## Proje, bölüm ya da iş türü eklemek

Yalnız `ayar/site` kaydını oku, ilgili listeye ekle, geri yaz. Biçimi `kurulum.md` içinde. Sayfanın koduna dokunma. Kullanıcı sayfayı yeniden açınca görünür.
