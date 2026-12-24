# NFC Kart

Panel: https://kadirklnc0.github.io/kart/panel.html

- **Android (Chrome):** Tür seç → bilgiyi gir → **Karta yaz** → kartı telefonun arkasına tut.
- **iPhone:** Web'den NFC yazılamaz. Paneli Safari'de aç → **Linki kopyala** → **NFC Tools** uygulaması → Yaz → Kayıt ekle → URL / URI → yapıştır → Yaz.
- `index.html`: IBAN kartlarının açtığı sayfa. Adresini değiştirme, dağıtılmış kartlar buraya bakıyor.
- **Kilitleme:** "Yazınca kilitle" açıkken kart iki kez tutulur: önce yazılır, sonra aynı kart tekrar tutulunca kilitlenir. Kilitlenirken kart çekilirse bazı telefonlarda NFC donabilir. O zaman NFC'yi kapat, 15 saniye bekle, tekrar aç.
