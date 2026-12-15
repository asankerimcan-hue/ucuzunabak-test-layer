# Mobil katman surum notlari (v16 ve sonrasi)

Kaynak: agend-test.src.js ve agend-test.css, derleme: python3 build.py, cikti agend-test.js. Yedekler: agend-test.vNN.js.

- v16: Katman tum mobil ziyaretcilere acik. Cerez ve parametre kapisi kalkti, test rozeti kalkti. Kapatma yalniz o sayfa gorunumunde ?agendtest=0.
- v17: Sofra listesinde sitenin ekledigi "Sepette %10 indirim" kutusu ayri grid hucresi oluyordu. Kutu kartin gorselinin icine kucuk kirmizi rozet olarak tasindi.
- v18: Kart rozetleri en fazla 2, gorselin sol ustunde tek satirda yan yana, ayni boyut ve hizada. Oncelik: indirim yuzdesi, Sepette %10 indirim, Yeni, Firsat. Kalp butonu sag alta alindi.
- v19: Logo 11 her yerde (header, menu, footer, sepet, favicon, apple-touch-icon), SVG satir ici. Ana sayfa slider'i mobilde geri geldi: yalniz dosya adinda veya alt metinde "-mobil-" gecen slaytlar, 4:3, 16 px kenar ve kose, noktalar altta. Mobil slayt yoksa slider gizli.
- v20: Slider mobilde bos kaliyordu. Owl bolum display:none iken kuruldugu icin slayt genisligi 0 kaldi. Bolum gorunur olunca owl yenilenir, data-src degeri src'ye aktarilir.
- v21 (15 Aralik 2026, QA madde 1/16): Urun detay. Fiyat altindaki "Peşin fiyatına 2 taksit" satirina "Taksitleri gör" baglantisi (44 px dokunma alani). Baglanti "Taksit seçenekleri" akordeonunu acar ve oraya kaydirir. Akordeon "Kargo ve iade koşulları" akordeonundan sonra gelir. Icerik: Peşin fiyatına 2 taksit, taksit tutari sayfadaki fiyatin yarisi (tek kurus kalirsa 1. ve 2. taksit ayri yazilir), toplam tutar peşin fiyatla ayni. Fiyat degisirse (varyasyon) metin yenilenir. Banka, faiz veya baska taksit sayisi yok. Figma ozellik cipleri: yalniz sitede dogru olan "Aynı gün kargo", "14 gün kolay iade", "1.000 TL üzeri kargo bedava" (Figmadaki hacim, malzeme ve ocak uyumu cipleri urune ozel iddia oldugu icin yok). Tahmini teslim ve Teknik ozellikler degismedi, veri yoksa gizli.

Testler: v21_test.py (WebKit iPhone 13, canli HTML'e v20 ve v21 enjekte edip karsilastirir), v20_slider_test.py, v19_test.py.
