# Performans Optimizasyonları

Bu dosya, projede yapılan performans optimizasyonlarını detaylı olarak açıklar.

## Uygulanan Optimizasyonlar

### 1. GSAP Kaldırma & CSS Animasyonları

- GSAP kütüphanesi (~30KB gzipped) tamamen kaldırıldı
- Hero bileşenindeki tüm animasyonlar CSS `@keyframes` ile yeniden yazıldı
- `fadeInUp`, `fadeInLeft`, `fadeInScale`, `float` animasyonları eklendi
- `animation-delay` sınıflarıyla sıralı giriş efekti sağlandı
- Sürekli float animasyonu CSS `transform` bazlı — GPU hızlandırmalı

### 2. CLS (Cumulative Layout Shift) Düzeltmeleri

- NavbarClient'taki `mounted` state pattern'i kaldırıldı
- SSR'da `null` döndürme sorunu giderildi — navbar artık SSR'da da render ediliyor
- ~64px'lik layout shift tamamen çözüldü
- Tüm görsellerde `width/height` veya `fill` + `aspect-ratio` mevcut

### 3. Code Splitting & Lazy Loading

- `Footer` bileşeni `next/dynamic` ile lazy yükleniyor
- `FloatingContactButtons` bileşeni `next/dynamic` ile `ssr: false` olarak yükleniyor
- `References` ve `FavQ` bileşenleri `next/dynamic` + `Suspense` ile yükleniyor

### 4. İkon Kütüphanesi Konsolidasyonu

- `@fluentui/react-icons` (~50MB unpackaged) tamamen kaldırıldı
- Tüm ikonlar `lucide-react`'a taşındı (shadcn varsayılanıyla tutarlı)
- Tek ikon kütüphanesi — daha küçük bundle

### 5. Font Optimizasyonu

- `next/font/google` ile Geist Sans ve Geist Mono yükleniyor
- `display: "swap"` ile FOIT (Flash of Invisible Text) önlendi
- `subsets: ["latin", "latin-ext"]` — Türkçe karakterler (ğ, ü, ö, ş, ç, ı) için tam destek
- `preload: true` kritik font için, `preload: false` mono font için
- Fallback fontlar tanımlı: `system-ui, arial` / `monospace`

### 6. Resim Optimizasyonu

- Tüm görseller `next/image` bileşeni kullanıyor
- Hero görseli `priority` attribute'una sahip (LCP öğesi)
- Navbar logosu `priority` + `sizes="40px"` ile optimize edildi
- Referans logoları PNG/JPG → WebP formatına dönüştürüldü (~%50-70 boyut azalması)
- Image formats: AVIF > WebP sıralaması (`next.config.ts`)
- `minimumCacheTTL: 2592000` (30 gün) — gereksiz re-optimization önlendi
- `navbarbackground.png` (dekoratif, %5 opacity) kaldırıldı — gereksiz ağ isteği

### 7. Ağ Optimizasyonları

- `<link rel="preconnect">` Unsplash görselleri için eklendi
- `<link rel="dns-prefetch">` Unsplash için eklendi
- Statik varlıklara `Cache-Control: public, max-age=31536000, immutable` header'ı
- `/_next/static/` dosyalarına uzun süreli cache header'ı

### 8. CSS Optimizasyonu

- Dark mode CSS değişkenleri kaldırıldı (kullanılmıyordu)
- Sidebar CSS değişkenleri kaldırıldı (sidebar yok)
- Tailwind v4 JIT — kullanılmayan CSS otomatik tree-shake
- FloatingContactButtons'ta `animate-ping` → `animate-pulse` (daha hafif CPU)

### 9. Bağımlılık Temizliği

Kaldırılan paketler:

- `gsap` — CSS animasyonlarıyla değiştirildi
- `@fluentui/react-icons` — lucide-react ile değiştirildi
- `@lottiefiles/dotlottie-react` — kullanılmıyordu
- `next-themes` — kullanılmıyordu
- `@radix-ui/react-dialog`, `@hookform/resolvers`, `react-hook-form`, `zod`
- `cmdk`, `input-otp`, `react-day-picker`, `date-fns`
- `react-resizable-panels`, `sonner`, `vaul`

38 kullanılmayan shadcn UI bileşen dosyası silindi (42'den 4'ü kaldı: button, navigation-menu, sheet, tooltip).

### 10. Next.js Konfigürasyonu

- React Compiler aktif
- Gzip/Brotli sıkıştırma aktif
- Production source maps kapalı
- Custom `headers()` fonksiyonu ile static asset cache

## Core Web Vitals Hedefleri

- **LCP**: < 2.5s (Hero görseli `priority` + AVIF + preload)
- **INP**: < 200ms (GSAP kaldırıldı, daha az JS)
- **CLS**: < 0.1 (NavbarClient CLS düzeltmesi, sabit boyutlu görseller)

## Test Etme

```bash
npm run build
npm run start
# Chrome DevTools > Lighthouse
# https://pagespeed.web.dev
```
