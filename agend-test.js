/* AGEND test katmani v8 (6 Aralik 2026), ucuzunabak.com mobil v2.
   v8: QA turu 5 kapsam disi maddeleri 10, 11, 18, 19 ve 20. Uyelik sayfalari, sepet ve odeme gorunumu, 404, arama oneri katmani (Figma 12), anasayfa Figma 04 farklari.
   v7: QA turu 4 N2-N4, cekmece kaldir alani ve 16 px grid, Bize ulasin tel dokunma alani.
   v6: QA turu 3 N1, header mini sepet cekmecesi kapali kalsin, yalnizca sepet ikonuna dokununca acilsin.
   v5: QA turu 2 duzeltmeleri: sepet sayac rozeti, WhatsApp ile sor numarasi, mini sepet gorunumu, Sepetim rozeti, Markalarimiz kaydiricisi, iade metin boyutu, yuzer WhatsApp adresi, breadcrumb ve AGEND TEST yazisi, Bize ulasin tel baglantilari.
   v4: QA turu 1 duzeltmeleri: sepete ekle cubugu (jQuery tetikleme), ayni kokenli linkler, filtre ve sirala panelleri, liste hizasi, sonucsuz arama, icerik sayfalari, kontrast, dokunma alanlari.
   v3: cerez alti sayfa ve WhatsApp, vitrin cipi araligi, marka kareleri, filtre cubugu, kargo ve iade akordeonu.
   v2: logo 11 (gomulu SVG), urun galerisi kucuk resimleri, benzer urunler, yeni footer, vitrinde LEGO sekmesi gizli.
   Calisma: yalnizca ?agendtest=1 (cerez yazar, 7 gun) ya da agendtest=1 cerezi varken.
   ?agendtest=0 cerezi siler. Cerez yoksa hicbir sey yapmaz, CSS de eklenmez. */
