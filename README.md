# Sportix — Bağımsız React mağaza projesi

Bu proje arkadaşınız için ayrı bir klasörde çalıştırılabilecek bağımsız bir React + Vite uygulamasıdır. Başka bir React projesine eklemeniz gerekmez.

## Gereksinimler

- Node.js 18 veya üzeri
- npm
- İnternet bağlantısı (ürün fotoğrafları Unsplash üzerinden yüklenir)

## Kurulum ve çalıştırma

1. ZIP dosyasını çıkartın.
2. Terminalde `sportix-standalone` klasörüne girin.
3. Aşağıdaki komutları sırayla çalıştırın:

```bash
npm install
npm run dev
```

4. Terminalde görünen yerel adresi tarayıcıda açın (genellikle `http://localhost:5173`).

## Üretim derlemesi

```bash
npm run build
npm run preview
```

## İçerik

- Responsive mağaza ana sayfası ve mobil menü
- Ürün arama ve kategori filtreleme
- Favori ürünler
- Sepete ekleme, adet artırma/azaltma ve ürün silme
- Sepet toplamı ve demo ödeme bildirimi
- Türkçe arayüz ve TL fiyatlandırma

## Önemli

Bu sürüm ön yüz demo mağazasıdır. Gerçek kullanıcı hesabı, sipariş kaydı, stok yönetimi ve ödeme almak için ayrıca backend/API ve bir ödeme sağlayıcısı entegrasyonu gerekir. Ürün görselleri harici Unsplash görsel bağlantılarından yüklenir.
