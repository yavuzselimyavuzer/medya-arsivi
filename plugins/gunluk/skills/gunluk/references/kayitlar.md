# Kayıtlar

Var olan bir kaydı değiştirmeden önce oku, aracın istediği sürüm numarasını ver.

## İş eklemek: `isler/<kimlik>`

Her iş ayrı kayıttır. Kimlik kısa, küçük harfli, Türkçe karaktersiz ve tektir: `logo-secimi-1`. Aynı soruyu yeniden soracaksan yeni kimlik aç (`logo-secimi-2`), yoksa eski cevap yeni sorunun cevabı sanılır. Eklemeden önce `isler` listesine bak, aynı iş varsa ikinciyi açma.

| Alan | Ne |
|---|---|
| `tur` | aşağıdaki türlerden biri (zorunlu) |
| `baslik` | kısa, tek başına anlaşılır soru ya da iş (zorunlu) |
| `eklendi` | şimdiki zaman, milisaniye (sayı, zorunlu) |
| `alt` | bir iki cümle açıklama |
| `proje` | işin geldiği projenin adı |
| `sira` | küçük sayı üstte durur, acil işler için |
| `resimler` | yüklenen görsellerin kimlikleri: `["..."]` |
| `video` | `{"dosya": "kimlik", "kapak": "kimlik"}` |
| `metin`, `metinAd` | kopyalanacak metin ve düğmesinin adı |
| `linkler` | `[{"ad": "Sayfayı aç", "url": "https://..."}]` |

Türler:

- `karar`: seçenekli soru. `secenekler`: `[{"ad": "Mavi", "not": "Daha sakin", "resim": "kimlik"}]`. Harfler (A, B, C) kendiliğinden konur. Bütün seçeneklerin `resim`i varsa görselli kart olur. En çok dört seçenek ver, önerdiğini `not` alanında söyle.
- `soru`: tek dokunuşluk soru. Seçenek yazılmazsa Evet ve Hayır çıkar. `secenekler`: `["Olur", "Sonra"]`
- `yap`: kullanıcının kendi yapacağı iş. Düğme "Yaptım", `dugme` ile değişir.
- `paylas`: paylaşılmaya hazır içerik. Görseli, metni ve bağlantısıyla durur, düğme "Paylaştım".
- `tarih`: günü belli olan şey. `zaman`: `"2027-01-05"` ya da `"2027-01-05T18:00"`.
- `fikir`: "Yapalım" ya da "Geçelim" denecek öneri.
- `bekleyen`: başkasından beklenen cevap, düğmesi yok.

Görsel ve videoyu önce sayfaya yükle, dönen kimliği (`opaque_id`) kayda yaz. Dosya başına 32 MB sınırı var, büyük videonun küçük kopyasını koy. `https` ile başlamayan bağlantı görünmez.

Az ve net tut: yalnız kullanıcıyı gerçekten bekleyen işi ekle. Senin yapabileceğin işi ona yazma.

## Seçimleri işlemek ("Günlük'e bak" ya da "Günlük'ten seçimler" yorumu)

1. `isler` ve `secimler` koleksiyonlarını oku (liste sayfa sayfa gelir, hepsini al). Yorumla geldiyse yorumdaki kısaltılmış metne değil `secimler` kaydına bak.
2. İşlenecek olanlar: işi `bitti` olmayan ve `secim` ya da `not` alanı dolu olanlar. `secim` boş ve `not` boşsa kullanıcı geri almıştır, atla. `cevaplar/<kimlik>` kaydının `zaman`ı seçimin `zaman`ından yeniyse zaten cevaplanmıştır, atla.
3. Bu projenin ve bu konuşmanın yapabileceği işi yap. Başka projenin işiyse `cevaplar` yazma, olduğu yerde bırak ve kullanıcıya hangi projede söylemesi gerektiğini bir cümleyle söyle.
4. İş sürüyorsa ya da nota cevap verecek bir şey varsa `cevaplar/<kimlik>` yaz: `{"metin": "Kısa cevap", "zaman": <şimdi, milisaniye>}`. Seçim artık geri alınamıyorsa `"kilit": true` ekle.
5. Bittiyse işi kapat: `isler/<kimlik>` kaydına `{"bitti": true, "bittiZaman": <şimdi>}` birleştir. Kayıt silinmez, listeden kalkar.
6. Cevaptan yeni bir soru doğduysa yeni kimlikle yeni iş aç.

Seçimleri (`secimler`) kullanıcı yazar. Sen değiştirme, silme, onun yerine seçim yazma. Konuşmada verilen bir cevap varsa işi yapıp yalnız işi kapat.

`tarih` işlerinin zamanı geçtiyse olup olmadığını denetle, sonra kapat.

## Ayar: `ayar/site`

`kontrol`: yalnız zamanlanmış bir "Günlük'e bak" görevi varsa, saatini söyleyen kısa metin.
