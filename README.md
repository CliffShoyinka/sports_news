# Sports News (TR/EN)

## Türkçe

- **Amaç**: Spor haberleri için modern bir tek sayfa arayüzü. Mor ve fosfor sarı tema, TR/EN dil desteği, canlı skor çubuğu, manşet carousel, puan durumu ve blog tarzı haber listesi.
- **Özellikler**:
  - **Header**: LOGO, dil ve tema seçici, profil ikonu, canlı skor çubuğu (7 kutucuk, spor branşı, skor, dakika, CANLI etiketi). Header tam genişlik (full-bleed) mor zemin, içeride 15px padding.
  - **Navigasyon**: Ana Sayfa, Futbol, Basketbol, Amerikan Futbolu menüleri; neon alt-çizgi animasyonlu hover.
  - **Carousel**: 10 slayt; sol/sağ oklarla 1 adım kaydırma; otomatik 10 sn’de bir ilerleme; altta tıklanabilir dot göstergeleri (kaçıncı slaytta olduğunuzu gösterir ve tıklayınca o slayta gider).
  - **Puan Durumu**: Tek tabloda üç branş için sekmeli görünüm; 20 takım (Team A, Team B, ...); sabit başlık, kaydırılabilir gövde.
  - **Haber Listesi**: Basit blog tarzı liste.
  - **Tema**: Aydınlık/Karanlık; karanlıkta puan durumu ve haber metinleri mor renkte.
  - **Erişilebilirlik**: Butonlarda `aria-label`, odak ve hover durumları, kontrastlı renkler.
- **Teknolojiler**: React 18, Vite 5, @vitejs/plugin-react, saf CSS.
- **Proje Çalıştırma**:
  ```bash
  npm install
  npm run dev
  # http://localhost:5173 (veya bir sonraki port)
  ```
- **Proje Yapısı**:
  - `src/App.jsx`: Ana sayfa bileşenleri (Header, LiveBar, Carousel, Standings, NewsList).
  - `src/i18n.jsx`: Basit i18n sağlayıcısı ve çeviriler.
  - `src/styles.css`: Tema değişkenleri ve tüm stiller.
  - `vite.config.js`, `index.html`: Vite yapılandırması ve giriş sayfası.
- **Özelleştirme İpuçları**:
  - Tema renkleri `:root` değişkenlerinden değiştirilebilir.
  - Canlı skor güncelleme periyodu `LiveBar` içinde `setInterval(4000ms)` ile ayarlanır.
  - Carousel otomatik ilerleme süresi `Carousel` içinde `setInterval(10000ms)` ile ayarlanır.

## English

- **Purpose**: A modern single-page UI for sports news. Purple + neon yellow theme, TR/EN i18n, live score ticker, headlines carousel, standings, and a blog-like news list.
- **Features**:
  - **Header**: LOGO, language and theme switcher, profile icon, live score bar (7 cards with sport, score, minute, and LIVE badge). Full-bleed purple background with 15px inner padding.
  - **Navigation**: Home, Football, Basketball, American Football with neon underline hover animation.
  - **Carousel**: 10 slides; one-step navigation with left/right arrows; auto-advances every 10s; clickable dot indicators that jump to any slide.
  - **Standings**: Single table with tabs for three sports; 20 teams; sticky header, scrollable body.
  - **News List**: Simple blog-like list.
  - **Theming**: Light/Dark; in dark mode, standings and news text turn purple for readability.
  - **Accessibility**: `aria-label`s, focus/hover states, solid contrast.
- **Tech Stack**: React 18, Vite 5, @vitejs/plugin-react, vanilla CSS.
- **Getting Started**:
  ```bash
  npm install
  npm run dev
  # open http://localhost:5173 (or the next free port)
  ```
- **Project Structure**:
  - `src/App.jsx`: Main page components (Header, LiveBar, Carousel, Standings, NewsList).
  - `src/i18n.jsx`: Minimal i18n provider and translations.
  - `src/styles.css`: Theme variables and all styles.
  - `vite.config.js`, `index.html`: Vite config and HTML entry.
- **Customization**:
  - Change theme colors via `:root` CSS variables.
  - Live score update interval in `LiveBar` (`setInterval(4000ms)`).
  - Carousel auto-advance interval in `Carousel` (`setInterval(10000ms)`).

## Notes on Code (Comments)
- In `src/App.jsx`, complex parts are documented with short English comments (theme syncing, live ticker updates, carousel auto-advance and dot navigation). 