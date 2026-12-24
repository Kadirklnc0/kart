# NFC Kart

Panel: https://kadirklnc0.github.io/kart/panel.html

Dosyalar:

- `bankalar.js`: Banka listesi, IBAN'dan ve yazıdan banka bulma, link biçimi. İki sayfa da kullanır.
- `logolar/`: Banka logoları. Yeni banka eklemek için logoyu buraya koy, `bankalar.js` listesine bir satır ekle.

- **Android (Chrome):** Tür seç → bilgiyi gir → **Karta yaz** → kartı telefonun arkasına tut.
- **iPhone:** Web'den NFC yazılamaz. Paneli Safari'de aç → **Linki kopyala** → **NFC Tools** uygulaması → Yaz → Kayıt ekle → URL / URI → yapıştır → Yaz.
- `index.html`: IBAN kartlarının açtığı sayfa. Adresini değiştirme, dağıtılmış kartlar buraya bakıyor.
