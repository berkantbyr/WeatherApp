# WeatherApp

Basit bir hava durumu uygulaması. OpenWeatherMap API'sini kullanarak şehir adına göre anlık hava bilgilerini (sıcaklık, açıklama vb.) gösterir.

### Özellikler
- **Şehir bazlı arama**: Girilen şehrin anlık hava durumu
- **Türkçe içerik**: API çağrıları `lang=tr` parametresiyle Türkçe döner
- **Metrek cinsinden sıcaklık**: `units=metric`
- **Hata yönetimi**: Başarısız isteklerde kullanıcıya anlamlı hata mesajı

### Proje Yapısı
```
WeatherApp/
├─ index.html
├─ style.css
├─ main.js
├─ api.js
└─ img/
   └─ background.jpeg
```

### Kurulum
Bu proje statik bir web projesidir. Ekstra bağımlılık veya derleme adımı gerektirmez.

### Çalıştırma
- `index.html` dosyasını doğrudan tarayıcıda açın, veya
- Basit bir yerel sunucu ile çalıştırın:
  - VS Code Live Server eklentisi
  - Alternatif: `python -m http.server 5500` ve `http://localhost:5500`

### API Anahtarı
Uygulama `api.js` içinde OpenWeatherMap API anahtarı kullanır. Kendi anahtarınızı `this.key` alanına ekleyin.
```js
// api.js
class API {
  constructor() {
    this.url = "https://api.openweathermap.org/data/2.5/weather?q=";
    this.key = "<OPENWEATHER_API_KEY>"; // Buraya anahtarınızı ekleyin
  }
}
```
- Güvenlik notu: API anahtarını istemci tarafında saklamak gizli değildir. Üretimde bir arka uç/proxy üzerinden çağrı yapmayı ve oran sınırlaması eklemeyi düşünün.

### Kullanım
1. Sayfayı açın.
2. Bir şehir adı girin (örn. "İstanbul").
3. Hava durumu bilgileri ekranda görüntülenir.

### Hata Giderme
- **API hatası**: `response.ok` değilse hata fırlatılır. Anahtarınızın geçerli olduğundan ve limitleri aşmadığınızdan emin olun.
- **CORS/erişim sorunları**: Dosyayı yerelden açarken bazı tarayıcılarda kısıtlamalar olabilir; yerel sunucu kullanın.

### Teknolojiler
- HTML, CSS, JavaScript (Vanilla)
- OpenWeatherMap API

### Lisans
Lisans belirtilmemiştir. İhtiyaca göre bir `LICENSE` dosyası ekleyebilirsiniz.

