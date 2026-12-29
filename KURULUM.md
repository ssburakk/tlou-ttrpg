# Kurulum

Site GitHub Pages'te, ortak masa Firebase'de çalışır. Aşağıdaki adımlar bir kez yapılır.

## 1. Firebase

[Firebase konsolunda](https://console.firebase.google.com) `adana-55749` projesini aç.

1. **Authentication > Sign-in method:** **Anonymous** ve **Google** seçeneklerini aç. Oyuncular Anonymous ile kendiliğinden girer, GM Google hesabıyla girer.
2. **Authentication > Settings > Authorized domains:** `ssburakk.github.io` adresini ekle.
3. **Firestore Database > Rules:** `firestore.rules` dosyasının tamamını yapıştır ve **Publish** de.

> 3. adımdan sonra eski site ortak masaya bağlanamaz. Oyunculara yeni adresi vermeye hazır olunca yap. Eski kayıtlar silinmez.

## 2. GitHub Pages

1. GitHub'da herkese açık bir depo oluştur ve bu klasörün içindekileri yükle. PDF'i ve `kitap/` klasörünü yükleme.
2. **Settings > Pages > Deploy from a branch** bölümünde `main` ve `/ (root)` seç.
3. Birkaç dakika sonra site `https://ssburakk.github.io/tlou-ttrpg/` adresinde açılır.

## 3. Kendini GM yap

1. Yayındaki sitede **GM > Google ile gir** de. Ekranda kullanıcı kimliğin görünür.
2. Firebase'de **Firestore Database > Data** bölümünde `yetki` koleksiyonunu aç. Belge kimliğine (Document ID) o kimliği yaz. İçine `ad` gibi herhangi bir alan ekle.
3. Siteyi yenile. Üstte "Ortak masa, GM" yazar.
4. Eski karakterler için **GM > Masa > Eski masadan aktar** de. Oyuncular kendi karakterlerinde **Bu karakter benim** düğmesine basar.

## Bilmen gerekenler

- Oyuncu kimliği tarayıcıda durur. Oyuncu cihaz değiştirir ya da tarayıcı verilerini silerse **GM > Parti > Bağı kaldır** de; yeni cihazında karakterini yeniden üstlenir.
- Adresi bilen herkes masadaki karakterleri görebilir ve kendi karakterini ekleyebilir. Başkasının karakterini değiştiremez, gizli sayfaları ve düşmanları göremez.
- Site `github.io` dışında açılırsa deneme modundadır, ortak masaya bağlanmaz.