(function () {
  'use strict';
  var COOKIE = 'agendtest';
  try {
    var m = /[?&]agendtest=([01])(?:&|$)/.exec(location.search);
    var sec = location.protocol === 'https:' ? '; Secure' : '';
    if (m && m[1] === '1') document.cookie = COOKIE + '=1; path=/; max-age=604800; SameSite=Lax' + sec;
    if (m && m[1] === '0') { document.cookie = COOKIE + '=; path=/; max-age=0; SameSite=Lax' + sec; return; }
    if (!/(?:^|;\s*)agendtest=1(?:;|$)/.test(document.cookie)) return;
  } catch (e) { return; }
  /* yalnizca mobil genislik: masaustu sablonu farkli, bu katman ona gore yazilmadi */
  if (window.matchMedia && !window.matchMedia('(max-width: 900px)').matches) return;

  var CSS = ".agend-test:not(#ua_):not(#ua__){--ua-red:#E3262E;--ua-red2:#B81D24;--ua-yel:#FFC629;--ua-yel2:#FFD84A;--ua-gray:#F0F0F0;--ua-navy:#1B1F2A;--ua-mut:rgba(27,31,42,.7);--ua-redt:#C81E25;--ua-line:#E6E6E6;--ua-tint:#FDECEC;--ua-pjs:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',sans-serif;--ua-fre:'Fredoka','Plus Jakarta Sans',system-ui,sans-serif}\n.agend-test:not(#ua_):not(#ua__) body{font-family:var(--ua-pjs)!important;color:var(--ua-navy);background:#fff;-webkit-font-smoothing:antialiased}\n.agend-test:not(#ua_):not(#ua__) body :is(a,span,div,p,h1,h2,h3,h4,li,input,button,strong,b,label,select,textarea,td,th):not([class*=\"fa-\"]):not(.fa){font-family:var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__) .ua-fre{font-family:var(--ua-fre)!important}\n.agend-test:not(#ua_):not(#ua__) #header{background:#fff!important;height:auto!important;box-shadow:none!important;border-bottom:1px solid var(--ua-line);z-index:1000}\n.agend-test:not(#ua_):not(#ua__) #ua-band{height:32px;background:var(--ua-navy);color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font:600 13px/1 var(--ua-pjs);letter-spacing:-.01em}\n.agend-test:not(#ua_):not(#ua__) #ua-band svg{width:18px;height:18px;flex:none}\n.agend-test:not(#ua_):not(#ua__) #header .headerContent{height:56px!important;position:relative!important;background:#fff!important;padding:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-has-search #header .headerContent{height:116px!important}\n.agend-test:not(#ua_):not(#ua__) #header .mobilMenuAcButton{left:12px!important;top:10px!important;width:36px!important;height:36px!important;display:block!important;background:center/24px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M4 6h16M4 12h16M4 18h16'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) #header .mobilMenuAcButton *{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #header #logo{position:absolute!important;left:54px!important;top:8px!important;height:40px!important;width:auto!important;margin:0!important;padding:0!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__) #header #logo a{display:flex!important;align-items:center;height:40px!important;padding:0!important}\n.agend-test:not(#ua_):not(#ua__) #header #logo img{height:34px!important;width:auto!important;position:static!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick{right:12px!important;top:10px!important;width:36px!important;height:36px!important;background:center/24px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick>i{opacity:0!important;width:36px!important;height:36px!important;line-height:36px!important;display:block!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick #divHeaderCart{top:2px!important;right:0!important;left:auto!important}\n.agend-test:not(#ua_):not(#ua__) #header .sepetUrunSayisi{background:var(--ua-red)!important;color:#fff!important;border-radius:9px!important;min-width:18px!important;height:18px!important;line-height:18px!important;font:700 11px/18px var(--ua-pjs)!important;text-align:center;padding:0 4px!important;border:2px solid #fff;box-sizing:content-box}\n.agend-test:not(#ua_):not(#ua__) #ua-hfav{position:absolute;right:54px;top:10px;width:36px;height:36px;background:center/24px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\");border:0;padding:0;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) #header .arabtn{right:96px!important;top:10px!important;width:36px!important;height:36px!important;background:center/24px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) #header .arabtn i{opacity:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-has-search #header .arabtn{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-has-search #divTopProductSearch{display:block!important;position:absolute!important;left:16px!important;right:16px!important;top:62px!important;width:auto!important;height:46px!important;margin:0!important;padding:0!important;background:none!important}\n.agend-test:not(#ua_):not(#ua__) #divTopProductSearch #txtbxArama{width:100%!important;height:46px!important;border:0!important;border-radius:14px!important;background:var(--ua-gray) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-opacity='.65' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\") 14px center/22px no-repeat!important;padding:0 14px 0 46px!important;font:500 15px var(--ua-pjs)!important;color:var(--ua-navy)!important;box-shadow:none!important;outline:0}\n.agend-test:not(#ua_):not(#ua__) #divTopProductSearch #txtbxArama::placeholder{color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #divTopProductSearch #btnKelimeAra{left:0!important;right:auto!important;top:0!important;width:46px!important;height:46px!important;opacity:0!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead{height:64px!important;border-top:1px solid var(--ua-line)!important;box-shadow:none!important;background:#fff!important;padding-bottom:env(safe-area-inset-bottom)}\n.agend-test:not(#ua_):not(#ua__) .bottomHead ul{display:flex!important;height:64px;margin:0!important;padding:0!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li{flex:1 1 0!important;width:auto!important;float:none!important;list-style:none;height:64px!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li.welcC{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li>a{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:64px!important;color:var(--ua-navy)!important;text-decoration:none}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li>a>i{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li>a::before{content:\"\";width:24px;height:24px;background:var(--ua-navy);-webkit-mask:var(--ua-ico) center/24px no-repeat;mask:var(--ua-ico) center/24px no-repeat}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li>a>span{font:600 12px/1 var(--ua-pjs)!important;color:inherit!important;position:static!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li.ua-active>a{color:var(--ua-red)!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead li.ua-active>a::before{background:var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__) .bottomHead .favNum{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .bottomHead .homeC{--ua-ico:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M4 10l8-6 8 6v10H4z'/%3E%3Cpath d='M10 20v-5h4v5'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) .bottomHead .ua-catC{--ua-ico:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2'%3E%3Crect x='4' y='4' width='6.5' height='6.5' rx='1.5'/%3E%3Crect x='13.5' y='4' width='6.5' height='6.5' rx='1.5'/%3E%3Crect x='4' y='13.5' width='6.5' height='6.5' rx='1.5'/%3E%3Crect x='13.5' y='13.5' width='6.5' height='6.5' rx='1.5'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) .bottomHead .ua-srcC{--ua-ico:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) .bottomHead .favoC{--ua-ico:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) .bottomHead .cartC{--ua-ico:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) body{padding-bottom:64px}\n.agend-test:not(#ua_):not(#ua__) #back-to-top{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .whatsBtn{bottom:80px!important;right:12px!important;width:48px!important;height:48px!important;border-radius:50%!important;box-shadow:0 2px 8px rgba(27,31,42,.18)!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .whatsBtn{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari{left:12px!important;right:12px!important;width:auto!important;bottom:76px!important;border-radius:14px!important;background:var(--ua-navy)!important;padding:12px 36px 12px 14px!important;box-shadow:0 4px 16px rgba(27,31,42,.25)!important;height:auto!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari .title{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari p{font:500 12px/1.45 var(--ua-pjs)!important;color:#fff!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari p a{color:var(--ua-yel)!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari .closeBtn{top:10px!important;right:12px!important;color:#fff!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #cerekKullanimUyari{bottom:96px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:0 16px}\n.agend-test:not(#ua_):not(#ua__) .ua-scroll::-webkit-scrollbar{display:none}\n.agend-test:not(#ua_):not(#ua__) .ua-chip{flex:none;display:inline-flex;align-items:center;height:36px;padding:0 16px;border:1px solid var(--ua-line);border-radius:18px;background:#fff;color:var(--ua-navy)!important;font:600 14px/1 var(--ua-pjs)!important;text-decoration:none!important;white-space:nowrap}\n.agend-test:not(#ua_):not(#ua__) .ua-chip.is-on{background:var(--ua-red);border-color:var(--ua-red);color:#fff!important}\n.agend-test:not(#ua_):not(#ua__) .ua-sec-h{display:flex;align-items:center;justify-content:space-between;padding:0 16px;margin:0 0 12px}\n.agend-test:not(#ua_):not(#ua__) .ua-sec-h h2{margin:0!important;padding:0!important;font:800 21px/1.2 var(--ua-pjs)!important;letter-spacing:-.02em;color:var(--ua-navy)!important;text-align:left!important;text-transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-more{display:inline-flex;align-items:center;gap:4px;color:var(--ua-redt)!important;font:700 14px/1 var(--ua-pjs)!important;text-decoration:none!important;background:none;border:0;padding:6px 0;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) .ua-more::after{content:\"\";width:16px;height:16px;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 5l7 7-7 7'/%3E%3C/svg%3E\") center/16px no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 5l7 7-7 7'/%3E%3C/svg%3E\") center/16px no-repeat}\n.agend-test:not(#ua_):not(#ua__) .ua-cats{gap:12px;padding-bottom:4px}\n.agend-test:not(#ua_):not(#ua__) .ua-cat{flex:none;width:72px;display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none!important;color:var(--ua-navy)!important;background:none;border:0;padding:0;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) .ua-cat__img{width:68px;height:68px;border-radius:50%;border:1px solid var(--ua-line);background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}\n.agend-test:not(#ua_):not(#ua__) .ua-cat__img img{width:54px;height:54px;object-fit:contain}\n.agend-test:not(#ua_):not(#ua__) .ua-cat__img.is-ico{background:var(--ua-gray);border-color:var(--ua-gray)}\n.agend-test:not(#ua_):not(#ua__) .ua-cat__img.is-red{background:var(--ua-red);border-color:var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__) .ua-cat__img svg{width:26px;height:26px}\n.agend-test:not(#ua_):not(#ua__) .ua-cat__t{font:600 12.5px/1.25 var(--ua-pjs)!important;text-align:center;color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-trust{gap:10px;padding-bottom:2px}\n.agend-test:not(#ua_):not(#ua__) .ua-tc{flex:none;display:flex;align-items:center;gap:10px;min-width:176px;padding:12px;border:1px solid var(--ua-line);border-radius:14px;background:#fff;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) .ua-tc__i{width:40px;height:40px;border-radius:50%;background:var(--ua-tint);display:flex;align-items:center;justify-content:center;flex:none}\n.agend-test:not(#ua_):not(#ua__) .ua-tc__i svg{width:22px;height:22px}\n.agend-test:not(#ua_):not(#ua__) .ua-tc b{display:block;font:700 14px/1.25 var(--ua-pjs)!important;color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-tc small{display:block;font:500 12px/1.3 var(--ua-pjs)!important;color:var(--ua-mut);margin-top:2px}\n.agend-test:not(#ua_):not(#ua__) .productItem{background:#fff!important;border:1px solid #ECECEC!important;border-radius:16px!important;box-shadow:none!important;overflow:hidden;position:relative!important;padding:0 0 12px!important;height:auto!important;margin:0!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) .productItem:hover{border-color:#ECECEC!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productImage{margin:8px 8px 0!important;border-radius:12px!important;overflow:hidden;background:#fff!important;border:0!important;height:auto!important;aspect-ratio:1/1;position:relative!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productImage a{display:block!important;height:100%!important;width:100%!important;position:relative!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productImage img{width:100%!important;height:100%!important;object-fit:contain!important;position:absolute!important;inset:0!important;top:0!important;left:0!important;transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productDetail{padding:10px 12px 0!important;height:auto!important;text-align:left!important;position:static!important;display:flex!important;flex-direction:column;background:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productName{height:36px!important;margin:0 0 8px!important;padding:0!important;text-align:left!important;overflow:hidden}\n.agend-test:not(#ua_):not(#ua__) .productItem .productName a{font:600 13.5px/18px var(--ua-pjs)!important;color:var(--ua-navy)!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal!important;text-overflow:clip!important;text-align:left!important;height:auto!important;text-transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productPrice{display:flex!important;flex-direction:column;align-items:flex-start;gap:1px;height:auto!important;min-height:38px;margin:0 0 10px!important;padding:0!important;text-align:left!important;position:static!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .regularPrice{order:1;height:auto!important;margin:0!important;position:static!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .regularPriceSpan{font:600 12px/1.2 var(--ua-pjs)!important;color:var(--ua-mut)!important;text-decoration:line-through!important;position:static!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .discountPrice{order:2;height:auto!important;margin:0!important;position:static!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .discountPriceSpan{font:800 17px/1.2 var(--ua-pjs)!important;color:var(--ua-red)!important;letter-spacing:-.01em;position:static!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .discountKdv{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productFaMyEx{position:static!important;display:block!important;margin:0!important;padding:0!important;height:auto!important;width:auto!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .mycartIcon{position:static!important;display:block!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;background:none!important;inset:auto!important;opacity:1!important;visibility:visible!important;transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .btnAddToCart,.agend-test:not(#ua_):not(#ua__) .productItem .ua-notify{display:flex!important;align-items:center;justify-content:center;width:100%!important;height:40px!important;border-radius:10px!important;background:var(--ua-red)!important;color:#fff!important;border:0!important;padding:0!important;margin:0!important;text-decoration:none!important;box-sizing:border-box;position:static!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .btnAddToCart:active{background:var(--ua-red2)!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .btnAddToCart span,.agend-test:not(#ua_):not(#ua__) .productItem .ua-notify{font:700 14px/1 var(--ua-pjs)!important;color:#fff!important;text-transform:none!important;letter-spacing:0!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .btnAddToCart i{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .ua-notify{background:#fff!important;color:var(--ua-red)!important;border:1.5px solid var(--ua-red)!important;margin-top:auto!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .favori{position:absolute!important;top:14px!important;right:14px!important;width:34px!important;height:34px!important;z-index:5;margin:0!important;padding:0!important;display:block!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .favori a{display:block!important;width:34px!important;height:34px!important;border-radius:50%!important;background:#fff center/20px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\")!important;font-size:0!important;color:transparent!important;text-indent:-999px;overflow:hidden;box-shadow:0 1px 4px rgba(27,31,42,.12)!important;padding:0!important;margin:0!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .favori a.listfavoriAktif,.agend-test:not(#ua_):not(#ua__) .productItem .favori a.favoriAktif{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23E3262E' stroke='%23E3262E' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\")!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .favori a::before,.agend-test:not(#ua_):not(#ua__) .productItem .favori a::after{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productIcon,.agend-test:not(#ua_):not(#ua__) .productItem .cargoIcon,.agend-test:not(#ua_):not(#ua__) .productItem .examineIcon,.agend-test:not(#ua_):not(#ua__) .productItem .rating,.agend-test:not(#ua_):not(#ua__) .productItem .bestSellerIcon{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productYeInUcFi{position:absolute!important;top:14px!important;left:14px!important;display:flex!important;flex-direction:column;gap:4px;z-index:4;width:auto!important;height:auto!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .productYeInUcFi>div{position:static!important;width:auto!important;height:auto!important;margin:0!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .discountIcon{display:inline-flex!important;align-items:center;height:24px!important;padding:0 9px!important;border-radius:12px!important;background:var(--ua-yel)!important;width:auto!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .discountIcon span{font:600 13px/1 var(--ua-fre)!important;color:var(--ua-navy)!important;position:static!important;display:inline!important;background:none!important;padding:0!important;margin:0!important;width:auto!important;height:auto!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .discountIcon span:empty,.agend-test:not(#ua_):not(#ua__) .productItem .discountIcon .discountIcon_s2,.agend-test:not(#ua_):not(#ua__) .productItem .discountIcon .discountIconDetail{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .newIcon,.agend-test:not(#ua_):not(#ua__) .productItem .firsatIcon{display:inline-flex!important;align-items:center;height:22px!important;padding:0 8px!important;border-radius:11px!important;background:var(--ua-navy)!important;color:#fff!important;font:600 11.5px/1 var(--ua-pjs)!important;width:auto!important;text-indent:0!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .firsatIcon{background:var(--ua-red)!important}\n.agend-test:not(#ua_):not(#ua__) .productItem.StokYok .productImage img{opacity:.5}\n.agend-test:not(#ua_):not(#ua__) .productItem .TukendiIco{position:absolute!important;top:14px!important;left:14px!important;z-index:6;width:auto!important;height:24px!important;padding:0 10px!important;border-radius:12px!important;background:var(--ua-navy)!important;display:inline-flex!important;align-items:center;text-decoration:none!important;inset:14px auto auto 14px!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .TukendiIco span{text-transform:none!important;font:600 12.5px/1 var(--ua-fre)!important;color:#fff!important;position:static!important;background:none!important;padding:0!important;width:auto!important;height:auto!important;transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .ItemOrj{max-width:none!important;padding:0!important;margin:0!important;height:auto!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-home #formGlobal{background:var(--ua-gray)}\n.agend-test:not(#ua_):not(#ua__).ua-home #sliderblok_0,.agend-test:not(#ua_):not(#ua__).ua-home #boshtml_1,.agend-test:not(#ua_):not(#ua__).ua-home #boshtml_17{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #ua-top{background:#fff;padding:14px 0 18px;border-bottom:1px solid var(--ua-line)}\n.agend-test:not(#ua_):not(#ua__) #ua-top .ua-chips{margin-bottom:22px}\n.agend-test:not(#ua_):not(#ua__) #ua-top .ua-cats{margin-bottom:16px}\n.agend-test:not(#ua_):not(#ua__).ua-home section.landing-block{background:transparent!important}\n.agend-test:not(#ua_):not(#ua__).ua-home section.ua-hsec{padding:24px 0 4px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-home section.ua-hsec .ticiContainer{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-home section.landing-block[id^=\"urunblok_\"] .owl-stage{display:flex!important}\n.agend-test:not(#ua_):not(#ua__).ua-home section.landing-block[id^=\"urunblok_\"] .owl-item{display:flex!important}\n.agend-test:not(#ua_):not(#ua__).ua-home section.landing-block[id^=\"urunblok_\"] .owl-item>*{width:100%}\n.agend-test:not(#ua_):not(#ua__).ua-home section.landing-block[id^=\"urunblok_\"] .owl-nav,.agend-test:not(#ua_):not(#ua__).ua-home section.landing-block[id^=\"urunblok_\"] .owl-dots{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-home .noSliderProduct .ProductList{display:grid!important;grid-template-columns:1fr 1fr;gap:12px;width:auto!important;margin:0!important;padding:0 4px!important}\n.agend-test:not(#ua_):not(#ua__).ua-home .noSliderProduct .ProductList::before,.agend-test:not(#ua_):not(#ua__).ua-home .noSliderProduct .ProductList::after{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-home .noSliderProduct .ItemOrj{width:auto!important;max-width:none!important;float:none!important;display:flex}\n.agend-test:not(#ua_):not(#ua__).ua-home .noSliderProduct .productItem{width:100%!important;display:flex!important;flex-direction:column}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead{height:auto!important;padding:4px 0 14px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead ul{display:flex!important;gap:8px;overflow-x:auto;padding:0 12px!important;margin:0!important;height:auto!important;justify-content:flex-start!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li{float:none!important;margin:0!important;padding:0!important;width:auto!important;border:0!important;background:none!important;list-style:none}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li a{display:inline-flex!important;align-items:center;height:36px!important;padding:0 16px!important;border:1px solid var(--ua-line)!important;border-radius:18px!important;background:#fff!important;color:var(--ua-navy)!important;font:600 14px/1 var(--ua-pjs)!important;text-transform:none!important;white-space:nowrap;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li a::after,.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li a::before{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li.ticimaxTabHead_active a{background:var(--ua-navy)!important;border-color:var(--ua-navy)!important;color:#fff!important}\n.agend-test:not(#ua_):not(#ua__).ua-home #boshtml_18{background:#fff!important;margin:24px 0 0!important;padding:20px 16px!important}\n.agend-test:not(#ua_):not(#ua__).ua-home #boshtml_18 *{font-family:var(--ua-pjs)!important;color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__).ua-home #boshtml_18 h1,.agend-test:not(#ua_):not(#ua__).ua-home #boshtml_18 h2{font:800 18px/1.3 var(--ua-pjs)!important;text-align:left!important}\n.agend-test:not(#ua_):not(#ua__).ua-home #boshtml_18 p{font:500 14px/1.55 var(--ua-pjs)!important;text-align:left!important}\n.agend-test:not(#ua_):not(#ua__).ua-home #markaslider_16{background:#fff!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #divIcerik{padding-top:0!important;background:var(--ua-gray)}\n.agend-test:not(#ua_):not(#ua__).ua-list #divCenterBlock{padding:0!important;width:100%!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .categoryTitle{background:#fff;padding:10px 0 12px!important;height:auto!important;margin:0!important;border-bottom:1px solid var(--ua-line)}\n.agend-test:not(#ua_):not(#ua__) .breadcrumb{height:auto!important;line-height:1.3!important;padding:0 16px!important;margin:0!important;background:none!important;display:flex!important;flex-wrap:wrap;gap:4px}\n.agend-test:not(#ua_):not(#ua__) .breadcrumb li{font-size:0!important;height:auto!important;line-height:1.3!important;float:none!important;padding:0!important}\n.agend-test:not(#ua_):not(#ua__) .breadcrumb li a,.agend-test:not(#ua_):not(#ua__) .breadcrumb li span{font:500 12px/1.3 var(--ua-pjs)!important;color:var(--ua-mut)!important;height:auto!important;line-height:1.3!important;text-transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .breadcrumb li+li::before{content:\"/\";color:var(--ua-mut);font:500 12px/1.3 var(--ua-pjs);margin:0 4px 0 0}\n.agend-test:not(#ua_):not(#ua__) .breadcrumb li::after,.agend-test:not(#ua_):not(#ua__) .breadcrumb li a::after,.agend-test:not(#ua_):not(#ua__) .breadcrumb li a::before{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .breadcrumb li:last-child span{color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__) .ua-ltitle{padding:6px 16px 0}\n.agend-test:not(#ua_):not(#ua__) .ua-ltitle small{display:block;font:500 12px/1.3 var(--ua-pjs);color:var(--ua-mut);margin-bottom:2px}\n.agend-test:not(#ua_):not(#ua__) .ua-ltitle h1{margin:0!important;font:800 26px/1.2 var(--ua-pjs)!important;letter-spacing:-.02em;color:var(--ua-navy)!important;text-transform:none!important;text-align:left!important}\n.agend-test:not(#ua_):not(#ua__) .ua-lchips{margin:12px 0 0}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst{padding:12px 16px 0!important;height:auto!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn{display:flex!important;gap:10px;width:100%!important;height:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn>a.button{flex:1 1 0;display:flex!important;align-items:center;justify-content:center;gap:8px;height:46px!important;border:1px solid var(--ua-navy)!important;border-radius:12px!important;background:#fff!important;color:var(--ua-navy)!important;font:700 15px/1 var(--ua-pjs)!important;text-transform:none!important;width:auto!important;margin:0!important;box-shadow:none!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn>a.button::before{content:\"\";width:20px;height:20px;background:var(--ua-navy);-webkit-mask:var(--ua-ico) center/20px no-repeat;mask:var(--ua-ico) center/20px no-repeat}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterBtn{order:1;--ua-ico:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M4 7h10M18 7h2M4 17h4M12 17h8'/%3E%3Ccircle cx='16' cy='7' r='2'/%3E%3Ccircle cx='10' cy='17' r='2'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilSiralamBtn{order:2;--ua-ico:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn>a.button i{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .ProductListContent{padding:12px!important;margin:0!important;width:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #ProductPageProductList{display:grid!important;grid-template-columns:1fr 1fr;gap:12px;width:auto!important;margin:0!important;padding:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #ProductPageProductList::before,.agend-test:not(#ua_):not(#ua__).ua-list #ProductPageProductList::after{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #ProductPageProductList .ItemOrj{width:auto!important;float:none!important;display:flex}\n.agend-test:not(#ua_):not(#ua__).ua-list #ProductPageProductList .productItem{width:100%!important;display:flex!important;flex-direction:column}\n.agend-test:not(#ua_):not(#ua__).ua-list .productItem .productDetail{flex:1}\n.agend-test:not(#ua_):not(#ua__) .ua-soldh{grid-column:1/-1;padding:12px 4px 0}\n.agend-test:not(#ua_):not(#ua__) .ua-soldh b{display:block;font:800 18px/1.3 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-soldh small{display:block;font:500 13px/1.4 var(--ua-pjs);color:var(--ua-mut);margin-top:2px}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaAlt{height:auto!important;padding:4px 16px 20px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) .pageNumber{height:auto!important;margin:0!important;padding:0!important}\n.agend-test:not(#ua_):not(#ua__) .pageNumber .pageBorder{display:flex!important;justify-content:center;gap:8px;width:auto!important;float:none!important;margin:0!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__) .pageNumber .pageBorder a{min-width:44px!important;height:44px!important;line-height:44px!important;border-radius:12px!important;border:1px solid var(--ua-line)!important;background:#fff!important;color:var(--ua-navy)!important;font:700 15px/44px var(--ua-pjs)!important;text-align:center;padding:0 10px!important;margin:0!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__) .pageNumber .pageBorder a.SelectedSayfa{background:var(--ua-navy)!important;border-color:var(--ua-navy)!important;color:#fff!important}\n.agend-test:not(#ua_):not(#ua__) #ua-ltrust{padding:4px 0 24px;background:var(--ua-gray)}\n.agend-test:not(#ua_):not(#ua__).ua-product .categoryTitle{background:#fff;padding:8px 0 4px!important;height:auto!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #linkOncekiSayfa{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #divIcerik{padding-top:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #divCenterBlock{padding:0!important;margin:0!important;width:100%!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .leftImage{margin:8px 16px 0!important;border-radius:16px;overflow:hidden;position:relative!important;width:auto!important;max-width:none!important;float:none!important;display:block!important;background:#fff}\n.agend-test:not(#ua_):not(#ua__).ua-product .TopDet{width:auto!important;float:none!important;display:block!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .leftImage .owl-dots{bottom:10px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-pbadge{position:absolute;top:12px;left:12px;z-index:20;height:28px;padding:0 11px;border-radius:14px;background:var(--ua-yel);color:var(--ua-navy);font:600 15px/28px var(--ua-fre)}\n.agend-test:not(#ua_):not(#ua__).ua-product .leftImage .UFavorilerimeEkle{position:absolute!important;top:10px!important;right:10px!important;left:auto!important;z-index:20;width:44px!important;height:44px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .UFavorilerimeEkle a{display:block!important;width:44px!important;height:44px!important;border-radius:50%;background:#fff center/24px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\")!important;box-shadow:0 1px 6px rgba(27,31,42,.15)}\n.agend-test:not(#ua_):not(#ua__).ua-product .UFavorilerimeEkle a i{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail{padding:14px 16px 0!important;width:auto!important;max-width:none!important;margin:0!important;float:none!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__).ua-product .TopList{height:auto!important;padding:0!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) .ua-pbrand{display:inline-block;font:800 13px/1 var(--ua-pjs)!important;color:var(--ua-red)!important;text-decoration:underline!important;text-underline-offset:3px;margin:0 0 8px}\n.agend-test:not(#ua_):not(#ua__).ua-product .ProductName{height:auto!important;padding:0!important;margin:0 0 10px!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .ProductName h1,.agend-test:not(#ua_):not(#ua__).ua-product .ProductName h1 span{font:800 22px/1.25 var(--ua-pjs)!important;letter-spacing:-.02em;color:var(--ua-navy)!important;text-transform:none!important;width:auto!important;padding:0!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #divOnyazi,.agend-test:not(#ua_):not(#ua__).ua-product #divMarka,.agend-test:not(#ua_):not(#ua__).ua-product #divIndirimOrani,.agend-test:not(#ua_):not(#ua__).ua-product .BottomList,.agend-test:not(#ua_):not(#ua__).ua-product #liTabYorumlar,.agend-test:not(#ua_):not(#ua__).ua-product #liTabOdemeSecenekleri,.agend-test:not(#ua_):not(#ua__).ua-product .YorumYazbtnContent,.agend-test:not(#ua_):not(#ua__).ua-product .puanVer,.agend-test:not(#ua_):not(#ua__).ua-product .rating{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .PriceList{height:auto!important;padding:0!important;margin:0 0 14px!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #pnlFiyatlar{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 8px;width:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #pnlFiyatlar>div:not(.ua-ppill):not(.Formline){display:contents!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #pnlFiyatlar .Formline{height:auto!important;margin:0!important;padding:0!important;float:none!important;width:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .PiyasafiyatiContent{order:1}\n.agend-test:not(#ua_):not(#ua__).ua-product .PiyasafiyatiContent .spanFiyat{font:600 15px/1.2 var(--ua-pjs)!important;color:var(--ua-mut)!important;text-decoration:line-through!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .ua-ppill{order:2;height:26px;padding:0 10px;border-radius:13px;background:var(--ua-yel);color:var(--ua-navy);font:700 13px/26px var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__).ua-product .IndirimliFiyatContent,.agend-test:not(#ua_):not(#ua__).ua-product .SatisFiyatiContent{order:3;flex-basis:100%}\n.agend-test:not(#ua_):not(#ua__).ua-product .IndirimliFiyatContent .spanFiyat,.agend-test:not(#ua_):not(#ua__).ua-product .SatisFiyatiContent .spanFiyat{font:800 32px/1.15 var(--ua-pjs)!important;color:var(--ua-red)!important;letter-spacing:-.02em}\n.agend-test:not(#ua_):not(#ua__).ua-product #pnlFiyatlar .spanKdv,.agend-test:not(#ua_):not(#ua__).ua-product #pnlFiyatlar .lineTitle{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-prow{display:flex;align-items:center;gap:10px;font:500 14.5px/1.35 var(--ua-pjs);color:var(--ua-navy);margin:0 0 12px}\n.agend-test:not(#ua_):not(#ua__) .ua-prow svg{width:22px;height:22px;flex:none}\n.agend-test:not(#ua_):not(#ua__) .ua-dcard{border:1px solid var(--ua-line);border-radius:16px;padding:6px 14px;margin:6px 0 16px}\n.agend-test:not(#ua_):not(#ua__) .ua-dcard .ua-drow{display:flex;align-items:center;gap:12px;padding:10px 0}\n.agend-test:not(#ua_):not(#ua__) .ua-dcard .ua-drow+.ua-drow{border-top:1px solid var(--ua-gray)}\n.agend-test:not(#ua_):not(#ua__) .ua-dcard .ua-tc__i{width:38px;height:38px;border-radius:10px}\n.agend-test:not(#ua_):not(#ua__) .ua-dcard b{display:block;font:700 14.5px/1.3 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-dcard small{display:block;font:500 12.5px/1.3 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__).ua-product .MiddleList{height:auto!important;padding:0!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #divSatinAl{padding:0!important;height:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .BasketBtn{display:flex!important;align-items:center;justify-content:space-between;height:auto!important;margin:0 0 12px!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .BasketBtn::before{content:\"Adet\";font:600 15px/1 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__).ua-product .Basketinp{width:auto!important;height:44px!important;float:none!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .Basketinp .RadInput{width:132px!important;height:44px!important;border:1px solid var(--ua-line)!important;border-radius:12px!important;overflow:hidden;background:#fff!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .Basketinp input.txtSepetAdet{width:132px!important;height:44px!important;border:0!important;text-align:center!important;font:700 16px var(--ua-pjs)!important;color:var(--ua-navy)!important;background:none!important;padding:0 44px!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__).ua-product .Basketinp .qtyPlus,.agend-test:not(#ua_):not(#ua__).ua-product .Basketinp .qtyMinus{width:44px!important;height:44px!important;line-height:44px!important;text-align:center;color:var(--ua-navy)!important;background:none!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .Basketinp .qtyPlus{right:0!important;left:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .Basketinp .qtyMinus{left:0!important;right:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .basketBtn{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .UD_Share{height:auto!important;padding:0!important;margin:0 0 16px!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .UD_Share li.whts{list-style:none;height:auto!important;width:100%!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .UD_Share li.whts a{display:flex!important;align-items:center;justify-content:center;gap:8px;height:46px!important;border:1px solid var(--ua-navy)!important;border-radius:12px!important;background:#fff!important;color:var(--ua-navy)!important;text-decoration:none!important;width:100%!important;font-size:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .UD_Share li.whts a i{color:var(--ua-navy)!important;font-size:18px!important;height:auto!important;line-height:1!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .UD_Share li.whts a::after{content:\"WhatsApp ile sor\";font:700 14.5px/1 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__).ua-product .UD_Share li.whts a>span{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .ProductDetailMainRow{padding:0 16px!important;width:auto!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab{border-top:1px solid var(--ua-line);margin:4px 0 0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li{list-style:none;border:0!important;border-bottom:1px solid var(--ua-line)!important;background:none!important;height:auto!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li>a{display:flex!important;align-items:center;justify-content:space-between;height:56px!important;padding:0!important;font:700 16px/1 var(--ua-pjs)!important;color:var(--ua-navy)!important;background:none!important;text-transform:none!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li>a::after{content:\"\";width:20px;height:20px;background:var(--ua-navy);-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\") center/20px no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\") center/20px no-repeat}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li>a::before{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .bottomHead{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product body{padding-bottom:88px!important}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#fff;border-top:1px solid var(--ua-line);display:flex;align-items:center;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar .ua-bb-p{flex:none;min-width:0}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar .ua-bb-old{display:block;font:600 13px/1.2 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar .ua-bb-old s{margin-right:6px}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar .ua-bb-old em{font-style:normal;color:var(--ua-red);font-family:var(--ua-fre);font-weight:600}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar .ua-bb-now{display:block;font:800 20px/1.2 var(--ua-pjs);color:var(--ua-navy);letter-spacing:-.02em}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar button{flex:1;height:54px;border:0;border-radius:14px;background:var(--ua-red);color:#fff;font:700 17px/1 var(--ua-pjs);display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar button:active{background:var(--ua-red2)}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar button.is-out{background:#fff;color:var(--ua-red);border:1.5px solid var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__) #ua-buybar button svg{width:22px;height:22px}\n.agend-test:not(#ua_):not(#ua__) #ua-drawer{position:fixed;inset:0;z-index:100000;background:#fff;transform:translateX(-100%);transition:transform .22s ease;overflow-y:auto;-webkit-overflow-scrolling:touch;visibility:hidden}\n.agend-test:not(#ua_):not(#ua__) #ua-drawer.is-open{transform:none;visibility:visible}\n.agend-test:not(#ua_):not(#ua__).ua-drawer-open body{overflow:hidden}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-h{display:flex;align-items:center;gap:12px;height:60px;padding:0 12px;border-bottom:1px solid var(--ua-line)}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-x{width:40px;height:40px;border:0;background:center/24px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E\");cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-h img{height:32px;width:auto}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-s{display:block;margin:12px 12px 4px;position:relative}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-s input{width:100%;height:48px;border:0;border-radius:14px;background:var(--ua-gray) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-opacity='.65' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\") 14px center/22px no-repeat;padding:0 14px 0 46px;font:500 15px var(--ua-pjs);color:var(--ua-navy);box-sizing:border-box;outline:0}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-l{font:500 13px/1 var(--ua-pjs);color:var(--ua-mut);padding:16px 20px 6px}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-ul{list-style:none;margin:0;padding:0}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-row{display:flex;align-items:center;gap:14px;min-height:60px;padding:0 16px;text-decoration:none!important;color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-row .ua-cat__img{width:42px;height:42px}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-row .ua-cat__img img{width:34px;height:34px}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-row .ua-cat__img svg{width:18px;height:18px}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-row span{flex:1;font:600 16.5px/1.2 var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-row.is-red span{color:var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-tg{width:44px;height:44px;border:0;background:center/20px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 5l7 7-7 7'/%3E%3C/svg%3E\");cursor:pointer;transition:transform .15s}\n.agend-test:not(#ua_):not(#ua__) li.is-open>.ua-dr-row .ua-dr-tg{transform:rotate(90deg)}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-sub{display:none;list-style:none;margin:0 0 6px 72px;padding:0}\n.agend-test:not(#ua_):not(#ua__) li.is-open>.ua-dr-sub{display:block}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-sub a{display:block;padding:10px 0;font:500 15px/1.3 var(--ua-pjs);color:var(--ua-navy)!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-sub a.ua-all{color:var(--ua-red)!important;font-weight:700}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-sep{height:8px;background:var(--ua-gray);margin:10px 0 4px}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-link{display:flex;align-items:center;gap:14px;height:52px;padding:0 20px;font:500 16px/1 var(--ua-pjs);color:var(--ua-navy)!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-link svg{width:22px;height:22px;flex:none}\n.agend-test:not(#ua_):not(#ua__) #ua-drawer .ua-dr-foot{padding:16px 20px 32px;font:500 12.5px/1.4 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #ua-flag{position:fixed;left:8px;bottom:72px;z-index:99999;background:var(--ua-navy);color:var(--ua-yel);font:700 10px/1 var(--ua-pjs);padding:5px 7px;border-radius:6px;opacity:.85;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__).ua-product #ua-flag{bottom:92px}\n.agend-test:not(#ua_):not(#ua__).ua-shot #ua-flag{display:none}\n.agend-test:not(#ua_):not(#ua__).ua-cart0 #header .sepetUrunSayisi{display:none!important}\n.agend-test:not(#ua_):not(#ua__) [data-ua-label]{font-size:0!important;letter-spacing:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li>a[data-ua-label]::before{content:attr(data-ua-label);display:block!important;font:700 16px/1 var(--ua-pjs);color:var(--ua-navy);position:static!important;background:none!important;width:auto!important;height:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail{display:flex!important;flex-direction:column;position:static!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail>.ua-pbrand{order:1;align-self:flex-start}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail>.TopList{order:2;float:none!important;width:auto!important;position:static!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail>.ua-prows{order:3}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail>.MiddleList{order:4;float:none!important;width:auto!important;position:static!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail>.ua-dcard{order:5}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail>.BottomList{order:6}\n.agend-test:not(#ua_):not(#ua__).ua-product .RightDetail>.clear{order:9}\n.agend-test:not(#ua_):not(#ua__).ua-product .TopDet{position:relative!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .ProductName{position:static!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .ProductName .UFavorilerimeEkle{position:absolute!important;top:20px!important;right:28px!important;left:auto!important;z-index:20;width:44px!important;height:44px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .ProductName h1{padding-right:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobileImageSlider .owl-item img,.agend-test:not(#ua_):not(#ua__).ua-product .mobileImageSlider .lightItem img{height:340px!important;width:100%!important;object-fit:contain!important;max-height:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobileImageSlider .lightItem{height:auto!important;display:block}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead_active a,.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li[class*=\"active\"] a{background:var(--ua-navy)!important;border-color:var(--ua-navy)!important;color:#fff!important}\n.agend-test:not(#ua_):not(#ua__) .categoryTitle .breadcrumb,.agend-test:not(#ua_):not(#ua__) .categoryTitleText .breadcrumb{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-bc{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;padding:0 16px;font:500 12px/1.3 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) .ua-bc a{color:var(--ua-mut)!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-bc i{font-style:normal;color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) .ua-bc b{font-weight:500;color:var(--ua-navy);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}\n.agend-test:not(#ua_):not(#ua__).ua-product #divIndirimliFiyat{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 8px}\n.agend-test:not(#ua_):not(#ua__).ua-product #divIndirimliFiyat .Formline{float:none!important;width:auto!important;margin:0!important;padding:0!important;height:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li>a[data-ua-label]{font-size:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-search .ua-bc{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #ua-drawer .ua-dr-row .ua-cat__img{flex:none!important;width:42px!important;height:42px!important}\n.agend-test:not(#ua_):not(#ua__) #ua-drawer .ua-dr-row span.ua-dr-t{flex:1;font:600 16.5px/1.2 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) #ua-drawer .ua-dr-row.is-red span.ua-dr-t{color:var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__) #header #logo img.ua-logo{height:30px!important;width:auto!important;max-width:none!important}\n.agend-test:not(#ua_):not(#ua__) #ua-drawer .ua-dr-h img{height:28px!important;width:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #header .mobilMenuAcButton{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #ua-hback,.agend-test:not(#ua_):not(#ua__) #ua-hshare{position:absolute;top:10px;width:36px;height:36px;border:0;padding:0;background:center/24px no-repeat}\n.agend-test:not(#ua_):not(#ua__) #ua-hback{left:12px;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 5l-7 7 7 7'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) #ua-hshare{right:54px;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='18' cy='5.5' r='2.5'/%3E%3Ccircle cx='6' cy='12' r='2.5'/%3E%3Ccircle cx='18' cy='18.5' r='2.5'/%3E%3Cpath d='M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__).ua-product .product_social_icon_wrapper.ua-show{display:flex!important;gap:12px;align-items:center;position:absolute;top:56px;right:12px;z-index:30;background:#fff;border-radius:12px;padding:8px 12px;box-shadow:0 4px 16px rgba(0,0,0,.12)}\n.agend-test:not(#ua_):not(#ua__).ua-product .product_social_icon_wrapper.ua-show ul{display:flex;gap:10px;margin:0;padding:0}\n.agend-test:not(#ua_):not(#ua__) .ua-gcount{position:absolute;right:12px;bottom:12px;z-index:20;height:26px;padding:0 10px;border-radius:13px;background:rgba(27,31,42,.72);color:#fff;font:600 12.5px/26px var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__).ua-product .leftImage .owl-dots{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-thumbs{display:flex;gap:8px;padding:10px 0 4px!important;margin:0!important;background:#fff}\n.agend-test:not(#ua_):not(#ua__) .ua-has-thumbs .ua-gcount{bottom:84px}\n.agend-test:not(#ua_):not(#ua__).ua-product .leftImage.ua-has-thumbs{overflow:visible!important;border-radius:0}\n.agend-test:not(#ua_):not(#ua__) .ua-thumbs button{flex:none;width:56px;height:56px;border-radius:12px;border:1px solid var(--ua-line);background:#fff;padding:3px;overflow:hidden}\n.agend-test:not(#ua_):not(#ua__) .ua-thumbs button.is-on{border:2px solid var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-thumbs img{width:100%;height:100%;object-fit:contain;display:block}\n.agend-test:not(#ua_):not(#ua__).ua-product .ProductDetailMainRow{float:none!important;display:block!important;clear:both}\n.agend-test:not(#ua_):not(#ua__).ua-product #divUrunOzellikAlani,.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab,.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul,.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li{width:auto!important;max-width:none!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #liTabUrunOnerileri{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-acc-link{display:flex!important;width:100%!important;max-width:none!important;box-sizing:border-box!important;position:static!important;float:none!important;margin:0!important;padding:0!important;align-items:center;justify-content:space-between;height:56px;border-bottom:1px solid var(--ua-line);font:700 16px/1 var(--ua-pjs);color:var(--ua-navy)!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-acc-link::after{content:\"\";width:18px;height:18px;background:var(--ua-navy);-webkit-mask:center/18px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 5l7 7-7 7'/%3E%3C/svg%3E\");mask:center/18px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 5l7 7-7 7'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) #ua-sim{padding:18px 0 110px;background:#fff}\n.agend-test:not(#ua_):not(#ua__) #ua-sim .ua-sec-h{padding:0 16px}\n.agend-test:not(#ua_):not(#ua__) .ua-sim-l{display:flex;gap:10px;padding:4px 16px 8px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) .ua-sim-i{flex:none;width:172px}\n.agend-test:not(#ua_):not(#ua__) .ua-sim-i .productItem{width:100%!important;margin:0!important;float:none!important;height:100%}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li.ua-hide,.agend-test:not(#ua_):not(#ua__) .ticimaxAnasayfaTab.ua-hide{display:none!important}\n.agend-test:not(#ua_):not(#ua__) section.ua-tsec>.ua-sec-h{padding:22px 16px 6px}\n.agend-test:not(#ua_):not(#ua__) #boshtml_18 .ticiContainer>*,.agend-test:not(#ua_):not(#ua__) #boshtml_18 [class*=\"seo\"]{box-shadow:none!important;background:var(--ua-gray)!important;border:0!important;border-radius:16px!important}\n.agend-test:not(#ua_):not(#ua__) #boshtml_18 a,.agend-test:not(#ua_):not(#ua__) #boshtml_18 button{background:#fff!important;color:var(--ua-navy)!important;border:1px solid var(--ua-navy)!important;border-radius:12px!important;box-shadow:none!important;outline:0!important;font:700 14px/1 var(--ua-pjs)!important;padding:12px 16px!important}\n.agend-test:not(#ua_):not(#ua__) #footer{background:#fff!important;border:0!important;height:auto!important;padding:0 0 84px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) #footer>*:not(#ua-foot){display:none!important}\n.agend-test:not(#ua_):not(#ua__) #ua-foot{display:block}\n.agend-test:not(#ua_):not(#ua__) .ua-nl{background:var(--ua-navy);color:#fff;padding:24px 16px}\n.agend-test:not(#ua_):not(#ua__) .ua-nl small{display:block;font:700 13px/1 var(--ua-pjs);color:var(--ua-yel);margin:0 0 10px}\n.agend-test:not(#ua_):not(#ua__) .ua-nl b{display:block;font:800 24px/1.2 var(--ua-pjs);letter-spacing:-.02em;color:#fff}\n.agend-test:not(#ua_):not(#ua__) .ua-nl p{font:500 14px/1.45 var(--ua-pjs);color:rgba(255,255,255,.75);margin:8px 0 14px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-nl-f{display:flex;gap:8px}\n.agend-test:not(#ua_):not(#ua__) .ua-nl-f input{flex:1;min-width:0;height:48px!important;border:0!important;border-radius:14px!important;padding:0 14px 0 42px!important;font:500 14px var(--ua-pjs)!important;color:var(--ua-navy)!important;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-opacity='.6' stroke-width='2' stroke-linejoin='round'%3E%3Crect x='3' y='5' width='18' height='14' rx='2'/%3E%3Cpath d='M3 7l9 6 9-6'/%3E%3C/svg%3E\") 14px center/18px no-repeat!important;width:auto!important;margin:0!important;float:none!important;position:static!important}\n.agend-test:not(#ua_):not(#ua__) .ua-nl-f a{flex:none;display:block!important;height:48px!important;padding:0 18px!important;border-radius:14px!important;background:var(--ua-yel)!important;color:var(--ua-navy)!important;font:800 15px/48px var(--ua-pjs)!important;text-decoration:none!important;border:0!important;width:auto!important;margin:0!important;float:none!important;position:static!important;text-transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-fb{padding:22px 16px 0}\n.agend-test:not(#ua_):not(#ua__) .ua-flogo img{height:32px!important;width:auto!important;display:block}\n.agend-test:not(#ua_):not(#ua__) .ua-fwa{margin:14px 0 0;font:600 14.5px/1.4 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-fig{margin:4px 0 0;font:500 14px/1.4 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) .ua-fwa a,.agend-test:not(#ua_):not(#ua__) .ua-fig a{color:inherit!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-fg{border-bottom:1px solid var(--ua-line)}\n.agend-test:not(#ua_):not(#ua__) .ua-fg:first-of-type{margin-top:14px;border-top:0}\n.agend-test:not(#ua_):not(#ua__) .ua-fg summary{list-style:none;display:flex;align-items:center;justify-content:space-between;height:56px;font:700 15.5px/1 var(--ua-pjs);color:var(--ua-navy);cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) .ua-fg summary::-webkit-details-marker{display:none}\n.agend-test:not(#ua_):not(#ua__) .ua-fg summary::after{content:\"\";width:18px;height:18px;background:var(--ua-navy);transition:transform .15s;-webkit-mask:center/18px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 9l7 7 7-7'/%3E%3C/svg%3E\");mask:center/18px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 9l7 7 7-7'/%3E%3C/svg%3E\")}\n.agend-test:not(#ua_):not(#ua__) .ua-fg[open] summary::after{transform:rotate(180deg)}\n.agend-test:not(#ua_):not(#ua__) .ua-fg ul{margin:0!important;padding:0 0 12px!important;list-style:none}\n.agend-test:not(#ua_):not(#ua__) .ua-fg li{list-style:none;margin:0;padding:0}\n.agend-test:not(#ua_):not(#ua__) .ua-fg a{display:block;padding:8px 0;font:500 14.5px/1.3 var(--ua-pjs);color:var(--ua-navy)!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-fchips{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}\n.agend-test:not(#ua_):not(#ua__) .ua-fchips span{height:34px;padding:0 14px;border-radius:17px;background:var(--ua-gray);font:600 13px/34px var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-fcopy{margin:16px 0 0;font:500 13px/1.4 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #divTicimaxCopyrightContent{padding:0 16px 90px!important;text-align:left!important;background:#fff}\n.agend-test:not(#ua_):not(#ua__).ua-product #divTicimaxCopyrightContent{padding-bottom:110px!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari,.agend-test:not(#ua_):not(#ua__) .cerezPopupUyari{position:fixed!important;left:16px!important;right:16px!important;width:auto!important;max-width:none!important;bottom:var(--ua-dock,72px)!important;z-index:10040!important;box-sizing:border-box!important;height:auto!important;min-height:0!important;border:0!important;border-radius:16px!important;background:var(--ua-navy)!important;padding:16px 44px 16px 16px!important;box-shadow:0 8px 24px rgba(27,31,42,.28)!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari .title,.agend-test:not(#ua_):not(#ua__) .cerezPopupUyari .title{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari p,.agend-test:not(#ua_):not(#ua__) .cerezPopupUyari p{font:500 13.5px/1.45 var(--ua-pjs)!important;color:#fff!important;margin:0!important;padding:0!important;max-width:none!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari p a,.agend-test:not(#ua_):not(#ua__) .cerezPopupUyari p a{color:var(--ua-yel)!important;text-decoration:underline!important}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari .closeBtn,.agend-test:not(#ua_):not(#ua__) .cerezPopupUyari .closeBtn{position:absolute!important;top:8px!important;right:8px!important;width:32px!important;height:32px!important;display:flex!important;align-items:center;justify-content:center;margin:0!important;padding:0!important;color:#fff!important;font-size:16px!important;line-height:32px!important;z-index:2;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari .closeBtn i,.agend-test:not(#ua_):not(#ua__) .cerezPopupUyari .closeBtn i{color:#fff!important;font-size:16px!important;line-height:1!important}\n.agend-test:not(#ua_):not(#ua__) .whatsBtn{bottom:var(--ua-dock,72px)!important;right:16px!important;width:48px!important;height:48px!important;z-index:10030!important}\n.agend-test:not(#ua_):not(#ua__) #ua-flag{left:16px!important;bottom:var(--ua-dock,72px)!important;z-index:10030!important}\n.agend-test:not(#ua_):not(#ua__).ua-product #ua-flag{bottom:var(--ua-dock,80px)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cookie-on .whatsBtn{bottom:calc(var(--ua-dock,72px) + var(--ua-cookie-h,80px) + 10px)!important;z-index:10050!important}\n.agend-test:not(#ua_):not(#ua__).ua-cookie-on #ua-flag{bottom:calc(var(--ua-dock,72px) + var(--ua-cookie-h,80px) + 10px)!important;z-index:10050!important}\n.agend-test:not(#ua_):not(#ua__) #mainHolder_divDesign .ticimaxTabHead ul,\n.agend-test:not(#ua_):not(#ua__) #urunblok_7 .ticimaxTabHead ul,\n.agend-test:not(#ua_):not(#ua__) #urunblok_8 .ticimaxTabHead ul{display:flex!important;justify-content:flex-start!important;align-items:center!important;flex-wrap:nowrap!important;gap:8px!important;width:100%!important;padding:0 16px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__) #mainHolder_divDesign .ticimaxTabHead li,\n.agend-test:not(#ua_):not(#ua__) #urunblok_7 .ticimaxTabHead li,\n.agend-test:not(#ua_):not(#ua__) #urunblok_8 .ticimaxTabHead li{flex:0 0 auto!important;width:auto!important;max-width:none!important;margin:0!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__) #mainHolder_divDesign .ticimaxTabHead li a,\n.agend-test:not(#ua_):not(#ua__) #urunblok_7 .ticimaxTabHead li a,\n.agend-test:not(#ua_):not(#ua__) #urunblok_8 .ticimaxTabHead li a{margin:0!important;width:auto!important;flex:none!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16{background:#fff!important;padding:0 0 8px!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16,.agend-test:not(#ua_):not(#ua__) #markaslider_16 .markaSlider,.agend-test:not(#ua_):not(#ua__) #markaslider_16 .jCarouselLite,.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-carousel,.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-stage-outer{overflow-x:hidden!important;overflow-y:visible!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-item{height:88px!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .markaSlider ul li,.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-item li{float:none!important;width:100%!important;height:88px!important;display:flex!important;align-items:center;justify-content:center;margin:0!important;padding:0 4px!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .markaSlider ul li a,.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-item a{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;height:80px!important;padding:10px 12px!important;padding-bottom:10px!important;margin:0!important;position:relative!important;overflow:hidden!important;background:#fff!important;border:1px solid var(--ua-line)!important;border-radius:12px!important;box-sizing:border-box!important;vertical-align:middle}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .markaSlider ul li a img,\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-item a img{position:static!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;margin:0 auto!important;width:auto!important;height:auto!important;max-width:100%!important;max-height:52px!important;object-fit:contain!important;object-position:center!important;display:block!important;filter:none!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-item.ua-hide,\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 li.ua-hide,\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 a.ua-hide{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst{border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;float:none!important;width:100%!important;max-width:none!important;height:auto!important;padding:8px 16px 12px!important;margin:0!important;left:auto!important;right:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst .Block_item.filterBlock,\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst .topFilter-Block_Text,\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst .filterBlock{border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;padding:0!important;margin:0!important;float:none!important;width:100%!important;max-width:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn{display:flex!important;gap:8px!important;width:100%!important;height:auto!important;padding:0!important;margin:0!important;border:0!important;background:none!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn>a.button{flex:1 1 0;height:44px!important;border:1px solid #E5E7EB!important;border-radius:12px!important;background:#fff!important;color:var(--ua-navy)!important;font:700 15px/1 var(--ua-pjs)!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst{border-bottom:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .categoryTitle{border-bottom:1px solid var(--ua-line)}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst[style*=\"sticky\"],.agend-test:not(#ua_):not(#ua__).ua-list .categoryTitle[style*=\"sticky\"]{position:sticky!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;border:0!important;border-bottom:1px solid var(--ua-line)!important;border-radius:0!important;background:#fff!important;box-shadow:none!important;z-index:30;padding-left:16px!important;padding-right:16px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-acc{border-bottom:1px solid var(--ua-line);width:100%!important;max-width:none!important;float:none!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) .ua-acc-btn{display:flex!important;align-items:center;justify-content:space-between;width:100%;height:56px;padding:0;margin:0;border:0;background:none;font:700 16px/1 var(--ua-pjs);color:var(--ua-navy);text-align:left;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) .ua-acc-btn::after{content:\"\";width:20px;height:20px;flex:none;background:var(--ua-navy);transition:transform .15s;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\") center/20px no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\") center/20px no-repeat}\n.agend-test:not(#ua_):not(#ua__) .ua-acc.is-open .ua-acc-btn::after,.agend-test:not(#ua_):not(#ua__).ua-product .mobilTab>ul>li.is-open>a::after{transform:rotate(180deg)}\n.agend-test:not(#ua_):not(#ua__) .ua-acc-panel{padding:0 0 16px;font:500 14px/1.5 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-acc-panel p{margin:0 0 10px!important;font:500 14px/1.5 var(--ua-pjs)!important;color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__) .ua-acc-more{display:inline-block;margin-top:4px;font:700 14px/1.4 var(--ua-pjs);color:var(--ua-red)!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) #divIcerik,.agend-test:not(#ua_):not(#ua__) #mainHolder_divDesign,.agend-test:not(#ua_):not(#ua__) #markaslider_16{overflow-x:hidden!important;max-width:100%!important}\n.agend-test:not(#ua_):not(#ua__) .ua-hide{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-soldh small{color:rgba(27,31,42,.74)}\n.agend-test:not(#ua_):not(#ua__) #divIcerik.categoryContainer,.agend-test:not(#ua_):not(#ua__) #divIcerik.pageContainer{padding-left:0!important;padding-right:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #divIcerik #mainHolder_divBlocks,.agend-test:not(#ua_):not(#ua__).ua-list #divIcerik #divCenterBlock,.agend-test:not(#ua_):not(#ua__).ua-list #ProductListMainContainer,.agend-test:not(#ua_):not(#ua__).ua-list .categoryTitle{width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .categoryTitle{padding-top:10px!important;padding-bottom:12px!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .ProductListContent{padding:12px 16px 12px!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaAlt{padding-left:16px!important;padding-right:16px!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .ua-bc,.agend-test:not(#ua_):not(#ua__).ua-list .breadcrumb{padding-left:16px!important;padding-right:16px!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .ua-lchips{padding-left:16px;padding-right:16px}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst{padding:12px 16px 12px!important;float:none!important;width:100%!important;max-width:none!important;left:0!important;right:0!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst .Block_item.filterBlock,.agend-test:not(#ua_):not(#ua__).ua-list #divSayfalamaUst .topFilter-Block_Text,.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn{width:100%!important;max-width:none!important;margin:0!important;padding:0!important;float:none!important;border:0!important;box-shadow:none!important;background:transparent!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn{display:flex!important;flex-direction:row;justify-content:flex-start!important;align-items:stretch;gap:8px!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn>a.button{flex:1 1 0!important;width:auto!important;min-width:0!important;max-width:none!important;margin:0!important;float:none!important;height:44px!important;display:flex!important;align-items:center;justify-content:center;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) #ua-sheet-bd{display:none;position:fixed;left:0;top:0;right:0;bottom:0;z-index:10040;background:rgba(27,31,42,.45);-webkit-tap-highlight-color:transparent}\n.agend-test:not(#ua_):not(#ua__).ua-sheet-open #ua-sheet-bd{display:block}\n.agend-test:not(#ua_):not(#ua__).ua-sheet-open .whatsBtn,.agend-test:not(#ua_):not(#ua__).ua-sheet-open #ua-flag,.agend-test:not(#ua_):not(#ua__).ua-sheet-open .bottomHead,.agend-test:not(#ua_):not(#ua__).ua-sheet-open #ua-buybar{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-filter-open #divSayfalamaUst,.agend-test:not(#ua_):not(#ua__).ua-filter-open .categoryTitle,.agend-test:not(#ua_):not(#ua__).ua-sort-open #divSayfalamaUst,.agend-test:not(#ua_):not(#ua__).ua-sort-open .categoryTitle{z-index:10060!important}\n.agend-test:not(#ua_):not(#ua__).ua-filter-open .category-vertical-filters.top-filters{z-index:10060!important;top:0!important;bottom:0!important;height:100%!important;max-height:100%!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;box-sizing:border-box;padding-bottom:24px}\n.agend-test:not(#ua_):not(#ua__).ua-sheet-open body{overflow:hidden}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection{left:16px!important;right:16px!important;width:auto!important;float:none!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-sort-open .brandlistselection{top:100%!important;margin-top:-4px!important;z-index:10070!important;height:auto!important;background:#fff;border:1px solid #E5E7EB;border-radius:16px;box-shadow:0 12px 32px rgba(27,31,42,.22);overflow:hidden}\n.agend-test:not(#ua_):not(#ua__) .ua-sort-h{display:none}\n.agend-test:not(#ua_):not(#ua__).ua-sort-open .ua-sort-h{display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 4px 0 16px;border-bottom:1px solid var(--ua-line)}\n.agend-test:not(#ua_):not(#ua__) .ua-sort-h b{font:800 17px/1 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-sort-x{width:44px;height:44px;border:0;padding:0;background:center/24px no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E\");cursor:pointer}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection .sortingContent{float:none!important;width:100%!important;margin:0!important;padding:0!important;border:0!important;background:#fff!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection .sortingContent li.sortingButton{float:none!important;display:block!important;width:100%!important;margin:0!important;padding:0!important;border:0!important;border-bottom:1px solid var(--ua-line)!important;border-radius:0!important;background:#fff!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection .sortingContent li.sortingButton:last-of-type{border-bottom:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection .sortingContent li.sortingButton a{display:flex!important;align-items:center;justify-content:flex-start!important;width:100%!important;min-height:44px!important;height:auto!important;padding:0 16px!important;margin:0!important;border:0!important;background:none!important;box-sizing:border-box;text-align:left!important;color:var(--ua-navy)!important;font:600 15px/1.2 var(--ua-pjs)!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection .sortingContent li.sortingButton a span{font:inherit!important;color:inherit!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection .sortingContent li.appliedFilter{display:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-noresult{background:#fff;padding:20px 0 24px;margin:0}\n.agend-test:not(#ua_):not(#ua__) .ua-noresult small{display:block;padding:0 16px;font:500 12px/1.3 var(--ua-pjs);color:var(--ua-mut);margin-bottom:2px}\n.agend-test:not(#ua_):not(#ua__) .ua-noresult h1{margin:0!important;padding:0 16px;font:800 26px/1.2 var(--ua-pjs)!important;letter-spacing:-.02em;color:var(--ua-navy)!important;text-align:left!important;text-transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-noresult p{margin:6px 0 0!important;padding:0 16px;font:500 15px/1.4 var(--ua-pjs)!important;color:var(--ua-mut);overflow-wrap:anywhere}\n.agend-test:not(#ua_):not(#ua__) .ua-noresult .ua-lchips{margin:16px 0 0;padding-left:16px;padding-right:16px}\n.agend-test:not(#ua_):not(#ua__).ua-empty #ProductPageProductList{padding:0;margin:0;min-height:0;display:block}\n.agend-test:not(#ua_):not(#ua__).ua-empty .ProductListContent{padding:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-empty #divUrunYok{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-content #divCenterBlock{width:100%!important;max-width:none!important;float:none!important;margin:0!important;padding:20px 16px 28px!important;box-sizing:border-box;background:#fff}\n.agend-test:not(#ua_):not(#ua__).ua-content #divCenterBlock p,.agend-test:not(#ua_):not(#ua__).ua-content #divCenterBlock li{font:500 14px/1.6 var(--ua-pjs)!important;color:var(--ua-navy);overflow-wrap:anywhere}\n.agend-test:not(#ua_):not(#ua__).ua-content #divCenterBlock img,.agend-test:not(#ua_):not(#ua__).ua-content #divCenterBlock table{max-width:100%!important;height:auto}\n.agend-test:not(#ua_):not(#ua__) .ua-ptitle{margin:0 0 14px!important;padding:0!important;font:800 26px/1.2 var(--ua-pjs)!important;letter-spacing:-.02em;color:var(--ua-navy)!important;text-align:left!important;text-transform:none!important}\n.agend-test:not(#ua_):not(#ua__) .uzb-about{margin-left:0!important;margin-right:0!important;width:auto!important;max-width:none!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__).ua-product #ua-flag{top:7px!important;bottom:auto!important;left:auto!important;right:8px!important;font-size:0!important;padding:0!important;width:44px;height:18px;display:flex;align-items:center;justify-content:center;opacity:.9}\n.agend-test:not(#ua_):not(#ua__).ua-product #ua-flag::after{content:\"TEST\";font:700 9px/1 var(--ua-pjs);color:var(--ua-yel)}\n.agend-test:not(#ua_):not(#ua__).ua-home #markaslider_16{background:transparent!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-stage-outer{margin-left:16px!important}\n.agend-test:not(#ua_):not(#ua__) #markaslider_16 .markaSlider ul li a img,.agend-test:not(#ua_):not(#ua__) #markaslider_16 .owl-item a img{max-height:44px!important;max-width:78%!important;min-width:84px!important;object-fit:contain!important}\n.agend-test:not(#ua_):not(#ua__) .ulUrunSlider .owl-stage-outer{margin-left:12px!important}\n.agend-test:not(#ua_):not(#ua__) #header .mobilMenuAcButton{left:8px!important;top:6px!important;width:44px!important;height:44px!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick{right:8px!important;top:6px!important;width:44px!important;height:44px!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick>i{width:44px!important;height:44px!important;line-height:44px!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick #divHeaderCart{top:6px!important;right:4px!important}\n.agend-test:not(#ua_):not(#ua__) #ua-hfav{right:50px!important;top:6px!important;width:44px!important;height:44px!important}\n.agend-test:not(#ua_):not(#ua__) #header .arabtn{right:92px!important;top:6px!important;width:44px!important;height:44px!important}\n.agend-test:not(#ua_):not(#ua__) #ua-hback{left:8px!important;top:6px!important;width:44px!important;height:44px!important}\n.agend-test:not(#ua_):not(#ua__) #ua-hshare{right:50px!important;top:6px!important;width:44px!important;height:44px!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .favori{top:9px!important;right:9px!important;width:44px!important;height:44px!important;background:radial-gradient(circle at 50% 50%,#fff 16.5px,rgba(255,255,255,0) 17.2px)!important;filter:drop-shadow(0 1px 2px rgba(27,31,42,.16))}\n.agend-test:not(#ua_):not(#ua__) .productItem .favori a{width:44px!important;height:44px!important;background-color:transparent!important;box-shadow:none!important;border-radius:0!important}\n.agend-test:not(#ua_):not(#ua__) .productItem .btnAddToCart,.agend-test:not(#ua_):not(#ua__) .productItem .ua-notify{height:44px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-more{min-height:44px;min-width:44px;padding:0!important;margin:-8px 0!important;justify-content:flex-end}\n.agend-test:not(#ua_):not(#ua__) .ua-chip,.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li a{position:relative;isolation:isolate;height:44px!important;background:none!important;border:0!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__) .ua-chip::before,.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li a::before{display:block!important;content:\"\";position:absolute;left:0;right:0;top:4px;bottom:4px;border:1px solid var(--ua-line);border-radius:18px;background:#fff;z-index:-1}\n.agend-test:not(#ua_):not(#ua__) .ua-chip.is-on::before{background:var(--ua-red);border-color:var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__) .ticimaxTabHead li.ticimaxTabHead_active a::before{background:var(--ua-navy);border-color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) #ua-top .ua-chips{margin-bottom:14px}\n.agend-test:not(#ua_):not(#ua__) .ua-lchips{margin:8px 0 0}\n.agend-test:not(#ua_):not(#ua__) #cerekKullanimUyari .closeBtn,.agend-test:not(#ua_):not(#ua__) .cerezPopupUyari .closeBtn{top:2px!important;right:2px!important;width:44px!important;height:44px!important;line-height:44px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-dr-x{width:44px;height:44px}\n.agend-test:not(#ua_):not(#ua__) .ua-fg a{display:flex;align-items:center;min-height:44px;padding:0!important}\n.agend-test:not(#ua_):not(#ua__) .ua-fwa a,.agend-test:not(#ua_):not(#ua__) .ua-fig a{display:inline-flex;align-items:center;min-height:44px}\n.agend-test:not(#ua_):not(#ua__) .ua-fwa,.agend-test:not(#ua_):not(#ua__) .ua-fig{margin-top:0}\n.agend-test:not(#ua_):not(#ua__) .ua-pbrand{display:inline-flex!important;align-items:center;min-height:44px;min-width:44px;padding:0 6px;margin:-16px 0 -8px -6px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-bc a{display:inline-flex;align-items:center;min-height:44px;margin:-14px 0}\n.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn::before,.agend-test:not(#ua_):not(#ua__).ua-list .mobilFilterOpenBtn::after{display:none!important;content:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-list .brandlistselection{border:0!important;box-shadow:none!important;background:transparent!important;min-height:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-sort-open .brandlistselection{border:1px solid #E5E7EB!important;background:#fff!important;box-shadow:0 12px 32px rgba(27,31,42,.22)!important}\n.agend-test:not(#ua_):not(#ua__).ua-filter-open .mobilFilterOpenBtn{visibility:hidden}\n.agend-test:not(#ua_):not(#ua__) .ulUrunSlider .owl-stage-outer{margin-right:-4px!important}\n.agend-test:not(#ua_):not(#ua__).ua-home .ticimaxAnasayfaTab #ProductPageProductList{padding-left:16px!important;padding-right:16px!important;margin-right:-8px!important}\n.agend-test:not(#ua_):not(#ua__) #header #logo{top:6px!important;height:44px!important}\n.agend-test:not(#ua_):not(#ua__) #header #logo a{height:44px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-flogo{display:flex!important;align-items:center;min-height:44px}\n.agend-test:not(#ua_):not(#ua__).ua-design .hazirBlokContent{padding-left:12px!important;padding-right:12px!important}\n.agend-test:not(#ua_):not(#ua__).ua-design .hazirBlokContent .ua-ptitle{padding:12px 4px 0!important}\n.agend-test:not(#ua_):not(#ua__).ua-design .hazirBlokContent .txrow{width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important}\n.agend-test:not(#ua_):not(#ua__) #header,\n.agend-test:not(#ua_):not(#ua__) #header .headerContent{overflow:visible!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick{overflow:visible!important;box-sizing:border-box!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick #divHeaderCart{position:absolute!important;top:0!important;right:0!important;left:auto!important;width:44px!important;height:44px!important;overflow:visible!important;pointer-events:none!important;background:none!important;border:0!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick #divHeaderCart>a{position:absolute!important;top:0!important;left:0!important;right:0!important;bottom:0!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;display:block!important;overflow:visible!important;pointer-events:auto!important;font-size:0!important;background:none!important;line-height:0!important}\n.agend-test:not(#ua_):not(#ua__) #header .sepetUrunSayisi{position:absolute!important;top:-6px!important;right:-6px!important;left:auto!important;bottom:auto!important;min-width:16px!important;width:auto!important;height:16px!important;padding:0 4px!important;border:2px solid #fff!important;box-sizing:border-box!important;border-radius:8px!important;font:700 10px/12px var(--ua-pjs)!important;line-height:12px!important;display:flex!important;align-items:center;justify-content:center;pointer-events:none!important;z-index:3}\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick .CartProduct,\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick .header-cart-hover,\n.agend-test:not(#ua_):not(#ua__) #header .mycartClick #checkoutCartProductDiv{pointer-events:none!important;display:none!important;visibility:hidden!important;opacity:0!important;width:0!important;height:0!important;overflow:hidden!important;max-width:0!important;max-height:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .mycartClick .CartProduct,\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .mycartClick .header-cart-hover,\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .mycartClick #checkoutCartProductDiv{pointer-events:auto!important;display:block!important;visibility:visible!important;opacity:1!important;position:fixed!important;left:0!important;right:auto!important;top:var(--ua-header-h,89px)!important;bottom:auto!important;width:390px!important;max-width:100vw!important;height:auto!important;max-height:calc(100vh - var(--ua-header-h,89px))!important;overflow-x:hidden!important;overflow-y:auto!important;z-index:999!important;box-sizing:border-box!important;margin:0!important;transform:none!important;background:#fff!important;border:0!important;box-shadow:0 12px 32px rgba(27,31,42,.18)!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header{z-index:1000}\n.agend-test:not(#ua_):not(#ua__) #sepetEkleModal,\n.agend-test:not(#ua_):not(#ua__) #sepetEkleModal .modal,\n.agend-test:not(#ua_):not(#ua__) #sepetEkleModal .modal-dialog,\n.agend-test:not(#ua_):not(#ua__) #sepetEkleModal .modal-content,\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal{border:0!important;outline:0!important;box-shadow:0 12px 32px rgba(27,31,42,.18)!important;border-radius:16px!important}\n.agend-test:not(#ua_):not(#ua__) #sepetEkleModal .modal-content,.agend-test:not(#ua_):not(#ua__) #sepetEkleModal .modal-dialog,.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal .divEklenenUrun{border-color:transparent!important}\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal .divAltButonlar{display:flex;flex-direction:column;gap:10px;padding:8px 16px 16px}\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal .modalDevamEtBTn,\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal a.modalDevamEtBTn{display:flex!important;align-items:center;justify-content:center;min-height:48px!important;height:auto!important;border-radius:14px!important;background:#fff!important;color:var(--ua-red)!important;border:1.5px solid var(--ua-red)!important;font:700 15px/1.2 var(--ua-pjs)!important;text-transform:none!important;text-decoration:none!important;letter-spacing:0!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal .modalSepetimBtn,\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal a.modalSepetimBtn{display:flex!important;align-items:center;justify-content:center;min-height:48px!important;height:auto!important;border-radius:14px!important;background:var(--ua-red)!important;color:#fff!important;border:0!important;font:700 15px/1.2 var(--ua-pjs)!important;text-transform:none!important;text-decoration:none!important;letter-spacing:0!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal .divCol3 p,\n.agend-test:not(#ua_):not(#ua__) #divSepeteEklendiModal .divCol3 span{text-transform:lowercase!important;font:600 13px/1.3 var(--ua-pjs)!important;color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__) #header .headerCartBtn,\n.agend-test:not(#ua_):not(#ua__) #header a.headerCartBtn,\n.agend-test:not(#ua_):not(#ua__) #globalLiteCart .basketUrlButton a,\n.agend-test:not(#ua_):not(#ua__) #globalLiteCart a.basketUrlButton{display:flex!important;align-items:center;justify-content:center;min-height:48px!important;border-radius:14px!important;background:#fff!important;color:var(--ua-red)!important;border:1.5px solid var(--ua-red)!important;font:700 15px/1.2 var(--ua-pjs)!important;text-transform:none!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) #header .headerOrderBtn,\n.agend-test:not(#ua_):not(#ua__) #header a.headerOrderBtn,\n.agend-test:not(#ua_):not(#ua__) #globalLiteCart .siparis-tamamla-button,\n.agend-test:not(#ua_):not(#ua__) #globalLiteCart a.siparis-tamamla-button,\n.agend-test:not(#ua_):not(#ua__) #globalLiteCart a.fastOrderUrlButton{display:flex!important;align-items:center;justify-content:center;min-height:48px!important;border-radius:14px!important;background:var(--ua-red)!important;color:#fff!important;border:0!important;font:700 15px/1.2 var(--ua-pjs)!important;text-transform:none!important;text-decoration:none!important}\n.agend-test:not(#ua_):not(#ua__) #globalLiteCart,\n.agend-test:not(#ua_):not(#ua__) #divCartMiniContent,\n.agend-test:not(#ua_):not(#ua__) .CartProduct{border:0!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__) #globalLiteCart .adettanim3,\n.agend-test:not(#ua_):not(#ua__) .CartProduct .SepetTopAdet{text-transform:lowercase!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart #ua-flag{top:8px!important;right:52px!important;left:auto!important;bottom:auto!important;width:auto!important;height:auto!important;padding:5px 8px!important;font:700 10px/1 var(--ua-pjs)!important;z-index:10060!important;white-space:nowrap}\n.agend-test:not(#ua_):not(#ua__).ua-cart #ua-flag::after{content:none!important;display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-home #beforeafterblok_14,\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper{padding-left:16px!important;padding-right:16px!important;box-sizing:border-box!important}\n.agend-test:not(#ua_):not(#ua__).ua-home #beforeafterblok_14 .ticiContainer,\n.agend-test:not(#ua_):not(#ua__).ua-home #beforeafterblok_14 .hazirBlokContent,\n.agend-test:not(#ua_):not(#ua__).ua-home #beforeafterblok_14 .txrow,\n.agend-test:not(#ua_):not(#ua__).ua-home #beforeafterblok_14 [class*=\"txcol\"],\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper .ticiContainer,\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper .hazirBlokContent,\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper .txrow,\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper [class*=\"txcol\"],\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper .cd-image-container{width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important;box-sizing:border-box!important}\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper .cd-image-container img,\n.agend-test:not(#ua_):not(#ua__).ua-home .beforeAfterBlockWrapper img{width:100%!important;max-width:100%!important;height:auto!important}\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divIcerik.pageContainer{padding-left:16px!important;padding-right:16px!important;box-sizing:border-box!important}\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade .hazirBlokContent,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade .txrow,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade [class*=\"txcol\"],\n.agend-test:not(#ua_):not(#ua__).ua-page-iade .html-context{padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-page-iade .ua-ptitle,.agend-test:not(#ua_):not(#ua__).ua-page-iade.ua-design .hazirBlokContent .ua-ptitle,.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock h1{padding-left:0!important;padding-right:0!important;margin-left:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-content.ua-page-iade #divCenterBlock p,\n.agend-test:not(#ua_):not(#ua__).ua-content.ua-page-iade #divCenterBlock li,\n.agend-test:not(#ua_):not(#ua__).ua-content.ua-page-iade #divCenterBlock td,\n.agend-test:not(#ua_):not(#ua__).ua-content.ua-page-iade #divCenterBlock span,\n.agend-test:not(#ua_):not(#ua__).ua-content.ua-page-iade #divCenterBlock div{font-size:15px!important;line-height:1.6!important;color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock h1,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock .ua-ptitle,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock h2,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock h3{font-size:revert!important;line-height:revert!important}\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock h1,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock .ua-ptitle{font:800 26px/1.2 var(--ua-pjs)!important}\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock h2,\n.agend-test:not(#ua_):not(#ua__).ua-page-iade #divCenterBlock h3{font:700 17px/1.3 var(--ua-pjs)!important;margin:16px 0 8px!important}\n.agend-test:not(#ua_):not(#ua__) .ua-bc a{min-width:44px;min-height:44px;justify-content:flex-start;padding:0 8px;margin:-14px 0;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__).ua-product #ua-flag{top:6px!important;bottom:auto!important;left:auto!important;right:8px!important;width:auto!important;height:auto!important;min-height:18px;padding:4px 8px!important;font:700 9px/1 var(--ua-pjs)!important;color:var(--ua-yel)!important;display:flex;align-items:center;justify-content:center;white-space:nowrap;opacity:.95}\n.agend-test:not(#ua_):not(#ua__).ua-product #ua-flag::after{content:none!important;display:none!important}\n.agend-test:not(#ua_):not(#ua__) a.ua-tel{color:var(--ua-navy)!important;text-decoration:underline!important;text-underline-offset:2px;font:inherit}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct li.topCardItem > a[onclick*=\"remove\"]{position:absolute!important;top:0!important;right:0!important;left:auto!important;bottom:auto!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;display:flex!important;align-items:flex-start!important;justify-content:flex-end!important;box-sizing:border-box!important;padding:0!important;margin:0!important;z-index:2!important;background:none!important;font-size:0!important;line-height:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct li.topCardItem > a[onclick*=\"remove\"] span{display:inline-flex!important;align-items:center;justify-content:center;width:12px!important;height:13px!important;flex:none!important;pointer-events:none;margin:0!important;padding:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct li.topCardItem > a[onclick*=\"remove\"] i{font-size:12px!important;width:12px!important;height:12px!important;line-height:12px!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct .SProduct{padding-left:16px!important;padding-right:16px!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct li.topCardItem{width:100%!important;max-width:100%!important;box-sizing:border-box!important;float:none!important;position:relative!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct li.topCardItem > a[href]{width:100%!important;max-width:100%!important;box-sizing:border-box!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct .sepetTopSatisBirimi{text-transform:lowercase!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct > a.headerCartBtn,\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct > a.headerOrderBtn{width:calc((100% - 32px - 10px) / 2)!important;max-width:none!important;box-sizing:border-box!important;float:left!important;margin-top:0!important;margin-bottom:16px!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct > a.headerCartBtn{margin-left:16px!important;margin-right:10px!important}\n.agend-test:not(#ua_):not(#ua__).ua-minicart-open #header .CartProduct > a.headerOrderBtn{margin-left:0!important;margin-right:16px!important;text-transform:none!important}\n.agend-test:not(#ua_):not(#ua__) a.ua-tel{display:inline-flex!important;align-items:center;min-height:44px!important;min-width:44px;padding:0 2px;box-sizing:border-box;vertical-align:middle;line-height:1.3}\n.agend-test:not(#ua_):not(#ua__) .ua-sec-sub{margin:-6px 16px 14px!important;padding:0!important;font:500 14px/1.4 var(--ua-pjs)!important;color:var(--ua-mut)!important;text-align:left!important}\n.agend-test:not(#ua_):not(#ua__).ua-home .productItem .newIcon,.agend-test:not(#ua_):not(#ua__).ua-home .productItem .firsatIcon{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member #divIcerik{padding:24px 16px 32px!important;margin:0!important;width:auto!important;max-width:none!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__).ua-member #divIcerik>div,.agend-test:not(#ua_):not(#ua__).ua-member .newUserLoginContent,.agend-test:not(#ua_):not(#ua__).ua-member .newUserContainer,.agend-test:not(#ua_):not(#ua__).ua-member .newUserDivRow,.agend-test:not(#ua_):not(#ua__).ua-member .newUserDivLeft,.agend-test:not(#ua_):not(#ua__).ua-member .newUserLeftBox,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetail,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetailInputList,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetailButtonList{width:auto!important;max-width:none!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important;float:none!important;background:transparent!important;border:0!important;box-shadow:none!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab{margin:0 0 20px!important;padding:0!important;width:auto!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab ul{display:flex;gap:4px;margin:0!important;padding:4px!important;background:var(--ua-gray)!important;border-radius:14px!important;border:0!important;list-style:none}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab li{flex:1 1 0!important;width:auto!important;margin:0!important;padding:0!important;min-height:44px!important;display:flex;align-items:center;justify-content:center;border:0!important;border-radius:11px!important;background:transparent!important;cursor:pointer;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab li span{font:600 15px/1 var(--ua-pjs)!important;color:var(--ua-mut)!important;border:0!important;padding:0!important;background:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab li.active{background:#fff!important;box-shadow:0 1px 3px rgba(27,31,42,.12)!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab li.active span{color:var(--ua-navy)!important;font-weight:700!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab li::before,.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab li::after{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper{margin:0 0 12px!important;padding:0!important;width:auto!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper input.textbox{width:100%!important;height:52px!important;box-sizing:border-box!important;border:1px solid #CFCFD3!important;border-radius:12px!important;background:#fff!important;padding:18px 16px 0!important;font:500 15px var(--ua-pjs)!important;color:var(--ua-navy)!important;box-shadow:none!important;outline:0}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper input.textbox:focus{border-color:var(--ua-navy)!important;box-shadow:0 0 0 3px rgba(27,31,42,.08)!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper.passDiv input.textbox{padding-right:52px!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper .placeholderLabel{left:17px!important;color:var(--ua-mut)!important;font-family:var(--ua-pjs)!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper .alert{font:500 13px/1.35 var(--ua-pjs)!important;color:var(--ua-redt)!important;background:none!important;border:0!important;padding:4px 0 0!important;margin:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-member span.TcxPassEye{top:4px!important;right:4px!important;width:44px!important;height:44px!important;display:flex;align-items:center;justify-content:center}\n.agend-test:not(#ua_):not(#ua__).ua-member img.ticimaxCaptcha[src^=\"data:image/gif\"]{display:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserLoginBtn,.agend-test:not(#ua_):not(#ua__).ua-member .newUserContainer button.newButton{width:100%!important;height:52px!important;margin:8px 0 0!important;border:0!important;border-radius:14px!important;background:var(--ua-red)!important;color:#fff!important;font:700 16px/1 var(--ua-pjs)!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserLoginBtn span,.agend-test:not(#ua_):not(#ua__).ua-member .newUserContainer button.newButton span{color:#fff!important;font:inherit!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .forgotpasswordDiv{display:flex;justify-content:flex-end;margin:4px 0 0!important;padding:0!important;width:auto!important;float:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-member a.userPassBtn{display:inline-flex;align-items:center;min-height:44px!important;padding:0!important;font:600 14px/1 var(--ua-pjs)!important;color:var(--ua-navy)!important;text-decoration:underline!important;text-underline-offset:3px}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserContainer a:not(.userPassBtn){color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserContainer .chkbx label,.agend-test:not(#ua_):not(#ua__).ua-member .newUserContainer label:not(.placeholderLabel):not(.alert){color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__) #footer .copy span,.agend-test:not(#ua_):not(#ua__) #footer .copy{color:var(--ua-mut)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .header .header-wrp{padding-left:16px!important;padding-right:16px!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .header .v-col{padding-left:0!important;padding-right:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .header a.logo{display:inline-flex;align-items:center;min-height:44px!important;width:auto!important;max-width:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .header a.logo img{height:32px!important;width:auto!important;max-width:none!important;max-height:none!important;object-fit:contain}\n.agend-test:not(#ua_):not(#ua__).ua-cart .usermenu-dropdown-btn{min-width:44px!important;min-height:44px!important;display:inline-flex;align-items:center;justify-content:center}\n.agend-test:not(#ua_):not(#ua__).ua-cart .title-properties{color:var(--ua-navy)!important;font-weight:800!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .text-red,.agend-test:not(#ua_):not(#ua__).ua-cart .text-red .v-btn__content,.agend-test:not(#ua_):not(#ua__).ua-cart [data-cy=\"delete-basket-trigger\"] .v-btn__content{color:var(--ua-redt)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart [data-cy=\"delete-basket-trigger\"]{min-height:44px!important;height:44px!important;padding:0 8px!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .basket-item-basket-price,.agend-test:not(#ua_):not(#ua__).ua-cart .basket-item-basket-price span{color:var(--ua-redt)!important;font-weight:800!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .old-price,.agend-test:not(#ua_):not(#ua__).ua-cart .product-card--price.old-price,.agend-test:not(#ua_):not(#ua__).ua-cart .total-text{color:var(--ua-mut)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .product-card--price:not(.old-price){color:var(--ua-redt)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .extra-informations,.agend-test:not(#ua_):not(#ua__).ua-cart .extra-informations *{color:var(--ua-mut)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .counter{background:var(--ua-gray)!important;border-radius:22px!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .counter .counter-button{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .counter .counter-label,.agend-test:not(#ua_):not(#ua__).ua-cart .counter .counter-unit,.agend-test:not(#ua_):not(#ua__).ua-cart .counter input.counter-text{color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart a.continue-shopping{display:inline-flex;align-items:center;min-height:44px!important;color:var(--ua-navy)!important;font-weight:600!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .remaining-cargo.cargo-information{bottom:var(--ua-sum-h,84px)!important;left:16px!important;right:16px!important;width:auto!important;margin:0 0 8px!important;background:#FFF6D6!important;border:1px solid #FFE08A!important;border-radius:14px!important;box-shadow:0 4px 14px rgba(27,31,42,.08)!important;padding-top:4px!important;padding-bottom:4px!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .remaining-cargo.cargo-information p,.agend-test:not(#ua_):not(#ua__).ua-cart .remaining-cargo.cargo-information p b{color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .remaining-cargo.cargo-information p b{color:var(--ua-redt)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .remaining-cargo.cargo-information>svg,.agend-test:not(#ua_):not(#ua__).ua-cart .feature-button .icon svg{filter:grayscale(1) brightness(.3)}\n.agend-test:not(#ua_):not(#ua__).ua-cart .remaining-cargo.cargo-information>button{width:44px!important;height:44px!important;min-width:44px!important;display:inline-flex;align-items:center;justify-content:center;color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .basket-container-wrapper{padding-bottom:calc(var(--ua-sum-h,84px) + 96px)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .mobile-order-summary .price-text{color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .mobile-order-summary .trigger-btn{min-width:44px!important;min-height:44px!important;display:flex;align-items:center;justify-content:center}\n.agend-test:not(#ua_):not(#ua__).ua-cart button.btn-success{background:var(--ua-red)!important;border-color:var(--ua-red)!important;color:#fff!important;min-height:48px!important;border-radius:14px!important;font-weight:700!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart button.product-card_button{min-height:44px!important;border-radius:12px!important;background:var(--ua-red)!important;border-color:var(--ua-red)!important;color:#fff!important;font-weight:700!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .slider-nav-btn{width:44px!important;height:44px!important;min-width:44px!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .slider-dots{gap:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .slider-dots .slider-dot{width:44px!important;height:44px!important;min-width:44px!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;position:relative;border-radius:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .slider-dots .slider-dot::before{content:\"\";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:4px;background:#C4C4C8}\n.agend-test:not(#ua_):not(#ua__).ua-cart .slider-dots .slider-dot.is-active::before{width:20px;margin-left:-10px;background:var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__).ua-cart .feature-button-label{color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__).ua-nf body{display:block;margin:0!important;padding:0 0 calc(64px + env(safe-area-inset-bottom))!important;background:#fff!important;min-height:0!important}\n.agend-test:not(#ua_):not(#ua__).ua-nf .errorPageContent{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #ua-nf-h{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid var(--ua-line)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-row{display:flex;align-items:center;height:56px;padding:0 6px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-ic{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;color:var(--ua-navy);background:none;border:0;padding:0;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-ic svg{width:24px;height:24px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-logo{display:inline-flex;align-items:center;min-height:44px;margin-left:2px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-logo img{height:30px;width:auto;display:block}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-sp{flex:1}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-m{text-align:center;padding:40px 0 8px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-code{font:600 88px/1 var(--ua-fre);color:var(--ua-red);letter-spacing:.02em}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-m h1{margin:16px 16px 8px;font:600 24px/1.2 var(--ua-fre);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-m p{margin:0 16px 24px;font:500 15px/1.5 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-s{margin:0 16px 28px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-s input{width:100%;height:48px;box-sizing:border-box;border:0;border-radius:24px;background:var(--ua-gray) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-opacity='.65' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\") 16px center/22px no-repeat;padding:0 16px 0 48px;font:500 15px var(--ua-pjs);color:var(--ua-navy);outline:0;-webkit-appearance:none}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-s input::placeholder{color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-m .ua-sec-h{text-align:left}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-m .ua-cats{text-align:left;margin-bottom:20px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-pad{padding:0 16px}\n.agend-test:not(#ua_):not(#ua__) a.ua-nf-home{display:flex;align-items:center;justify-content:center;gap:10px;height:52px;border-radius:14px;background:var(--ua-red);color:#fff;font:700 17px/1 var(--ua-pjs);text-decoration:none}\n.agend-test:not(#ua_):not(#ua__) a.ua-nf-home svg{width:24px;height:24px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-f{padding:32px 16px 24px;font:500 14px/1.5 var(--ua-pjs);color:var(--ua-navy)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-f .ua-flogo{display:inline-flex;min-height:44px;align-items:center}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-f .ua-flogo img{height:30px;width:auto}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-f a{color:var(--ua-navy);text-decoration:none;font-weight:600;display:inline-flex;align-items:center;min-height:44px}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-copy{color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-nav{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;height:64px;background:#fff;border-top:1px solid var(--ua-line);padding-bottom:env(safe-area-inset-bottom)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-nav a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--ua-navy);text-decoration:none;font:600 12px/1 var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-nav a svg{width:24px;height:24px}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani.ua-sx-box{position:fixed!important;top:0!important;left:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;max-height:none!important;margin:0!important;padding:0 0 24px!important;background:#fff!important;border:0!important;box-shadow:none!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;z-index:100000!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani.ua-sx-box .quickSearchContent{display:none!important}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani.ua-sx-box .isMobilInputContent{position:sticky!important;top:0;z-index:2;display:flex;align-items:center;gap:4px;margin:0!important;padding:8px 16px 8px 6px!important;width:auto!important;background:#fff!important;border-bottom:1px solid var(--ua-line)!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani .ua-sx-back,.agend-test:not(#ua_):not(#ua__) #divAramaAlani .ua-sx-x{flex:0 0 44px;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border:0;background:none;padding:0;color:var(--ua-navy);cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani .ua-sx-back svg{width:24px;height:24px}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani .ua-sx-x{position:absolute;right:16px;top:8px;color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani .ua-sx-x svg{width:20px;height:20px}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani .isMobilInputContent input.ticimaxSearchInput{flex:1 1 auto!important;width:auto!important;min-width:0;height:44px!important;margin:0!important;border:1.5px solid var(--ua-red)!important;border-radius:22px!important;background:var(--ua-gray) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-opacity='.65' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\") 14px center/22px no-repeat!important;padding:0 44px 0 46px!important;font:500 16px var(--ua-pjs)!important;color:var(--ua-navy)!important;box-shadow:none!important;outline:0;-webkit-appearance:none;box-sizing:border-box!important}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani .isMobilInputContent input.ticimaxSearchInput::-webkit-search-cancel-button{-webkit-appearance:none;display:none}\n.agend-test:not(#ua_):not(#ua__) #divAramaAlani .ticimax-search-mobil-close-btn{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;padding:0!important;margin:-1px!important;border:0!important}\n.agend-test:not(#ua_):not(#ua__) #ua-sx{display:block;color:var(--ua-navy);font-family:var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-sec{border-bottom:8px solid #F2F2F4;padding:4px 0}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-sec:last-child{border-bottom:0}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row{display:flex;align-items:center;gap:12px;min-height:48px;padding:0 16px;color:var(--ua-navy);text-decoration:none;font:500 16px/1.25 var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row i{display:inline-flex;flex:0 0 24px;width:24px;height:24px;color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row i svg{width:24px;height:24px}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row .ua-sx-t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row .ua-sx-t b{font-weight:800}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row .ua-sx-t span{font-weight:500}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row.is-cat{color:var(--ua-redt);font-weight:700}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-row.is-cat i{color:var(--ua-red)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-hd{display:flex;align-items:center;justify-content:space-between;min-height:44px;padding:4px 16px 0}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-hd b{font:800 16px/1.2 var(--ua-pjs)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-hd a,.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-hd button{display:inline-flex;align-items:center;min-height:44px;font:600 14px/1 var(--ua-pjs);color:var(--ua-redt);text-decoration:none;background:none;border:0;padding:0;cursor:pointer}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-hd button{color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-p{display:flex;align-items:center;gap:12px;min-height:72px;padding:6px 16px;color:var(--ua-navy);text-decoration:none;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-im{flex:0 0 56px;width:56px;height:56px;border:1px solid var(--ua-line);border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-im img{max-width:48px;max-height:48px;object-fit:contain}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-pi{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-pn{font:500 14.5px/1.35 var(--ua-pjs);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-pp{display:flex;align-items:baseline;gap:8px}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-pp b{font:800 16px/1.2 var(--ua-pjs);color:var(--ua-redt)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-pp s{font:500 13px/1.2 var(--ua-pjs);color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__) #ua-sx .ua-sx-chips{display:flex;flex-wrap:wrap;gap:8px;padding:4px 16px 12px}\n.agend-test:not(#ua_):not(#ua__) #ua-sx a.ua-sx-chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid #D9D9DE;border-radius:22px;color:var(--ua-navy);text-decoration:none;font:500 14.5px/1 var(--ua-pjs);box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__) #ua-sx a.ua-sx-chip svg{width:20px;height:20px;color:var(--ua-mut)}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab,.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab ul,.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper,.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper input.textbox,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetailButtonList,.agend-test:not(#ua_):not(#ua__).ua-member .forgotpasswordDiv,.agend-test:not(#ua_):not(#ua__).ua-member .newUserDivRow,.agend-test:not(#ua_):not(#ua__).ua-member .newUserDivLeft,.agend-test:not(#ua_):not(#ua__).ua-member .newUserLeftBox,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetail,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetailInputList{float:none!important;width:100%!important;box-sizing:border-box!important}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetailButtonList,.agend-test:not(#ua_):not(#ua__).ua-member .uyeGirisFormDetailInputList{display:block;clear:both}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper{clear:both}\n.agend-test:not(#ua_):not(#ua__).ua-member .forgotpasswordDiv{position:static!important;display:flex}\n.agend-test:not(#ua_):not(#ua__).ua-member .userDivTab li span{white-space:nowrap}\n.agend-test:not(#ua_):not(#ua__).ua-member .newUserWrapper .placeholderLabel{top:16px!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .header .v-container.header-wrp{padding:6px 16px!important;margin:0!important;max-width:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-cart .header .v-row{margin:0!important}\n.agend-test:not(#ua_):not(#ua__) .ua-nf-m .ua-nf-code,.agend-test:not(#ua_):not(#ua__) .ua-nf-m h1{font-family:var(--ua-fre)!important}\n.agend-test:not(#ua_):not(#ua__).ua-member span.TcxPassEye>a{width:44px;height:44px;align-items:center;justify-content:center}\n.agend-test:not(#ua_):not(#ua__).ua-member span.TcxPassEye>a:not([style*=\"none\"]){display:flex}\n.agend-test:not(#ua_):not(#ua__).ua-signup #divIcerik{padding:24px 16px 32px!important;margin:0!important;width:auto!important;max-width:none!important;box-sizing:border-box}\n.agend-test:not(#ua_):not(#ua__).ua-signup #newUyeOlSection,.agend-test:not(#ua_):not(#ua__).ua-signup .newUyeOlContainer,.agend-test:not(#ua_):not(#ua__).ua-signup .newUyeOlContainer>.newUyeOlRow,.agend-test:not(#ua_):not(#ua__).ua-signup .newUyeOlCol{padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important;width:auto!important;max-width:none!important;background:transparent!important;border:0!important;box-shadow:none!important}\n.agend-test:not(#ua_):not(#ua__).ua-signup #divIcerik a:not([class*=\"btn\"]):not([class*=\"Btn\"]){color:var(--ua-navy)!important;text-decoration:underline}\n.agend-test:not(#ua_):not(#ua__).ua-cart .remaining-cargo.cargo-information,.agend-test:not(#ua_):not(#ua__).ua-cart .feature-button .icon{color:var(--ua-navy)!important}\n.agend-test:not(#ua_):not(#ua__).ua-signup #newUyeOlSection .newUserWrapper input:not([type=checkbox]):not([type=radio]):not([type=hidden]),.agend-test:not(#ua_):not(#ua__).ua-signup #newUyeOlSection .newUserWrapper select{border:1px solid #CFCFD3!important;border-radius:12px!important;background-color:#fff!important;box-shadow:none!important}";
  /* Logo 11 (Lira U), kaynak sunum-logo/svg/lockup-11.svg, 30 Kasim 2026 toplantisinda secildi */
  var LOGO = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2000 423\"><path fill=\"#E3262E\" d=\"M413 304C401 358 358 401 304 413C277 418 245 422 211 422C177 422 146 418 119 413C64 401 21 358 9 304C4 277 0 245 0 211C0 188 2 156 9 119C21 64 64 21 119 9C146 4 177 0 211 0C245 0 277 4 304 9C358 21 401 64 413 119C420 156 422 188 422 211C422 234 420 266 413 304Z\"/><path fill=\"#1B1F2A\" d=\"M586 184C584 183 581 182 577 182C574 182 571 183 569 184C567 185 566 187 565 188C565 190 565 192 565 195V237C565 242 564 246 562 250C560 254 557 257 554 259C550 261 546 262 541 262C536 262 531 261 528 259C525 257 522 254 520 250C519 246 518 242 518 237V195C518 193 518 191 517 189C517 187 516 185 514 184C512 183 509 182 505 182C501 182 498 183 497 184C495 185 494 187 493 189C493 190 493 193 493 195V237C493 244 494 251 496 257C498 263 501 268 505 273C510 277 514 280 520 283C525 285 531 286 538 286C542 286 545 286 548 285C552 283 554 282 557 280C559 278 561 277 563 275C565 273 566 272 567 270L565 276C565 277 565 278 566 279C566 281 566 282 567 283C568 284 569 285 571 285C572 286 574 286 577 286C581 286 584 286 586 285C588 283 589 282 589 280C590 278 590 276 590 274V195C590 193 590 191 589 189C589 187 588 185 586 184ZM1245 184C1244 183 1241 182 1237 182C1233 182 1230 183 1228 185C1226 186 1225 189 1225 192L1226 198C1224 195 1222 193 1219 191C1216 188 1213 186 1209 185C1205 183 1200 183 1194 183C1188 183 1181 184 1176 187C1170 189 1165 193 1160 198C1156 203 1152 208 1149 214C1147 220 1146 227 1146 234C1146 241 1147 248 1149 254C1152 260 1156 266 1160 271C1164 276 1170 279 1175 282C1181 285 1187 286 1194 286C1200 286 1206 285 1210 283C1214 281 1218 279 1220 277C1223 274 1225 272 1226 270L1225 277C1225 280 1226 282 1228 284C1230 285 1233 286 1237 286C1241 286 1244 285 1245 284C1247 283 1248 282 1249 280C1249 278 1249 276 1249 273V196C1249 193 1249 191 1249 189C1248 187 1247 185 1245 184ZM1220 248C1218 252 1215 256 1211 258C1207 260 1203 262 1198 262C1193 262 1188 260 1184 258C1180 256 1176 252 1174 248C1172 244 1170 240 1170 235C1170 229 1172 225 1174 220C1176 216 1179 213 1184 211C1188 208 1192 207 1197 207C1202 207 1207 208 1210 210C1214 213 1217 216 1220 220C1222 224 1223 229 1223 234C1223 239 1222 244 1220 248ZM1123 196C1120 192 1115 188 1110 186C1105 183 1099 182 1092 182C1089 182 1085 183 1082 184C1079 185 1076 186 1073 188C1070 190 1067 192 1066 194C1064 196 1062 198 1061 200L1062 194C1062 193 1062 192 1062 191C1062 189 1061 188 1061 187C1060 186 1059 184 1057 184C1056 183 1053 182 1050 182C1046 182 1043 183 1041 184C1040 185 1038 186 1038 188C1038 190 1037 192 1037 194V273C1037 276 1038 278 1038 280C1038 282 1040 283 1041 284C1043 286 1046 286 1050 286C1054 286 1057 286 1058 285C1060 283 1061 282 1062 280C1062 278 1062 276 1062 274V231C1062 226 1063 222 1065 218C1067 215 1070 212 1074 210C1077 208 1082 207 1087 207C1092 207 1096 208 1099 210C1102 212 1105 215 1107 218C1109 222 1109 226 1109 231V273C1109 276 1110 278 1110 280C1110 282 1112 283 1113 284C1115 286 1118 286 1122 286C1126 286 1129 286 1131 285C1132 283 1134 282 1134 280C1134 278 1135 276 1135 274V232C1135 224 1134 217 1132 211C1130 205 1127 200 1123 196ZM908 262C906 261 904 261 902 261H854L908 204C909 203 910 201 911 200C911 198 912 196 912 195C912 191 910 188 908 186C906 184 903 182 899 182H831C829 182 827 183 825 183C823 184 821 185 820 186C819 188 818 191 818 195C818 199 819 202 820 204C821 205 823 206 825 207C827 207 829 208 831 208H873L817 264C816 266 815 267 815 269C814 270 814 272 814 274C814 278 815 281 817 283C819 285 822 286 826 286H901C904 286 906 286 908 286C910 285 911 284 913 282C914 281 914 278 914 274C914 270 914 267 913 265C912 264 910 262 908 262ZM799 184C797 183 794 182 790 182C786 182 783 183 782 184C780 185 779 187 778 188C778 190 778 192 778 195V237C778 242 777 246 775 250C773 254 770 257 766 259C763 261 758 262 753 262C748 262 744 261 741 259C737 257 735 254 733 250C731 246 731 242 731 237V195C731 193 730 191 730 189C729 187 728 185 727 184C725 183 722 182 718 182C714 182 711 183 709 184C708 185 706 187 706 189C706 190 705 193 705 195V237C705 244 707 251 709 257C711 263 714 268 718 273C722 277 727 280 733 283C738 285 744 286 750 286C754 286 758 286 761 285C764 283 767 282 770 280C772 278 774 277 776 275C778 273 779 272 780 270L778 276C778 277 778 278 778 279C779 281 779 282 780 283C781 284 782 285 783 285C785 286 787 286 790 286C794 286 797 286 799 285C800 283 801 282 802 280C802 278 803 276 803 274V195C803 193 802 191 802 189C801 187 800 185 799 184ZM691 258C689 256 688 254 686 253C684 252 683 251 681 251C680 251 678 251 677 252C676 253 674 254 673 255C672 256 670 257 668 258C667 259 665 260 662 261C660 261 657 262 655 262C650 262 645 261 641 258C637 256 634 253 631 249C629 244 628 240 628 234C628 229 629 224 631 220C634 216 637 213 641 211C645 208 650 207 655 207C658 207 660 207 662 208C664 209 666 210 668 211C670 212 671 213 673 214C675 215 677 216 679 217C682 218 685 217 689 213C690 212 691 210 692 209C693 208 693 207 694 205C694 203 694 201 693 200C691 198 690 197 688 195C686 193 684 191 681 189C678 187 674 185 669 184C665 182 660 182 655 182C649 182 642 183 636 185C629 188 624 191 619 196C614 200 610 206 606 212C603 219 602 226 602 234C602 243 603 250 606 257C610 263 614 269 619 273C624 278 630 281 636 283C642 286 649 287 656 287C660 287 665 286 669 285C673 284 677 282 681 280C684 279 686 277 688 275C690 274 692 272 693 270C694 268 695 266 695 264C694 263 693 260 691 258ZM1018 184C1016 183 1013 182 1009 182C1005 182 1002 183 1000 184C999 185 998 187 997 188C997 190 996 192 996 195V237C996 242 995 246 994 250C992 254 989 257 985 259C982 261 977 262 972 262C967 262 963 261 960 259C956 257 954 254 952 250C950 246 949 242 949 237V195C949 193 949 191 949 189C948 187 947 185 946 184C944 183 941 182 937 182C933 182 930 183 928 184C926 185 925 187 925 189C924 190 924 193 924 195V237C924 244 925 251 928 257C930 263 933 268 937 273C941 277 946 280 951 283C957 285 963 286 969 286C973 286 977 286 980 285C983 283 986 282 989 280C991 278 993 277 995 275C996 273 998 272 999 270L997 276C997 277 997 278 997 279C997 281 998 282 999 283C999 284 1001 285 1002 285C1004 286 1006 286 1009 286C1013 286 1016 286 1017 285C1019 283 1020 282 1021 280C1021 278 1022 276 1022 274V195C1022 193 1021 191 1021 189C1020 187 1019 185 1018 184ZM1810 192C1802 188 1794 185 1784 185C1777 185 1771 187 1765 189C1759 192 1753 196 1748 200C1744 205 1740 210 1738 216C1735 223 1734 229 1734 236C1734 244 1735 250 1738 256C1740 262 1744 268 1749 273C1753 277 1759 281 1765 283C1771 286 1778 287 1785 287C1792 287 1798 286 1804 284C1810 281 1816 277 1820 273C1825 268 1828 263 1831 256C1834 250 1835 244 1835 236C1835 226 1833 218 1828 210C1824 202 1818 196 1810 192ZM1818 256C1814 262 1810 267 1804 271C1798 274 1792 276 1784 276C1777 276 1771 274 1765 271C1759 267 1754 263 1751 256C1747 250 1745 244 1745 236C1745 229 1747 222 1751 216C1754 210 1759 205 1765 202C1770 198 1777 197 1784 197C1792 197 1798 198 1804 202C1810 205 1815 210 1818 216C1821 221 1823 228 1823 236C1823 243 1821 250 1818 256ZM1721 265C1720 264 1719 263 1718 262C1718 262 1717 261 1716 261C1715 261 1714 262 1713 262C1712 263 1711 264 1710 265C1708 267 1706 269 1703 270C1700 272 1697 273 1693 274C1690 275 1687 275 1684 275C1676 275 1669 274 1663 270C1657 267 1653 263 1650 257C1646 251 1645 244 1645 236C1645 229 1646 222 1650 216C1653 210 1657 205 1663 202C1669 199 1676 197 1684 197C1686 197 1689 198 1691 198C1694 199 1696 200 1698 201C1701 202 1703 203 1705 205C1707 207 1708 208 1710 210C1711 212 1713 213 1715 213C1715 213 1716 213 1717 212C1719 212 1719 211 1720 210C1721 209 1721 208 1721 207C1721 207 1721 205 1720 203C1718 200 1715 197 1711 195C1708 192 1703 190 1698 188C1693 187 1689 186 1684 186C1676 186 1669 187 1663 190C1657 192 1651 195 1647 200C1642 204 1638 210 1636 216C1634 222 1632 229 1632 236C1632 244 1634 251 1636 257C1638 263 1642 268 1647 273C1651 277 1657 281 1663 283C1670 285 1677 287 1684 287C1688 287 1692 286 1697 285C1701 283 1705 282 1710 279C1714 277 1717 275 1720 272C1721 271 1721 270 1722 269C1722 268 1722 268 1722 267C1722 266 1721 265 1721 265ZM1996 208C1993 201 1989 195 1984 191C1979 187 1972 186 1964 186C1959 186 1954 186 1950 188C1946 190 1942 193 1939 196C1936 200 1932 204 1929 210C1927 205 1924 200 1921 197C1918 193 1915 190 1911 188C1907 187 1902 186 1897 186C1894 186 1891 186 1888 187C1885 188 1882 189 1879 191C1876 192 1873 194 1871 196C1868 199 1867 201 1865 204V191C1865 189 1865 188 1864 187C1863 186 1862 186 1860 186C1858 186 1857 186 1856 186C1855 187 1855 187 1854 188C1854 189 1854 190 1854 191V280C1854 282 1854 283 1854 284C1855 285 1855 285 1856 286C1857 286 1858 286 1860 286C1861 286 1862 286 1863 286C1864 286 1865 285 1865 284C1866 283 1866 282 1866 280V233C1866 225 1867 219 1870 214C1872 208 1876 204 1881 201C1885 198 1891 197 1897 197C1902 197 1907 198 1910 201C1914 204 1916 208 1918 214C1920 219 1921 225 1921 233V280C1921 281 1921 282 1921 283C1921 284 1922 285 1922 285C1923 286 1924 286 1924 286C1926 287 1927 287 1928 287C1929 287 1931 286 1932 285C1932 284 1933 282 1933 281V233C1933 225 1934 219 1937 214C1940 208 1943 204 1948 201C1952 198 1958 197 1964 197C1969 197 1974 198 1977 201C1981 204 1984 208 1985 214C1987 219 1988 225 1988 233V280C1988 282 1988 283 1988 284C1989 285 1989 285 1990 286C1991 286 1993 286 1994 286C1996 286 1997 286 1998 286C1999 286 1999 285 1999 284C2000 283 2000 282 2000 280V233C2000 223 1999 215 1996 208ZM1353 197C1348 193 1343 189 1338 186C1332 184 1326 182 1319 182C1312 182 1306 184 1301 186C1296 189 1292 192 1289 196V148C1289 146 1289 143 1288 141C1288 139 1287 138 1285 137C1284 136 1281 135 1277 135C1273 135 1270 136 1268 137C1267 138 1265 139 1265 141C1265 143 1264 145 1264 148V274C1264 276 1265 278 1265 280C1265 282 1267 283 1268 285C1270 286 1273 286 1277 286C1281 286 1284 286 1286 284C1287 283 1288 281 1289 278V273C1292 277 1296 280 1301 282C1306 285 1312 286 1319 286C1326 286 1332 285 1338 282C1343 280 1348 276 1353 271C1357 266 1361 261 1363 254C1366 248 1367 241 1367 234C1367 227 1366 220 1363 214C1361 208 1357 202 1353 197ZM1339 248C1336 253 1333 256 1329 258C1325 260 1321 262 1316 262C1311 262 1307 260 1303 258C1299 256 1296 253 1293 248C1291 244 1290 240 1290 235C1290 229 1291 224 1293 220C1296 216 1299 213 1303 211C1307 208 1311 207 1316 207C1321 207 1325 208 1329 211C1333 213 1336 216 1339 220C1341 224 1342 229 1342 235C1342 240 1341 244 1339 248ZM1476 184C1474 183 1471 182 1467 182C1463 182 1460 183 1458 185C1456 186 1455 189 1455 192L1456 198C1455 195 1452 193 1449 191C1447 188 1443 186 1439 185C1435 183 1430 183 1425 183C1418 183 1412 184 1406 187C1400 189 1395 193 1391 198C1386 203 1383 208 1380 214C1377 220 1376 227 1376 234C1376 241 1377 248 1380 254C1383 260 1386 266 1390 271C1395 276 1400 279 1406 282C1412 285 1418 286 1425 286C1431 286 1436 285 1440 283C1445 281 1448 279 1451 277C1454 274 1456 272 1457 270L1455 277C1455 280 1456 282 1458 284C1460 285 1463 286 1467 286C1471 286 1474 285 1476 284C1478 283 1479 282 1479 280C1479 278 1480 276 1480 273V196C1480 193 1479 191 1479 189C1479 187 1478 185 1476 184ZM1450 248C1448 252 1445 256 1441 258C1437 260 1433 262 1428 262C1423 262 1418 260 1414 258C1410 256 1407 252 1405 248C1402 244 1401 240 1401 235C1401 229 1402 225 1404 220C1407 216 1410 213 1414 211C1418 208 1423 207 1428 207C1433 207 1437 208 1441 210C1445 213 1448 216 1450 220C1453 224 1454 229 1454 234C1454 239 1453 244 1450 248ZM1606 270C1604 270 1603 270 1601 271C1600 272 1599 272 1599 274C1598 275 1598 277 1598 279C1598 282 1598 284 1600 285C1601 286 1603 287 1606 287C1608 287 1610 286 1611 286C1612 285 1613 285 1614 283C1614 282 1614 281 1614 278C1614 275 1614 273 1613 272C1611 271 1609 270 1606 270ZM1578 264L1540 233L1568 207C1572 203 1573 201 1573 198C1574 196 1572 193 1568 189C1566 186 1564 185 1562 184C1560 184 1558 184 1557 184C1555 185 1552 187 1550 189L1521 217V148C1521 145 1521 143 1520 141C1520 139 1519 138 1517 136C1515 135 1513 135 1509 135C1505 135 1502 135 1500 136C1498 138 1497 139 1497 141C1496 143 1496 145 1496 148V274C1496 276 1496 278 1497 280C1497 282 1498 283 1500 285C1502 286 1504 286 1508 286C1512 286 1515 286 1517 285C1519 284 1520 282 1520 280C1521 278 1521 276 1521 274V249L1561 283C1564 285 1566 286 1568 287C1570 288 1572 288 1573 287C1575 286 1577 284 1580 282C1583 278 1584 275 1584 272C1584 270 1582 267 1578 264Z\"/><path fill=\"#fff\" d=\"M92 223C86 223 80 220 77 214C72 206 75 195 84 190L175 137C183 133 194 136 199 144C204 152 201 163 193 168L101 221C98 222 95 223 92 223ZM93 276C87 276 81 273 78 267C73 259 76 248 84 243L175 191C184 186 195 189 199 197C204 205 201 216 193 221L102 274C99 275 96 276 93 276ZM211 313C161 313 121 273 121 223V127C121 117 129 109 138 109C148 109 156 117 156 127V223C156 253 181 278 211 278C242 278 266 253 266 223V127C266 117 274 109 284 109C294 109 301 117 301 127V223C301 273 261 313 211 313Z\"/></svg>";
  var LOGO_URI = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(LOGO);
  var WA_NUM = '905337781933', WA_TXT = '0533 778 19 33';
  var IMG = 'https://static.ticimax.cloud/cdn-cgi/image/width=204,quality=80,format=auto/64168/uploads/urunresimleri/buyuk/';
  var ICO = {
    pct: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="#E3262E" stroke-width="2" stroke-linejoin="round"><path d="M4 10l8-6 8 6v10H4z"/><path d="M10 20v-5h4v5"/></svg>',
    baby: '<svg viewBox="0 0 24 24" fill="none" stroke="#E3262E" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M9 14.5c1.6 1.4 4.4 1.4 6 0"/><path d="M9.5 10h0M14.5 10h0" stroke-width="2.6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="#E3262E" stroke-width="2" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8" fill="#fff"/><circle cx="17" cy="17.5" r="1.8" fill="#fff"/></svg>',
    truckw: '<svg viewBox="0 0 24 24" fill="none" stroke="#FFC629" stroke-width="2" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    ret: '<svg viewBox="0 0 24 24" fill="none" stroke="#E3262E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="#E3262E" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="#E3262E" stroke-width="2" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="#1B1F2A" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#1E8E3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8l2.3 1.7 2.8-.2.9 2.7 2.3 1.6-.9 2.7.9 2.7-2.3 1.6-.9 2.7-2.8-.2L12 21.2l-2.3-1.7-2.8.2-.9-2.7-2.3-1.6.9-2.7-.9-2.7 2.3-1.6.9-2.7 2.8.2z"/><path d="M8.5 12l2.4 2.4 4.6-4.8"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    pkg: '<svg viewBox="0 0 24 24" fill="none" stroke="#1B1F2A" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>',
    retn: '<svg viewBox="0 0 24 24" fill="none" stroke="#1B1F2A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="#1B1F2A" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="#1B1F2A" stroke-width="2" stroke-linejoin="round"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="#1B1F2A" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-5 8-5s6.5 1 8 5"/></svg>'
  };
  /* Menu sirasi (Kerim karari): LEGO yok. Alt kategoriler canli menudeki linklerle ayni. */
  var CATS = [
    { t: 'Mutfak', u: '/mutfak', img: 'wmf-wmf-perfect-duduklu-tencere-45-l-158256.jpg', sub: [['Tencere ve Tava', '/tencere-tava-urunleri'], ['Düdüklü Tencere', '/duduklu-tencere'], ['Tencere Seti', '/tencere-seti'], ['Tava Seti', '/tava-seti'], ['Saklama Kapları', '/saklama-kaplari'], ['Cam Kapaklar', '/cam-kapaklar'], ['Diğer Mutfak Ürünleri', '/diger-mutfak-urunleri']] },
    { t: 'Sofra', u: '/sofra', img: 'atlanta-6-parca-200-cc-cam-bardak-seti-5b389a.jpg', sub: [['Kahvaltı Takımı', '/kahvalti-takimi'], ['Çay ve Kahve Setleri', '/cay-kahve-setleri'], ['Sürahiler ve Karaflar', '/surahiler-karaflar'], ['Tabak ve Kase', '/tabak-kase']] },
    { t: 'Oyuncak ve Hobi', u: '/oyuncak', img: 'barbie-dreamtopia-uzun-sacli-bebek-gtf-4fc-4d.jpg', sub: [['Barbie', '/barbie'], ['Hot Wheels', '/hot-wheels'], ['Fisher Price', '/fisher-price'], ['Nerf', '/nerf'], ['Kumandalı Oyuncaklar', '/kumandali-oyuncaklar'], ['Eğitici Oyuncaklar', '/egitici-oyuncaklar'], ['Plaj Oyuncakları', '/plaj-oyuncaklari']] },
    { t: 'Ev ve Yaşam', u: '/ev-yasam', ico: 'home', sub: [['Mutfak', '/mutfak'], ['Sofra', '/sofra'], ['Termoslar', '/termoslar'], ['Çerçeveler', '/cerceveler']] },
    { t: 'Anne Bebek', u: '/anne-bebek', ico: 'baby' },
    { t: 'Kozmetik', u: '/kozmetik', img: 'charlotte-tilbury-unreal-lips-healthy--dd-9ad.jpg' },
    { t: 'Kırtasiye', u: '/kirtasiye', img: 'bic-kids-couleur-ultra-yikanabilir-kec--a68a-.jpg' }
  ];
  /* v8 madde 20: anasayfa kategori seridi Figma 04 sirasiyla. Menu ve footer sirasi CATS ile ayni kalir (Kerim karari). */
  var HOME_ORDER = ['Mutfak', 'Ev ve Yaşam', 'Oyuncak ve Hobi', 'Anne Bebek', 'Sofra', 'Kozmetik', 'Kırtasiye'];
  function homeCats() { return HOME_ORDER.map(function (t) { return CATS.filter(function (c) { return c.t === t; })[0]; }).filter(Boolean); }
  /* v8 madde 19: Figma 12 Populer aramalar listesi (gercek arama verisi degil, Figma metni) */
  var POPULAR = ['düdüklü tencere', 'tencere seti', 'Fissler', 'saklama kabı', 'Barbie'];
  var FIRSAT_SUB = 'Stoktaki indirimli ürünler, her hafta yenilenir.';
  var SV = function (d, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '>' + d + '</svg>'; };
  var IC2 = {
    search: SV('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    chev: SV('<path d="M9 6l6 6-6 6"/>'),
    back: SV('<path d="M15 5l-7 7 7 7"/>'),
    x: SV('<path d="M6 6l12 12M18 6L6 18"/>'),
    grid: SV('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
    clock: SV('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    trend: SV('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
    menu: SV('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    heart: SV('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    bag: SV('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
    home: SV('<path d="M4 10l8-6 8 6v10H4z"/><path d="M10 20v-5h4v5"/>')
  };
  var CHIPS = [['Tümü', '/'], ['Mutfak indirimi', '/mutfak'], ['Düdüklü tencere', '/duduklu-tencere'], ['Tencere setleri', '/tencere-seti'], ['Sofra', '/sofra'], ['Oyuncak', '/oyuncak'], ['Kozmetik', '/kozmetik']];
  /* Ana sayfa bolum basliklari: canlidaki emojili buyuk harf basliklarin yerine */
  var HEADS = [
    [/FIRSAT/i, 'Fırsat Ürünler', '/firsat-urunler'],
    [/EV\s*&\s*YA/i, 'Ev ve Yaşam', '/ev-yasam'],
    [/YEN[İI]\s*GELEN/i, 'Yeni gelenler', ''],
    [/WONDERSKIN/i, 'Wonderskin ilk kez Türkiye\'de', ''],
    [/KOZMET/i, 'Kozmetik', '/kozmetik'],
    [/MARKALAR/i, 'Markalarımız', '']
  ];

  var D = document, H = D.documentElement;
  H.classList.add('agend-test');
  function addStyle() {
    if (D.getElementById('ua-style')) return;
    var f = D.createElement('link'); f.rel = 'stylesheet'; f.id = 'ua-fonts';
    f.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
    var s = D.createElement('style'); s.id = 'ua-style'; s.textContent = CSS;
    (D.head || H).appendChild(f); (D.head || H).appendChild(s);
  }
  addStyle();

  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  /* Ticimax dinleyicileri mobilde window.clickEvent (touchend) ile baglanir. Programatik click onlari tetiklemez, jQuery trigger tetikler. */
  function fire(e) {
    if (!e) return;
    var jq = window.jQuery;
    if (jq) { try { jq(e).trigger(window.clickEvent || 'click'); return; } catch (x) {} }
    e.click();
  }
  /* Ayni siteye giden mutlak adresi (http, www'siz) ayni kokenli yola cevirir: test cerezi yalniz www alan adinda gecerli */
  function loc(raw) {
    if (!raw) return raw;
    try {
      var u = new URL(raw, location.href);
      if (u.hostname.replace(/^www\./, '') === location.hostname.replace(/^www\./, '')) return u.pathname + u.search + u.hash;
    } catch (e) {}
    return raw;
  }
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function catImg(c, big) {
    if (c.img) return '<span class="ua-cat__img"><img loading="lazy" alt="" src="' + IMG + c.img + '"></span>';
    if (c.red) return '<span class="ua-cat__img is-red">' + ICO.pct + '</span>';
    return '<span class="ua-cat__img is-ico">' + ICO[c.ico] + '</span>';
  }
  function searchUrl(v) { return '/Arama?1&kelime=' + encodeURIComponent(v).replace(/%20/g, '+'); }

  var page = 'other';
  function detect() {
    var b = D.body;
    if (b.classList.contains('homeBody') || $('#header.homeHeader')) page = 'home';
    else if ($('#divIcerik.searchContainer')) page = 'search';
    else if ($('#divIcerik.categoryContainer')) page = 'category';
    else if ($('#divIcerik.productDetailContainer') || $('#ProductDetailMain')) page = 'product';
    else if (/^\/checkout/i.test(location.pathname) || /sepetim/i.test(location.pathname)) page = 'cart';
    else if ($('.errorPageContent') && !$('#header')) page = 'nf';
    H.classList.add('ua-' + page);
    if (page === 'category' || page === 'search') H.classList.add('ua-list');
    if (page === 'home' || page === 'category' || page === 'search') H.classList.add('ua-has-search');
    var path = location.pathname.replace(/\/$/, '').toLowerCase();
    if (path === '/iade-degisim-kosullari') H.classList.add('ua-page-iade');
    if (path === '/bize-ulasin' || path === '/iletisim') H.classList.add('ua-page-contact');
    /* v8 madde 10: UyeGiris, UyeOl, SifremiUnuttum ve oturumsuz Hesabim/Favoriler (UyeGiris'e yonlenir) */
    if ($('#divNewUyeGirisContent, .newUserLoginContent') || /^\/uyegiris/.test(path)) H.classList.add('ua-member');
    else if ($('#newUyeOlSection') || /^\/uyeol/.test(path)) H.classList.add('ua-signup');
    if (page === 'search') { try { var q = new URLSearchParams(location.search).get('kelime'); if (q) recentAdd(q); } catch (e) {} }
    b.classList.add('agend-test');
  }

  /* ---------- Ortak ---------- */
  function trustCards() {
    return '<div class="ua-scroll ua-trust">' +
      '<div class="ua-tc"><span class="ua-tc__i">' + ICO.truck + '</span><span><b>Aynı gün kargo</b><small>Kadıköy deposundan</small></span></div>' +
      '<div class="ua-tc"><span class="ua-tc__i">' + ICO.ret + '</span><span><b>14 gün iade</b><small>Kolay iade ve değişim</small></span></div>' +
      '<div class="ua-tc"><span class="ua-tc__i">' + ICO.box + '</span><span><b>1.000 TL üzeri</b><small>Kargo bedava</small></span></div>' +
      '</div>';
  }
  function header() {
    var h = $('#header'); if (!h || $('#ua-band')) return;
    var band = el('div', '', ICO.truckw + '<span>Aynı gün kargo ve 14 gün kolay iade</span>'); band.id = 'ua-band';
    h.insertBefore(band, h.firstChild);
    var hc = $('.headerContent', h);
    if (hc && page !== 'product') {
      var fav = el('button', ''); fav.id = 'ua-hfav'; fav.type = 'button'; fav.setAttribute('aria-label', 'Favoriler');
      fav.addEventListener('click', function () { var a = $('.bottomHead .favoC a'); if (a) a.click(); });
      hc.appendChild(fav);
    }
    var inp = $('#txtbxArama'); if (inp) inp.setAttribute('placeholder', 'Ürün, marka ya da kategori ara');
    var menuBtn = $('.mobilMenuAcButton');
    if (menuBtn) menuBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); openDrawer(); }, true);
    function pad() {
      var n = h.offsetHeight;
      D.body.style.setProperty('padding-top', n + 'px', 'important');
      H.style.setProperty('--ua-header-h', n + 'px');
    }
    pad(); setTimeout(pad, 600); window.addEventListener('resize', pad);
  }
  function bottomNav() {
    var ul = $('.bottomHead ul') || $('.bottomHead'); if (!ul || $('.ua-catC')) return;
    var home = $('.homeC', ul), fav = $('.favoC', ul), cart = $('.cartC', ul);
    var cat = el('li', 'ua-catC', '<a href="javascript:void(0)"><span>Kategoriler</span></a>');
    var src = el('li', 'ua-srcC', '<a href="javascript:void(0)"><span>Arama</span></a>');
    cat.firstChild.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); });
    src.firstChild.addEventListener('click', function (e) {
      e.preventDefault();
      var i = $('#txtbxArama');
      if (i && i.offsetParent) { scrollTo(0, 0); i.focus(); } else openDrawer(true);
    });
    if (home && home.parentNode) home.parentNode.insertBefore(cat, home.nextSibling);
    if (cat.parentNode) cat.parentNode.insertBefore(src, cat.nextSibling);
    if (fav) { var s = $('span', fav); if (s) s.textContent = 'Favoriler'; }
    if (cart) { var s2 = $('span', cart); if (s2) s2.textContent = 'Sepet'; }
    if (page === 'home' && home) home.classList.add('ua-active');
    if ((page === 'category') && cat) cat.classList.add('ua-active');
    if (page === 'search' && src) src.classList.add('ua-active');
  }
  function linkByText(re) {
    var a = $$('#footer a, .bottomHead a').filter(function (x) { return re.test(txt(x)); })[0];
    return a ? loc(a.getAttribute('href')) : null;
  }
  function drawer() {
    if ($('#ua-drawer')) return;
    var d = el('div', ''); d.id = 'ua-drawer'; d.setAttribute('aria-hidden', 'true');
    var h = '<div class="ua-dr-h"><button type="button" class="ua-dr-x" aria-label="Kapat"></button>' + '<img alt="ucuzunabak.com" src="' + LOGO_URI + '">' + '</div>';
    h += '<form class="ua-dr-s" action="/Arama"><input type="search" enterkeyhint="search" placeholder="Ürün, marka ya da kategori ara" aria-label="Ara"></form>';
    h += '<div class="ua-dr-l">Kategoriler</div><ul class="ua-dr-ul">';
    CATS.forEach(function (c) {
      h += '<li><div class="ua-dr-row"><a href="' + c.u + '" style="display:contents">' + catImg(c) + '<span class="ua-dr-t">' + c.t + '</span></a>' + (c.sub ? '<button type="button" class="ua-dr-tg" aria-label="' + c.t + ' alt kategorileri"></button>' : '') + '</div>';
      if (c.sub) {
        h += '<ul class="ua-dr-sub">';
        c.sub.forEach(function (s) { h += '<li><a href="' + s[1] + '">' + s[0] + '</a></li>'; });
        h += '<li><a class="ua-all" href="' + c.u + '">Tümünü gör</a></li></ul>';
      }
      h += '</li>';
    });
    h += '<li><a class="ua-dr-row is-red" href="/firsat-urunler">' + catImg({ red: 1 }) + '<span class="ua-dr-t">Fırsat Ürünler</span></a></li></ul>';
    h += '<div class="ua-dr-sep"></div>';
    var acc = linkByText(/^Hesabım$/) || '/Hesabim';
    var iade = linkByText(/İade ve Değişim/i) || '/iade-degisim-kosullari';
    var ilet = linkByText(/Bize Ulaşın/i) || '/bize-ulasin';
    h += '<a class="ua-dr-link" href="/Hesabim#/Siparislerim">' + ICO.pkg + 'Sipariş takibi</a>';
    h += '<a class="ua-dr-link" href="' + esc(acc) + '">' + ICO.user + 'Hesabım</a>';
    h += '<a class="ua-dr-link" href="' + esc(iade) + '">' + ICO.retn + 'İade ve değişim</a>';
    h += '<a class="ua-dr-link" href="' + esc(ilet) + '">' + ICO.mail + 'İletişim</a>';
    h += '<a class="ua-dr-link" href="https://wa.me/' + WA_NUM + '" target="_blank" rel="noopener">' + ICO.chat + 'WhatsApp destek</a>';
    h += '<div class="ua-dr-foot">WhatsApp destek: ' + WA_TXT + '</div>';
    d.innerHTML = h;
    D.body.appendChild(d);
    $('.ua-dr-x', d).addEventListener('click', closeDrawer);
    $$('.ua-dr-tg', d).forEach(function (b) { b.addEventListener('click', function () { b.closest('li').classList.toggle('is-open'); }); });
    $('.ua-dr-s', d).addEventListener('submit', function (e) { e.preventDefault(); var v = $('input', d).value.trim(); if (v.length > 1) location.href = searchUrl(v); });
  }
  function openDrawer(focus) {
    drawer(); var d = $('#ua-drawer'); d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false'); H.classList.add('ua-drawer-open');
    if (focus === true) setTimeout(function () { $('.ua-dr-s input', d).focus(); }, 250);
  }
  function closeDrawer() { var d = $('#ua-drawer'); if (!d) return; d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); H.classList.remove('ua-drawer-open'); }
  function footer() {
    var f = $('#footer'); if (!f || $('#ua-foot')) return;
    function L(re) { var x = $$('a', f).filter(function (a) { return re.test(txt(a)); })[0]; return x ? loc(x.getAttribute('href')) : null; }
    function grp(t, items) {
      var li = items.filter(function (x) { return x[1]; }).map(function (x) { return '<li><a href="' + esc(x[1]) + '">' + x[0] + '</a></li>'; }).join('');
      return li ? '<details class="ua-fg"><summary>' + t + '</summary><ul>' + li + '</ul></details>' : '';
    }
    var ig = $('a[href*="instagram.com"]', f);
    var h = '<div class="ua-nl"><small>Fırsat bülteni</small><b>İndirimleri ilk sen duy</b><p>Yeni fırsatları e-postayla haber verelim.</p><div class="ua-nl-f"></div></div>';
    h += '<div class="ua-fb"><a class="ua-flogo" href="/"><img alt="ucuzunabak.com" src="' + LOGO_URI + '"></a>';
    h += '<div class="ua-fwa">WhatsApp destek: <a href="https://wa.me/' + WA_NUM + '" target="_blank" rel="noopener">' + WA_TXT + '</a></div>';
    if (ig) h += '<div class="ua-fig">Instagram: <a href="' + esc(ig.getAttribute('href')) + '" target="_blank" rel="noopener">@ucuzunabak.co</a></div>';
    h += grp('Kurumsal', [['Hakkımızda', L(/Hakkımızda/i)], ['Bize ulaşın', L(/Bize Ulaşın/i)]]);
    h += grp('Yardım, kargo ve iade', [['Sipariş takibi', L(/Sipariş Takibi/i) || '/Hesabim#/Siparislerim'], ['İade taleplerim', L(/İade Taleplerim/i)], ['İade ve değişim koşulları', L(/İade ve Değişim/i)], ['Sepetim', L(/^Sepetim$/i)], ['Hesabım', L(/^Hesabım$/i)]]);
    h += grp('Kategoriler', CATS.map(function (c) { return [c.t, c.u]; }).concat([['Fırsat Ürünler', '/firsat-urunler']]));
    h += grp('Sözleşmeler ve KVKK', [['Üyelik sözleşmesi', L(/Üyelik Sözleşmesi/i)], ['KVKK', L(/^KVKK$/i)], ['İade ve değişim koşulları', L(/İade ve Değişim/i)]]);
    h += '<div class="ua-fchips"><span>PayTR ile güvenli ödeme</span><span>3D Secure</span></div>';
    h += '<div class="ua-fcopy">© ' + new Date().getFullYear() + ' ucuzunabak.com</div></div>';
    var box = el('div', '', h); box.id = 'ua-foot';
    f.insertBefore(box, f.firstChild);
    /* bulten: Ticimax'in kendi alani tasinir, saveNewsletter() calismaya devam eder */
    var inp = $('#txtbxNewsletterMail'), btn = $('#btnMailKaydet'), slot = $('.ua-nl-f', box);
    if (inp && btn) { inp.setAttribute('placeholder', 'E-posta adresin'); btn.textContent = 'Abone ol'; slot.appendChild(inp); slot.appendChild(btn); }
    else $('.ua-nl', box).remove();
  }
  function crumbs() {
    var ul = $('.breadcrumb'); if (!ul || $('.ua-bc')) return;
    var items = $$('li', ul).map(function (li) { var a = $('a', li); return { t: txt($('span', li) || li), u: a ? loc(a.getAttribute('href')) : null }; }).filter(function (x) { return x.t; });
    if (!items.length) return;
    var h = items.map(function (x, i) { return i === items.length - 1 ? '<b>' + esc(x.t) + '</b>' : '<a href="' + esc(x.u || '/') + '">' + esc(x.t) + '</a><i>/</i>'; }).join('');
    var nav = el('nav', 'ua-bc', h); nav.setAttribute('aria-label', 'Sayfa yolu');
    ul.parentNode.insertBefore(nav, ul);
  }
  function flag() {
    if ($('#ua-flag')) return;
    var b = el('div', '', 'AGEND TEST'); b.id = 'ua-flag'; b.title = 'Test görünümünden çık';
    b.addEventListener('click', function () { location.href = location.pathname + '?agendtest=0'; });
    D.body.appendChild(b);
  }

  /* ---------- Urun kartlari ---------- */
  function cards(root) {
    $$('.productItem', root).forEach(function (p) {
      $$('.urunListeSpanSepeteEkle', p).forEach(function (s) { if (s.textContent !== 'Sepete ekle') s.textContent = 'Sepete ekle'; });
      $$('.newIcon', p).forEach(function (s) { if (txt(s) !== 'Yeni') s.textContent = 'Yeni'; });
      $$('.firsatIcon', p).forEach(function (s) { if (txt(s) !== 'Fırsat') s.textContent = 'Fırsat'; });
      $$('.TukendiIco span', p).forEach(function (s) { if (txt(s) !== 'Tükendi') s.textContent = 'Tükendi'; });
      if (p.classList.contains('StokYok') && !$('.ua-notify', p)) {
        var link = $('.productName a', p) || $('a.detailUrl', p);
        var d = $('.productDetail', p) || p;
        if (link) { var a = el('a', 'ua-notify', 'Gelince haber ver'); a.href = link.getAttribute('href'); d.appendChild(a); }
      }
    });
  }

  /* ---------- Ana sayfa ---------- */
  function home() {
    var anchor = $('#sliderblok_0') || $('#mainHolder_divDesign section.landing-block');
    if (anchor && !$('#ua-top')) {
      var top = el('section', ''); top.id = 'ua-top';
      var h = '<div class="ua-scroll ua-chips">';
      CHIPS.forEach(function (c, i) { h += '<a class="ua-chip' + (i === 0 ? ' is-on' : '') + '" href="' + c[1] + '">' + c[0] + '</a>'; });
      h += '</div><div class="ua-sec-h"><h2>Kategoriler</h2><button type="button" class="ua-more ua-allcats">Tümü</button></div><div class="ua-scroll ua-cats">';
      h += '<a class="ua-cat" href="/firsat-urunler">' + catImg({ red: 1 }) + '<span class="ua-cat__t">Fırsat Ürünler</span></a>';
      homeCats().forEach(function (c) { h += '<a class="ua-cat" href="' + c.u + '">' + catImg(c) + '<span class="ua-cat__t">' + c.t + '</span></a>'; });
      h += '</div>' + trustCards();
      top.innerHTML = h;
      anchor.parentNode.insertBefore(top, anchor);
      $('.ua-allcats', top).addEventListener('click', function () { openDrawer(); });
    }
    $$('section.landing-block[id^="boshtml_"]').forEach(function (s) {
      if (s.classList.contains('ua-hsec') || s.id === 'boshtml_1' || s.id === 'boshtml_17' || s.id === 'boshtml_18') return;
      var t = txt(s); if (!t || t.length > 60) return;
      var hit = HEADS.filter(function (x) { return x[0].test(t); })[0];
      var title = hit ? hit[1] : t.replace(/[^\p{L}\p{N}\s&'!.,-]/gu, '').trim();
      if (!hit) title = title.charAt(0) + title.slice(1).toLocaleLowerCase('tr-TR');
      var hd = el('div', 'ua-sec-h', '<h2>' + esc(title) + '</h2>' + (hit && hit[2] ? '<a class="ua-more" href="' + hit[2] + '">Tümünü gör</a>' : ''));
      s.classList.add('ua-hsec'); s.insertBefore(hd, s.firstChild);
      if (hit && hit[2] === '/firsat-urunler') s.insertBefore(el('p', 'ua-sec-sub', esc(FIRSAT_SUB)), hd.nextSibling);
    });
  }

  /* ---------- Kategori ve arama ---------- */
  function list() {
    var ct = $('.categoryTitle'); if (!ct || $('.ua-ltitle')) return;
    var crumbs = $$('.breadcrumb li', ct), title = '', label = '';
    if (page === 'search') {
      var q = /[?&]kelime=([^&]*)/.exec(location.search);
      title = q ? decodeURIComponent(q[1].replace(/\+/g, ' ')) : 'Arama';
      label = 'Arama sonuçları';
      var i = $('#txtbxArama'); if (i && q) i.value = title;
    } else title = txt(crumbs[crumbs.length - 1]);
    var box = el('div', 'ua-ltitle', (label ? '<small>' + label + '</small>' : '') + '<h1>' + esc(title) + '</h1>');
    var bc = $('.categoryTitleText', ct);
    if (bc && bc.parentNode) bc.parentNode.insertBefore(box, bc.nextSibling); else ct.appendChild(box);
    /* hizli cipler: canli menudeki alt kategoriler */
    var path = location.pathname.replace(/\/$/, '');
    var link = path && $$('#HeaderMenu2 a').filter(function (a) { return a.getAttribute('href') === path; })[0];
    var subs = link ? $$(':scope > ul > li > a', link.parentNode) : [];
    if (subs.length) {
      var c = el('div', 'ua-scroll ua-lchips', subs.map(function (a) { return '<a class="ua-chip" href="' + esc(a.getAttribute('href')) + '">' + esc(txt(a).replace(/&/g, 've')) + '</a>'; }).join(''));
      box.parentNode.insertBefore(c, box.nextSibling);
    }
    btnLabels();
    var al = $('#divSayfalamaAlt');
    if (al && !$('#ua-ltrust')) { var t = el('div', '', trustCards()); t.id = 'ua-ltrust'; al.parentNode.insertBefore(t, al.nextSibling); }
    soldOutLast();
  }
  function btnLabels() {
    $$('.mobilFilterBtn').forEach(function (b) { if (txt(b) !== 'Filtrele') b.textContent = 'Filtrele'; });
    $$('.mobilSiralamBtn').forEach(function (b) { if (txt(b) !== 'Sırala') b.textContent = 'Sırala'; });
  }
  function setText(a, t) {
    var n = Array.prototype.filter.call(a.childNodes, function (x) { return x.nodeType === 3 && x.nodeValue.trim(); })[0];
    if (n) n.nodeValue = t; else a.appendChild(D.createTextNode(t));
  }
  function soldOutLast() {
    var g = $('#ProductPageProductList'); if (!g) return;
    var out = $$(':scope > .ItemOrj', g).filter(function (i) { return $('.productItem.StokYok', i); });
    var old = $('.ua-soldh', g); if (old) old.remove();
    if (!out.length) return;
    var hd = el('div', 'ua-soldh', '<b>Tükenen ürünler (' + out.length + ')</b><small>Listenin sonunda durur. Stoka girince haber verebiliriz.</small>');
    g.appendChild(hd); out.forEach(function (i) { g.appendChild(i); });
  }

  /* ---------- Urun detay ---------- */
  function product() {
    var right = $('.RightDetail'); if (!right || $('#ua-buybar')) return;
    var name = $('.ProductName'), h1 = $('.ProductName h1');
    var brandA = $('#divMarka a'), brand = txt(brandA);
    if (brand) { var b = el('a', 'ua-pbrand', esc(brand)); b.href = brandA.getAttribute('href'); right.insertBefore(b, right.firstChild); }
    var left = $('.leftImage');
    var pct = txt($('#ltrIndirimOrani'));
    if (pct && left) left.appendChild(el('span', 'ua-pbadge', '%' + esc(pct)));
    var pia = $('#pnlFiyatlar .PiyasafiyatiContent');
    if (pct && pia) pia.parentNode.insertBefore(el('span', 'ua-ppill', '%' + esc(pct) + ' indirim'), pia.nextSibling);
    var pl = $('.PriceList');
    if (pl) {
      var pname = txt(h1);
      var garanti = /^(WMF|Tefal|Fissler)$/i.test(brand) && !/family\s*line/i.test(pname);
      var rows = el('div', 'ua-prows', '<div class="ua-prow">' + ICO.card + '<span>Peşin fiyatına 2 taksit</span></div>' +
        '<div class="ua-prow">' + ICO.check + '<span>' + (garanti ? 'Orijinal ürün, faturalı ve garantili' : 'Orijinal ürün, faturalı') + '</span></div>');
      var dcard = el('div', 'ua-dcard', '' +
        '<div class="ua-drow"><span class="ua-tc__i">' + ICO.truck + '</span><span><b>Aynı gün kargo</b><small>Kadıköy deposundan gönderilir</small></span></div>' +
        '<div class="ua-drow"><span class="ua-tc__i">' + ICO.box + '</span><span><b>1.000 TL üzeri kargo bedava</b><small>Sepet toplamına göre uygulanır</small></span></div>' +
        '<div class="ua-drow"><span class="ua-tc__i">' + ICO.ret + '</span><span><b>14 gün içinde kolay iade</b><small>İade ve değişim koşulları geçerlidir</small></span></div>' +
        '<div class="ua-drow"><span class="ua-tc__i">' + ICO.lock + '</span><span><b>Güvenli ödeme</b><small>PayTR altyapısı ve 3D Secure</small></span></div>');
      right.appendChild(rows); right.appendChild(dcard);
    }
    $$('.mobilTab > ul > li > a').forEach(function (a) {
      var t = txt(a); if (/özell/i.test(t.toLocaleLowerCase('tr-TR'))) a.setAttribute('data-ua-label', 'Ürün açıklaması');
    });
    /* sabit fiyat ve sepete ekle cubugu */
    var now = txt($('.IndirimliFiyatContent .spanFiyat')) || txt($('#pnlFiyatlar .spanFiyat'));
    var was = txt($('.PiyasafiyatiContent .spanFiyat'));
    var add = $('.btnAddBasketOnDetail');
    var addVisible = add && add.closest('#divSatinAl') && getComputedStyle(add.closest('#divSatinAl')).display !== 'none';
    var bar = el('div', '', '<div class="ua-bb-p">' + (was && pct ? '<span class="ua-bb-old"><s>' + esc(was) + '</s><em>%' + esc(pct) + '</em></span>' : '') + '<span class="ua-bb-now">' + esc(now) + '</span></div>' +
      '<button type="button" class="' + (addVisible ? '' : 'is-out') + '">' + (addVisible ? ICO.bag + 'Sepete ekle' : 'Gelince haber ver') + '</button>');
    bar.id = 'ua-buybar';
    D.body.appendChild(bar);
    $('button', bar).addEventListener('click', function () {
      if (addVisible) { fire(add); return; }
      var g = $('#divGelinceHaberVer a, .UGelinceHaberVer a');
      if (g) { if (g.getAttribute('onclick')) g.click(); else fire(g); }
    });
  }

  /* ---------- v2: logo, urun ust bar, galeri, benzer urunler, vitrin sekmeleri ---------- */
  function logo() {
    $$('#header #logo img, #footer .footerLogo img').forEach(function (i) {
      if (i.getAttribute('src') === LOGO_URI) return;
      i.removeAttribute('srcset'); i.src = LOGO_URI; i.alt = 'ucuzunabak.com'; i.classList.add('ua-logo');
    });
  }
  function catLink() {
    var a = $$('.ua-bc a').filter(function (x) { return x.getAttribute('href') !== '/'; });
    return a.length ? a[a.length - 1].getAttribute('href') : '/';
  }
  function productBar() {
    var hc = $('#header .headerContent'); if (!hc || $('#ua-hback')) return;
    var back = el('button', ''); back.id = 'ua-hback'; back.type = 'button'; back.setAttribute('aria-label', 'Geri');
    back.addEventListener('click', function () {
      if (D.referrer && D.referrer.indexOf(location.host) > -1 && history.length > 1) history.back(); else location.href = catLink();
    });
    var sh = el('button', ''); sh.id = 'ua-hshare'; sh.type = 'button'; sh.setAttribute('aria-label', 'Paylaş');
    sh.addEventListener('click', function () {
      var u = location.href.replace(/[?&]agendtest=1/, ''), t = txt($('.ProductName h1'));
      if (navigator.share) { navigator.share({ title: t, url: u }).catch(function () {}); return; }
      var w = $('.product_social_icon_wrapper'); if (w) w.classList.toggle('ua-show');
    });
    hc.appendChild(back); hc.appendChild(sh);
  }
  function iadeHref() {
    var il = $$('#footer a').filter(function (a) { return /İade ve Değişim/i.test(txt(a)); })[0];
    var raw = (il && il.getAttribute('href')) || '/iade-degisim-kosullari';
    try {
      var u = new URL(raw, location.href);
      if (u.hostname.replace(/^www\./, '') === location.hostname.replace(/^www\./, '')) return u.pathname + u.search + u.hash;
    } catch (e) {}
    return '/iade-degisim-kosullari';
  }
  function fillIade(panel, href) {
    var fallback = '<p>14 gün içinde kolay iade. İade ve değişim koşulları geçerlidir.</p><a class="ua-acc-more" href="' + esc(href) + '">Tüm koşulları oku</a>';
    fetch(href, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      if (!html) { panel.innerHTML = fallback; return; }
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var root = $('#divIcerik', doc) || doc.body;
      var all = [];
      $$('p', root).forEach(function (p) {
        var t = txt(p);
        if (t.length < 60) return;
        if (/Nasıl İade Edebilirim|Ayıplı veya Kusurlu/i.test(t) && t.length < 120) return;
        if (/0530\s*703|@ucuzunabak/i.test(t)) return;
        t = t.replace(/\s*;\s*/g, '. ').replace(/[âîûÂÎÛ]/g, function (c) { return ({ â: 'a', î: 'i', û: 'u', Â: 'A', Î: 'I', Û: 'U' })[c]; });
        if (t.length > 420) { var cut = t.lastIndexOf('.', 400); t = cut > 120 ? t.slice(0, cut + 1) : t.slice(0, 400); }
        all.push(t);
      });
      var pick = [];
      function take(re) { all.forEach(function (t) { if (pick.length < 3 && re.test(t) && pick.indexOf(t) < 0) pick.push(t); }); }
      take(/aşağıdaki koşullara uyması halinde iade edebilirsiniz/); take(/3 iş günü/); take(/orijinal kutusu|ambalajı zarar/i);
      if (pick.length < 2) take(/14 gün/);
      if (pick.length < 2) pick = all.slice(0, 3);
      if (!pick.length) { panel.innerHTML = fallback; return; }
      panel.innerHTML = pick.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '<a class="ua-acc-more" href="' + esc(href) + '">Tüm koşulları oku</a>';
    }).catch(function () { panel.innerHTML = fallback; });
  }
  function accLink() {
    if ($('#ua-ship')) return;
    var mt = $('.mobilTab'); if (!mt) return;
    var href = iadeHref();
    var box = el('div', 'ua-acc'); box.id = 'ua-ship';
    var btn = el('button', 'ua-acc-btn', 'Kargo ve iade koşulları');
    btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
    var panel = el('div', 'ua-acc-panel'); panel.hidden = true;
    box.appendChild(btn); box.appendChild(panel);
    var host = mt.closest('#divUrunOzellikAlani') || mt;
    host.parentNode.insertBefore(box, host.nextSibling);
    var loaded = false;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var on = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      box.classList.toggle('is-open', on);
      panel.hidden = !on;
      if (on && !loaded) { loaded = true; fillIade(panel, href); }
    });
  }
  function bindAccordions() {
    $$('.mobilTab > ul > li').forEach(function (li) {
      var a = $(':scope > a', li); if (!a || a.dataset.uaAcc) return;
      a.dataset.uaAcc = '1'; a.setAttribute('role', 'button');
      var panel = $('.urunDetayPanel', li);
      function sync() {
        var open = !!(panel && panel.offsetParent && getComputedStyle(panel).display !== 'none');
        a.setAttribute('aria-expanded', open ? 'true' : 'false');
        li.classList.toggle('is-open', open);
      }
      a.addEventListener('click', function (e) { e.preventDefault(); setTimeout(sync, 30); });
      sync();
    });
  }
  function dockPx() {
    if (page === 'product') {
      var b = $('#ua-buybar'); if (b && getComputedStyle(b).display !== 'none') return b.offsetHeight + 8;
    }
    var n = $('.bottomHead');
    return (n && n.offsetHeight ? n.offsetHeight : 64) + 8;
  }
  function cookieOn() {
    var p = $('#cerekKullanimUyari, .cerezPopupUyari');
    if (!p) return false;
    var s = getComputedStyle(p);
    return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity || '1') > 0.05 && p.getBoundingClientRect().height > 8;
  }
  function cookieSync() {
    var on = cookieOn();
    H.classList.toggle('ua-cookie-on', on);
    H.style.setProperty('--ua-dock', dockPx() + 'px');
    var p = $('#cerekKullanimUyari, .cerezPopupUyari');
    if (on && p) H.style.setProperty('--ua-cookie-h', Math.ceil(p.getBoundingClientRect().height) + 'px');
    var x = p && $('.closeBtn', p);
    if (x && !x.dataset.ua) {
      x.dataset.ua = '1'; x.setAttribute('role', 'button'); x.setAttribute('aria-label', 'Kapat');
      x.addEventListener('click', function () { setTimeout(cookieSync, 30); setTimeout(cookieSync, 200); });
    }
  }
  function hideLegoBrands() {
    $$('#markaslider_16 a, .markaSlider a').forEach(function (a) {
      var img = $('img', a);
      var t = ((img && (img.getAttribute('alt') || '')) + ' ' + (a.getAttribute('href') || '') + ' ' + (a.getAttribute('title') || '')).toLocaleLowerCase('tr-TR');
      if (!/lego/.test(t)) return;
      var item = a.closest('.owl-item') || a.closest('li');
      if (item) item.classList.add('ua-hide');
    });
  }
  function gallery() {
    var box = $('#divMobileImageList'), left = $('.leftImage'); if (!box || !left || $('.ua-thumbs')) return;
    var items = $$('.owl-item:not(.cloned) a.lightItem', box);
    if (!items.length) items = $$('a.lightItem', box);
    var n = items.length; if (n < 2) return;
    var cnt = el('span', 'ua-gcount', '1 / ' + n); left.appendChild(cnt);
    var strip = el('div', 'ua-scroll ua-thumbs', items.map(function (a, i) {
      var im = $('img', a), src = a.getAttribute('data-exthumbimage') || (im && (im.getAttribute('data-src') || im.src)) || '';
      return '<button type="button" class="' + (i ? '' : 'is-on') + '" aria-label="Görsel ' + (i + 1) + '"><img loading="lazy" alt="" src="' + esc(src) + '"></button>';
    }).join(''));
    left.appendChild(strip); left.classList.add('ua-has-thumbs');
    var jq = window.jQuery;
    function mark(i) {
      cnt.textContent = (i + 1) + ' / ' + n;
      $$('button', strip).forEach(function (b, k) { b.classList.toggle('is-on', k === i); });
    }
    $$('button', strip).forEach(function (b, i) {
      b.addEventListener('click', function () { if (jq) jq(box).trigger('to.owl.carousel', [i, 250]); mark(i); });
    });
    if (jq) jq(box).on('changed.owl.carousel', function (e) {
      if (!e.item || !e.relatedTarget) return;
      var i = e.relatedTarget.relative ? e.relatedTarget.relative(e.item.index) : e.item.index;
      if (i >= 0 && i < n) mark(i);
    });
  }
  /* Benzer urunler: panelde oneri modulu yok ("Urun Onerileri" sekmesi aslinda hata bildirim formu).
     Urunun alt kategorisi (yoksa breadcrumb kategorisi) ayni siteden okunur, stoktakiler once, en fazla 8 kart. */
  function similar() {
    if ($('#ua-sim')) return;
    var anchor = $('.ProductDetailMainRow') || $('.mobilTab'); if (!anchor) return;
    var name = txt($('.ProductName h1')).toLocaleLowerCase('tr-TR'), url = catLink(), title = '';
    CATS.forEach(function (c) { (c.sub || []).forEach(function (s) {
      if (!title && s[0].split(' ').length > 1 && name.replace(/ı/g, 'i').indexOf(s[0].toLocaleLowerCase('tr-TR').replace(/ı/g, 'i')) > -1) { url = s[1]; title = s[0]; }
    }); });
    if (!url || url === '/') return;
    var sec = el('section', '', '<div class="ua-sec-h"><h2>Benzer ürünler</h2><a class="ua-more" href="' + esc(url) + '">Tümü</a></div><div class="ua-scroll ua-sim-l"></div>');
    sec.id = 'ua-sim'; sec.style.display = 'none';
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    var here = location.pathname.replace(/\/$/, '');
    fetch(url, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
      if (!html) return;
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var its = $$('#ProductPageProductList .productItem', doc).filter(function (p) {
        var a = $('.productName a', p); return a && a.getAttribute('href').replace(/\/$/, '') !== here;
      });
      its.sort(function (a, b) { return a.classList.contains('StokYok') - b.classList.contains('StokYok'); });
      its = its.slice(0, 8); if (its.length < 2) return;
      var list = $('.ua-sim-l', sec);
      its.forEach(function (p) {
        var n = D.importNode(p, true);
        $$('img[data-original]', n).forEach(function (i) { i.src = i.getAttribute('data-original'); i.classList.remove('lazyImage'); });
        var w = el('div', 'ua-sim-i'); w.appendChild(n); list.appendChild(w);
      });
      cards(list); sec.style.display = '';
    }).catch(function () {});
  }
  function homeTabs() {
    $$('.ticimaxTabHead').forEach(function (head) {
      var lis = $$('li', head), panes = $$(':scope > .ticimaxAnasayfaTab', head.parentNode);
      lis.forEach(function (li, i) {
        if (!/^lego\b/i.test(txt(li)) || li.classList.contains('ua-hide')) return;
        li.classList.add('ua-hide'); if (panes[i]) panes[i].classList.add('ua-hide');
      });
      var ul = $('ul', head);
      if (ul) {
        ul.style.setProperty('display', 'flex', 'important');
        ul.style.setProperty('justify-content', 'flex-start', 'important');
        ul.style.setProperty('align-items', 'center', 'important');
        ul.style.setProperty('gap', '8px', 'important');
        ul.style.setProperty('flex-wrap', 'nowrap', 'important');
      }
      lis.forEach(function (li) {
        li.style.setProperty('flex', '0 0 auto', 'important');
        li.style.setProperty('width', 'auto', 'important');
        li.style.setProperty('margin', '0', 'important');
        var a = $('a', li); if (a) a.style.setProperty('margin', '0', 'important');
      });
      var sec = head.closest('section.landing-block');
      if (sec && !$('.ua-sec-h', sec)) {
        var t = lis.map(txt).join(' ');
        var hd = /barbie|fisher|nerf|hot wheels/i.test(t) ? ['Oyuncak', '/oyuncak'] : /mutfak|sofra/i.test(t) ? ['Mutfak ve sofra', '/mutfak'] : null;
        if (hd) { var x = el('div', 'ua-sec-h', '<h2>' + hd[0] + '</h2><a class="ua-more" href="' + hd[1] + '">Tümünü gör</a>'); sec.classList.add('ua-tsec'); sec.insertBefore(x, sec.firstChild); }
      }
    });
    hideLegoBrands();
  }

  function late() {
    try {
      cartBadge(); styleMiniCart();
      if (page === 'category' || page === 'search') {
        btnLabels();
      }
      if (page === 'product') { gallery(); accLink(); bindAccordions(); }
      if (page === 'product') $$('.mobilTab > ul > li > a').forEach(function (a) {
        var t = txt(a).toLocaleLowerCase('tr-TR');
        if (/özell/.test(t)) a.setAttribute('data-ua-label', 'Ürün açıklaması');
      });
      cookieSync(); sheets(); fixLinks(); emptyDesc();
      if (page === 'home') hideLegoBrands();
      alignOwl();
      fixWhatsApp(); fixNewsletter(); telify(); memberFix(); checkoutFix(); searchOverlay();
      var h = $('#header'); if (h) { D.body.style.setProperty('padding-top', h.offsetHeight + 'px', 'important'); H.style.setProperty('--ua-header-h', h.offsetHeight + 'px'); }
    } catch (e) {}
  }
  function cartBadge() {
    var c = $('#spnTopSepetToplamUrun'); H.classList.toggle('ua-cart0', !c || txt(c) === '0' || txt(c) === '');
  }
  /* N1: header mini sepet cekmecesi. .more urun var demektir, acik demek degil.
     Ikon dokunusu acar/kapatir, disari dokunus, Alisverise Devam Et ve sayfa yukleme kapatir. */
  /* N3: cekmece metinleri Y4 ile ayni bicimde (adet kucuk harf, Siparis Tamamla). */
  function styleMiniCart() {
    $$('#header .CartProduct a.headerOrderBtn').forEach(function (a) {
      if (txt(a) !== 'Sipariş Tamamla') a.textContent = 'Sipariş Tamamla';
    });
    $$('#header .CartProduct .sepetTopSatisBirimi').forEach(function (s) {
      var t = txt(s);
      if (!t) return;
      var low = t.toLocaleLowerCase('tr-TR');
      if (t !== low) s.textContent = low;
    });
  }
  function closeMiniCart() { H.classList.remove('ua-minicart-open'); }
  function setHeaderH() {
    var h = $('#header'); if (h) H.style.setProperty('--ua-header-h', h.offsetHeight + 'px');
  }
  function openMiniCart() { setHeaderH(); styleMiniCart(); H.classList.add('ua-minicart-open'); }
  function miniCartBind() {
    if (H.dataset.uaMinicart) return;
    H.dataset.uaMinicart = '1';
    setHeaderH();
    D.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('.seClose')) {
        e.preventDefault();
        e.stopPropagation();
        closeMiniCart();
        return;
      }
      if (t.closest('.modalDevamEtBTn, a.modalDevamEtBTn')) { closeMiniCart(); return; }
      if (t.closest('#header .CartProduct, #header .header-cart-hover, #header #checkoutCartProductDiv')) return;
      if (t.closest('#header .mycartClick')) {
        e.preventDefault();
        e.stopPropagation();
        if (H.classList.contains('ua-minicart-open')) closeMiniCart();
        else openMiniCart();
        return;
      }
      if (H.classList.contains('ua-minicart-open')) closeMiniCart();
    }, true);
    window.addEventListener('pageshow', closeMiniCart);
    window.addEventListener('pagehide', closeMiniCart);
  }

  /* ---------- v4: filtre ve sirala panelleri, sonucsuz arama, icerik sayfalari, linkler ---------- */
  function filterPanel() { return $('#divSayfalamaUst .category-vertical-filters') || $('.category-vertical-filters'); }
  function filterOpen() {
    var f = filterPanel(); if (!f) return false;
    var s = getComputedStyle(f); if (s.display === 'none' || s.visibility === 'hidden') return false;
    var r = f.getBoundingClientRect();
    return r.width > 50 && r.left < (window.innerWidth || 390) - 24;
  }
  function sortOpen() {
    var c = $('.brandlistselection .sortingContent'); if (!c) return false;
    return getComputedStyle(c).display !== 'none' && c.getBoundingClientRect().height > 10;
  }
  function sheets() {
    if (page !== 'category' && page !== 'search') return;
    var bd = $('#ua-sheet-bd');
    if (!bd) {
      bd = el('div', ''); bd.id = 'ua-sheet-bd';
      bd.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeSheets(); });
      D.body.appendChild(bd);
    }
    var bs = $('.brandlistselection');
    if (bs && !$('.ua-sort-h', bs)) {
      var hd = el('div', 'ua-sort-h', '<b>Sırala</b><button type="button" class="ua-sort-x" aria-label="Kapat"></button>');
      bs.insertBefore(hd, bs.firstChild);
      $('.ua-sort-x', hd).addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeSheets(); });
    }
    var f = filterOpen(), so = sortOpen();
    H.classList.toggle('ua-filter-open', f);
    H.classList.toggle('ua-sort-open', so);
    H.classList.toggle('ua-sheet-open', f || so);
    if (f) { var fp = filterPanel(); if (fp) { var rr = fp.getBoundingClientRect(); H.style.setProperty('--ua-sheet-left', Math.max(0, Math.round(rr.left)) + 'px'); } }
  }
  function closeSheets() {
    if (sortOpen()) { var sb = $$('#divSayfalamaUst .mobilSiralamBtn')[0] || $('.mobilSiralamBtn'); if (sb) sb.click(); }
    if (filterOpen()) { var cf = $('.category-vertical-filters .closeFilt'); if (cf) cf.click(); }
    setTimeout(sheets, 60); setTimeout(sheets, 350); setTimeout(sheets, 900);
  }
  function noResults() {
    if (page !== 'search' && page !== 'category') return;
    var none = $('#ProductPageProductList #divUrunYok'); if (!none || $('#ua-nores')) return;
    var q = /[?&]kelime=([^&]*)/.exec(location.search), query = '';
    try { query = q ? decodeURIComponent(q[1].replace(/\+/g, ' ')) : ''; } catch (e) { query = q ? q[1] : ''; }
    var h = '<small>Arama sonuçları</small><h1>Sonuç bulunamadı</h1>' + (query ? '<p>' + esc(query) + ' için ürün yok</p>' : '') +
      '<div class="ua-scroll ua-lchips">' + CATS.map(function (c) { return '<a class="ua-chip" href="' + c.u + '">' + c.t + '</a>'; }).join('') + '<a class="ua-chip" href="/firsat-urunler">Fırsat Ürünler</a></div>';
    var box = el('div', 'ua-noresult', h); box.id = 'ua-nores';
    none.parentNode.insertBefore(box, none);
    none.classList.add('ua-hide');
    H.classList.add('ua-empty');
  }
  var PAGE_TITLES = { '/kvkk': 'KVKK', '/uyelik-sozlesmesi': 'Üyelik sözleşmesi', '/bize-ulasin': 'Bize ulaşın', '/iade-degisim-kosullari': 'İade ve değişim koşulları' };
  function contentPage() {
    var c = $('#divIcerik.pageContainer'); if (!c || page !== 'other') return;
    H.classList.add('ua-content');
    var design = $('#mainHolder_divDesign', c);
    if (design) H.classList.add('ua-design');
    var host = design ? $('.hazirBlokContent', design) : $('#divCenterBlock', c);
    if (!host || $('.ua-ptitle', host) || $('h1', host)) return;
    var path = location.pathname.replace(/\/$/, '').toLowerCase();
    var t = PAGE_TITLES[path];
    /* tasarim sayfalari (Hakkimizda gibi) kendi basligini tasir, yalniz bilinen sayfalara baslik eklenir */
    if (!t && !design) { var fl = $$('#footer a').filter(function (a) { try { return new URL(a.href, location.href).pathname.replace(/\/$/, '').toLowerCase() === path; } catch (e) { return false; } })[0]; t = fl ? txt(fl) : ''; }
    if (!t) return;
    host.insertBefore(el('h1', 'ua-ptitle', esc(t)), host.firstChild);
  }
  function emptyDesc() {
    if (page !== 'product') return;
    var li = $('.mobilTab > ul > li.TabOzellikler'); if (!li) return;
    var panel = $('.urunDetayPanel', li); if (!panel) return;
    var empty = !txt(panel) && !$('img, iframe, table, video, li', panel);
    li.classList.toggle('ua-hide', empty);
  }
  /* QA 14 / Y6: vitrin ve marka kaydiricisi ilk acilista kayik kalirsa basa al (bir kez) */
  function alignOwl() {
    var jq = window.jQuery; if (!jq || page !== 'home') return;
    $$('.ulUrunSlider.owl-loaded').forEach(function (o) {
      if (o.dataset.uaAl) return;
      var outer = $('.owl-stage-outer', o), act = $('.owl-item.active', o); if (!outer || !act) return;
      o.dataset.uaAl = '1';
      var d = act.getBoundingClientRect().left - outer.getBoundingClientRect().left;
      if (Math.abs(d) > 2) { try { jq(o).trigger('to.owl.carousel', [0, 0, true]); } catch (e) {} }
    });
    var brand = $('#markaslider_16 .owl-carousel.owl-loaded') || $('#ulMarkaSliderTemplateData.owl-loaded');
    if (!brand || brand.dataset.uaAlUser) return;
    var items = $$('.owl-item:not(.cloned)', brand).filter(function (i) {
      return !i.classList.contains('ua-hide') && getComputedStyle(i).display !== 'none';
    });
    var idx = 0;
    if (items.length) {
      var all = $$('.owl-item:not(.cloned)', brand);
      idx = Math.max(0, all.indexOf(items[0]));
    }
    var first = items[0], outer = $('.owl-stage-outer', brand), stage = $('.owl-stage', brand);
    if (first) {
      var x0 = first.getBoundingClientRect().x;
      if (x0 >= 8 && x0 <= 28) { bindBrandGuard(brand, jq); return; }
    }
    if (brand.dataset.uaSnapping) { bindBrandGuard(brand, jq); return; }
    brand.dataset.uaSnapping = '1';
    try { jq(brand).trigger('stop.owl.autoplay'); } catch (e) {}
    try {
      var ow = jq(brand).data('owl.carousel');
      if (ow) { ow.settings.autoplay = false; if (ow.options) ow.options.autoplay = false; }
    } catch (e) {}
    try { jq(brand).trigger('to.owl.carousel', [idx, 0, true]); } catch (e) {}
    if (outer) outer.scrollLeft = 0;
    if (stage && first && outer) {
      var dx = first.getBoundingClientRect().left - outer.getBoundingClientRect().left;
      if (Math.abs(dx) > 2) {
        var cur = 0, t = getComputedStyle(stage).transform;
        if (t && t !== 'none') {
          var m = t.match(/matrix3d\(([^)]+)\)/);
          if (m) cur = parseFloat(m[1].split(',')[12]);
          else { m = t.match(/matrix\(([^)]+)\)/); if (m) cur = parseFloat(m[1].split(',')[4]); }
        }
        stage.style.transition = 'none';
        stage.style.transform = 'translate3d(' + (cur - dx) + 'px, 0px, 0px)';
      }
    }
    bindBrandGuard(brand, jq);
    setTimeout(function () { brand.dataset.uaSnapping = ''; }, 120);
  }
  function bindBrandGuard(brand, jq) {
    if (!brand || brand.dataset.uaBound) return;
    brand.dataset.uaBound = '1';
    function onUser() { brand.dataset.uaAlUser = '1'; }
    brand.addEventListener('touchstart', onUser, { passive: true });
    brand.addEventListener('mousedown', onUser);
    if (jq) jq(brand).on('translated.owl.carousel changed.owl.carousel', function () {
      if (!brand.dataset.uaAlUser) setTimeout(alignOwl, 0);
    });
  }
  function fixLinks() {
    $$('a[href^="http://ucuzunabak.com"], a[href^="https://ucuzunabak.com"], a[href^="http://www.ucuzunabak.com"], a[href^="https://www.ucuzunabak.com"]').forEach(function (a) {
      var h = a.getAttribute('href'), n = loc(h); if (n !== h && n.charAt(0) === '/') a.setAttribute('href', n);
    });
  }
  /* Y2, Y8: WhatsApp baglantilarini tek numaraya ve wa.me bicimine cek. Panel scripti yeniden yazarsa tekrar calisir. */
  function fixWhatsApp() {
    var want = 'https://wa.me/' + WA_NUM;
    $$('a.whatsBtn').forEach(function (a) {
      if (a.getAttribute('href') !== want) a.setAttribute('href', want);
    });
    $$('.whts a, li.whts a, .UD_Share li.whts a, .UD_Share a[href*="whatsapp"], .UD_Share a[href*="wa.me"]').forEach(function (a) {
      var h = a.getAttribute('href') || '', n = h;
      if (/^whatsapp:/i.test(h)) n = h.replace(/phone=\+?\d+/, 'phone=' + WA_NUM);
      else if (/wa\.me/i.test(h)) n = want;
      else if (!h || h === '#' || /^javascript:/i.test(h)) n = 'whatsapp://send?phone=' + WA_NUM;
      if (n !== h) a.setAttribute('href', n);
      ['onclick', 'data-href', 'data-url', 'data-phone'].forEach(function (attr) {
        var v = a.getAttribute(attr); if (!v) return;
        var nv = v.replace(/\+?905383344579/g, WA_NUM).replace(/0538\s*334\s*45\s*79/g, WA_TXT);
        if (nv !== v) a.setAttribute(attr, nv);
      });
    });
  }
  function fixNewsletter() {
    var inp = $('#txtbxNewsletterMail'), btn = $('#btnMailKaydet');
    if (inp && inp.getAttribute('placeholder') !== 'E-posta adresin') inp.setAttribute('placeholder', 'E-posta adresin');
    if (btn && txt(btn) !== 'Abone ol') btn.textContent = 'Abone ol';
  }
  /* Y10: Bize ulasin metnindeki telefonlari tel: baglantisina cevir. KVKK, iade ve JSON-LD'ye dokunulmaz. */
  function telify() {
    if (!H.classList.contains('ua-page-contact')) return;
    var root = $('#divCenterBlock') || $('#divIcerik'); if (!root) return;
    var re = /(?:\+90|0)\s*\d{3}\s*\d{3}\s*\d{2}\s*\d{2}/g;
    var walker = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var s = n.nodeValue; if (!s || !re.test(s)) return;
      re.lastIndex = 0;
      var p = n.parentNode;
      if (!p || p.closest('a,script,style,noscript,#ua-foot,#footer')) return;
      var frag = D.createDocumentFragment(), last = 0, m;
      while ((m = re.exec(s))) {
        if (m.index > last) frag.appendChild(D.createTextNode(s.slice(last, m.index)));
        var raw = m[0], digits = raw.replace(/\D/g, '');
        if (digits.charAt(0) === '0') digits = '90' + digits.slice(1);
        if (digits.length === 12) {
          var a = D.createElement('a');
          a.href = 'tel:+' + digits;
          a.className = 'ua-tel';
          a.textContent = raw;
          frag.appendChild(a);
        } else frag.appendChild(D.createTextNode(raw));
        last = m.index + raw.length;
      }
      if (last < s.length) frag.appendChild(D.createTextNode(s.slice(last)));
      p.replaceChild(frag, n);
    });
  }

  /* ---------- v8 madde 10: uyelik sayfalari ---------- */
  var BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  function memberFix() {
    if (!H.classList.contains('ua-member')) return;
    /* Captcha resmi src'siz ya da "#" ile geliyor (kirik resim). Kod istenmedikce bos 1x1 gif koyulur, Ticimax refreshXId() gercek resmi yazar. */
    $$('img.ticimaxCaptcha').forEach(function (i) {
      var s = i.getAttribute('src');
      if (!s || s === '#' || /#$/.test(s)) i.setAttribute('src', BLANK);
    });
  }

  /* ---------- v8 madde 11: sepet ve odeme (yalniz gorunum) ----------
     Odeme, PayTR, adres ve siparis alanlarina, dugmelerine, siralamasina ve dinleyicilerine dokunulmaz.
     JS yalniz logo resmini degistirir ve ozet cubugu yuksekligini CSS degiskenine yazar. */
  function checkoutFix() {
    if (page !== 'cart') return;
    $$('.header a.logo img').forEach(function (i) {
      if (i.getAttribute('src') !== LOGO_URI) { i.setAttribute('src', LOGO_URI); i.setAttribute('alt', 'ucuzunabak.com'); i.removeAttribute('srcset'); }
    });
    var sum = $('.mobile-order-summary');
    var hgt = sum && sum.getBoundingClientRect().height;
    var cur = H.style.getPropertyValue('--ua-sum-h');
    var want = (sum && getComputedStyle(sum).display !== 'none' && hgt ? Math.round(hgt) : 0) + 'px';
    if (cur !== want) H.style.setProperty('--ua-sum-h', want);
  }

  /* ---------- v8 madde 18: 404 (Figma 19) ---------- */
  function notFound() {
    if (page !== 'nf' || $('#ua-nf')) return;
    var cats = '<a class="ua-cat" href="/firsat-urunler">' + catImg({ red: 1 }) + '<span class="ua-cat__t">Fırsat Ürünler</span></a>';
    homeCats().forEach(function (c) { cats += '<a class="ua-cat" href="' + c.u + '">' + catImg(c) + '<span class="ua-cat__t">' + c.t + '</span></a>'; });
    var h = '<header id="ua-nf-h"><div id="ua-band">' + ICO.truckw + '<span>Aynı gün kargo ve 14 gün kolay iade</span></div>' +
      '<div class="ua-nf-row"><button type="button" class="ua-nf-ic ua-nf-menu" aria-label="Menü">' + IC2.menu + '</button>' +
      '<a class="ua-nf-logo" href="/"><img alt="ucuzunabak.com" src="' + LOGO_URI + '"></a><span class="ua-nf-sp"></span>' +
      '<a class="ua-nf-ic" href="/Hesabim.aspx#/Favorilerim" aria-label="Favoriler">' + IC2.heart + '</a>' +
      '<a class="ua-nf-ic" href="/Sepetim" aria-label="Sepet">' + IC2.bag + '</a></div></header>';
    h += '<main class="ua-nf-m"><div class="ua-nf-code">404</div><h1>Bu sayfa burada yok</h1>' +
      '<p>Adres değişmiş ya da sayfa kaldırılmış olabilir. Aradığını aşağıdan arayabilir ya da kategorilere göz atabilirsin.</p>' +
      '<form class="ua-nf-s" action="/Arama" role="search"><input type="search" enterkeyhint="search" placeholder="Ürün, marka ya da kategori ara" aria-label="Ara"></form>' +
      '<div class="ua-sec-h"><h2>Kategoriler</h2><button type="button" class="ua-more ua-allcats">Tümü</button></div>' +
      '<div class="ua-scroll ua-cats">' + cats + '</div>' +
      '<div class="ua-nf-pad"><a class="ua-nf-home" href="/">' + IC2.home + '<span>Ana sayfaya dön</span></a></div></main>';
    h += '<footer class="ua-nf-f"><a class="ua-flogo" href="/"><img alt="ucuzunabak.com" src="' + LOGO_URI + '"></a>' +
      '<div>WhatsApp destek: <a href="https://wa.me/' + WA_NUM + '" target="_blank" rel="noopener">' + WA_TXT + '</a></div>' +
      '<div class="ua-nf-copy">© ' + new Date().getFullYear() + ' ucuzunabak.com</div></footer>';
    h += '<nav class="ua-nf-nav" aria-label="Alt menü">' +
      '<a href="/">' + IC2.home + '<span>Anasayfa</span></a>' +
      '<a href="javascript:void(0)" class="ua-nf-cat">' + IC2.grid + '<span>Kategoriler</span></a>' +
      '<a href="javascript:void(0)" class="ua-nf-src">' + IC2.search + '<span>Arama</span></a>' +
      '<a href="/Hesabim.aspx#/Favorilerim">' + IC2.heart + '<span>Favoriler</span></a>' +
      '<a href="/Sepetim">' + IC2.bag + '<span>Sepet</span></a></nav>';
    var box = el('div', '', h); box.id = 'ua-nf';
    D.body.insertBefore(box, D.body.firstChild);
    var form = $('.ua-nf-s', box), inp = $('input', form);
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value.trim(); if (v.length > 1) location.href = searchUrl(v); });
    $('.ua-nf-menu', box).addEventListener('click', function () { openDrawer(); });
    $('.ua-allcats', box).addEventListener('click', function () { openDrawer(); });
    $('.ua-nf-cat', box).addEventListener('click', function (e) { e.preventDefault(); openDrawer(); });
    $('.ua-nf-src', box).addEventListener('click', function (e) { e.preventDefault(); scrollTo(0, 0); inp.focus(); });
  }

  /* ---------- v8 madde 19: arama oneri katmani (Figma 12) ----------
     Ticimax'in #divAramaAlani katmani ve kendi input'u kalir. Ticimax sonuclari gizli kaynakta okunur, Figma 12 duzeninde #ua-sx icinde gosterilir. */
  var RECENT = 'ua-recent';
  function low(t) { return String(t || '').toLocaleLowerCase('tr-TR'); }
  function recentGet() { try { var r = JSON.parse(localStorage.getItem(RECENT) || '[]'); return Array.isArray(r) ? r.slice(0, 6) : []; } catch (e) { return []; } }
  function recentAdd(q) {
    q = String(q || '').replace(/\s+/g, ' ').trim(); if (q.length < 2) return;
    var r = recentGet().filter(function (x) { return low(x) !== low(q); }); r.unshift(q);
    try { localStorage.setItem(RECENT, JSON.stringify(r.slice(0, 6))); } catch (e) {}
  }
  function suggestions(q, names) {
    var qw = low(q).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean); if (!qw.length) return [];
    var first = [], second = [];
    names.forEach(function (n) {
      var w = low(n).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
      for (var i = 0; i < w.length; i++) {
        var ok = qw.every(function (x, k) { return w[i + k] && (k === qw.length - 1 ? w[i + k].indexOf(x) === 0 : w[i + k] === x); });
        if (!ok) continue;
        var end = Math.min(w.length, i + qw.length + 1), ph = w.slice(i, end).join(' ');
        if (ph !== low(q).trim()) first.push(ph);
        if (i > 0 && w[0] !== w[i]) second.push(w[0] + ' ' + ph);
        break;
      }
    });
    var out = [];
    first.concat(second).forEach(function (x) { if (out.indexOf(x) < 0 && out.length < 3) out.push(x); });
    return out;
  }
  function hl(ph, q) {
    var i = ph.indexOf(low(q).trim());
    if (i < 0) return '<b>' + esc(ph) + '</b>';
    var e = i + low(q).trim().length;
    return (i ? '<b>' + esc(ph.slice(0, i)) + '</b>' : '') + '<span>' + esc(ph.slice(i, e)) + '</span>' + '<b>' + esc(ph.slice(e)) + '</b>';
  }
  function sxPaint(box) {
    var pane = $('#ua-sx', box), inp = $('.isMobilInputContent input.ticimaxSearchInput', box); if (!pane || !inp) return;
    var q = inp.value.replace(/\s+/g, ' ').trim();
    var qs = $('.quickSearchContent', box);
    var cats = qs && q.length > 1 ? $$('.ticimax-sidebar-item li a', qs).map(function (a) { return { t: txt(a), u: loc(a.getAttribute('href')) }; }) : [];
    var prods = qs && q.length > 1 ? $$('.ticimax-search-products ul.products > li > a', qs).map(function (a) {
      var im = $('img', a), old = $('[class*="old"], [class*="Old"], del, s', a);
      return { u: loc(a.getAttribute('href')), img: im ? im.getAttribute('src') : '', n: txt($('.ticimax-search-product-info-name', a)), p: txt($('.ticimax-search-product-info-price', a)), o: old ? txt(old) : '' };
    }).filter(function (p) { return p.n; }) : [];
    var rec = recentGet();
    var sig = q + '|' + cats.map(function (c) { return c.u; }).join(',') + '|' + prods.map(function (p) { return p.u + p.p; }).join(',') + '|' + rec.join(',');
    if (pane.getAttribute('data-sig') === sig) return;
    pane.setAttribute('data-sig', sig);
    var h = '';
    var sg = suggestions(q, prods.map(function (p) { return p.n; }));
    if (sg.length || cats.length) {
      h += '<div class="ua-sx-sec ua-sx-sug">';
      sg.forEach(function (s) { h += '<a class="ua-sx-row" href="' + esc(searchUrl(s)) + '"><i>' + IC2.search + '</i><span class="ua-sx-t">' + hl(s, q) + '</span><i class="ua-sx-ch">' + IC2.chev + '</i></a>'; });
      if (cats.length) {
        var c = cats[0], nm = c.t.split('/').pop().trim();
        h += '<a class="ua-sx-row is-cat" href="' + esc(c.u) + '"><i>' + IC2.grid + '</i><span class="ua-sx-t">' + esc(nm) + ' kategorisine git</span></a>';
      }
      h += '</div>';
    }
    if (prods.length) {
      h += '<div class="ua-sx-sec ua-sx-pr"><div class="ua-sx-hd"><b>Ürünler</b><a href="' + esc(searchUrl(q)) + '">Tüm sonuçlar</a></div>';
      prods.slice(0, 3).forEach(function (p) {
        h += '<a class="ua-sx-p" href="' + esc(p.u) + '"><span class="ua-sx-im">' + (p.img ? '<img alt="" src="' + esc(p.img) + '">' : '') + '</span>' +
          '<span class="ua-sx-pi"><span class="ua-sx-pn">' + esc(p.n) + '</span><span class="ua-sx-pp"><b>' + esc(p.p) + '</b>' + (p.o && p.o !== p.p ? '<s>' + esc(p.o) + '</s>' : '') + '</span></span></a>';
      });
      h += '</div>';
    }
    if (rec.length) {
      h += '<div class="ua-sx-sec ua-sx-rc"><div class="ua-sx-hd"><b>Son aramaların</b><button type="button" class="ua-sx-clear">Temizle</button></div><div class="ua-sx-chips">';
      rec.forEach(function (r) { h += '<a class="ua-sx-chip" href="' + esc(searchUrl(r)) + '">' + IC2.clock + '<span>' + esc(r) + '</span></a>'; });
      h += '</div></div>';
    }
    h += '<div class="ua-sx-sec ua-sx-pop"><div class="ua-sx-hd"><b>Popüler aramalar</b></div><div class="ua-sx-chips">';
    POPULAR.forEach(function (r) { h += '<a class="ua-sx-chip" href="' + esc(searchUrl(r)) + '">' + IC2.trend + '<span>' + esc(r) + '</span></a>'; });
    h += '</div></div>';
    pane.innerHTML = h;
    var clr = $('.ua-sx-clear', pane);
    if (clr) clr.addEventListener('click', function () { try { localStorage.removeItem(RECENT); } catch (e) {} pane.removeAttribute('data-sig'); sxPaint(box); });
    box.classList.toggle('ua-sx-has', !!q);
  }
  function searchOverlay() {
    var box = $('#divAramaAlani'); if (!box) return;
    var row = $('.isMobilInputContent', box), inp = row && $('input.ticimaxSearchInput', row); if (!inp) return;
    if (!box.getAttribute('data-ua')) {
      box.setAttribute('data-ua', '1'); box.classList.add('ua-sx-box');
      var close = $('.ticimax-search-mobil-close-btn', row);
      var back = el('button', 'ua-sx-back', IC2.back); back.type = 'button'; back.setAttribute('aria-label', 'Geri');
      back.addEventListener('click', function (e) { e.preventDefault(); if (close) close.click(); });
      row.insertBefore(back, row.firstChild);
      var x = el('button', 'ua-sx-x', IC2.x); x.type = 'button'; x.setAttribute('aria-label', 'Aramayı temizle');
      x.addEventListener('click', function (e) {
        e.preventDefault(); inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true }));
        if (window.jQuery) { try { window.jQuery(inp).trigger('keyup'); } catch (er) {} }
        inp.focus(); sxPaint(box);
      });
      row.appendChild(x);
      inp.setAttribute('placeholder', 'Ürün, marka ya da kategori ara');
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') recentAdd(inp.value); });
      var pane = el('div', ''); pane.id = 'ua-sx'; box.appendChild(pane);
      var t = null;
      new MutationObserver(function (ms) {
        if (ms.every(function (m) { return pane.contains(m.target); })) return;
        if (t) return; t = setTimeout(function () { t = null; sxPaint(box); }, 60);
      }).observe(box, { childList: true, subtree: true });
      inp.addEventListener('input', function () { setTimeout(function () { sxPaint(box); }, 0); });
    }
    sxPaint(box);
  }
  function searchWatch() {
    var t = null;
    function go() { if (t) return; t = setTimeout(function () { t = null; searchOverlay(); }, 80); }
    new MutationObserver(go).observe(D.body, { childList: true });
    D.addEventListener('input', function (e) { if (e.target && e.target.id === 'txtbxArama') { go(); setTimeout(searchOverlay, 600); } }, true);
  }
  /* ---------- Calistir ---------- */
  function run() {
    try {
      detect(); header(); logo(); bottomNav(); footer(); flag(); crumbs(); cards(); cartBadge(); miniCartBind(); fixLinks(); contentPage(); noResults(); emptyDesc();
      if (page === 'home') { home(); homeTabs(); }
      if (page === 'category' || page === 'search') { list(); sheets(); }
      if (page === 'product') { product(); productBar(); accLink(); bindAccordions(); gallery(); similar(); }
      fixWhatsApp(); fixNewsletter(); telify();
      memberFix(); checkoutFix(); notFound(); searchWatch(); searchOverlay();
      cookieSync();
      window.addEventListener('load', function () { setTimeout(function () { late(); cookieSync(); }, 700); [1500, 3000].forEach(function (ms) { setTimeout(function () { fixWhatsApp(); alignOwl(); }, ms); }); });
      window.addEventListener('resize', cookieSync);
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; cards(); late(); logo(); cookieSync(); sheets(); fixLinks(); noResults(); emptyDesc(); if (page === 'home') { home(); homeTabs(); } if (page === 'category' || page === 'search') soldOutLast(); }, 150);
      }).observe(D.getElementById('formGlobal') || D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'href'] });
    } catch (e) { if (window.console) console.warn('agend-test', e); }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
})();
