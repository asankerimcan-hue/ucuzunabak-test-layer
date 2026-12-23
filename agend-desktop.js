/* AGEND masaustu katmani, ucuzunabak.com (Ticimax tema 10003). Figma v2 web ekranlari (WI963kj0LlJSrE3kP62IUX, bolum 68:4476).
   v8 ek (16 Aralik 2026): QA 15 Aralik V17, kartlardaki kucuk gri eski fiyat rengi #8A8F9C yerine #656972, kontrast 4.5:1 ustu.
   v8 (16 Aralik 2026): QA V6. Urun breadcrumb'inda son halka urun adi tiklanamaz metin olur (aria-current="page"), eksikse productDetailModel verisinden tamamlanir, uzun ad tek satirda ellipsis ile kesilir. Urun kartinda ad kutusunun tamami urune gider (baglanti kutuyu doldurur), kalp davranisi degismez.
   v7 (16 Aralik 2026): QA V5 kalp dugmesi. Urun kartlarindaki favori kalbi gorselin sag ust kosesinde kalir (Figma v2 Web/Kart/Urun, daire 36 px, ust 12, sag 10), tiklama alani 36 px yerine 44 px. Kalbe tiklayinca urun sayfasina gidilmez, olay kart baglantisina ulasmaz, temanin kendi favori islemi ve misafir giris yonlendirmesi degismez.
   v6 (16 Aralik 2026): Slider gorselleri. Tema betigi katmanin yuksek cozunurluk adresini geri yaziyordu. Slider icindeki img src ve data-src yazmalari yakalanir, gorunen genislik x dpr (en cok 2500) korunur.
   v5 (16 Aralik 2026): Genislik paketi. Calisma esigi 768 px (mobil katman 767 px ve altinda, iki kosul tam tumleyen). Pencere 768 px altina daraltilirsa eski header'a donulmez: sayfa beyaz bir ortu altinda yeni genislige gore yeniden yuklenir ve mobil katman acilir. Temanin MENU dugmesi kaldirildi, genis ekranda yalniz 'Tum kategoriler', 1024 px altinda tek menu dugmesi. Footer odeme logolari en boy oranini korur. Urun izgaralari 5, 4, 3 sutun (mobilde 2). Slider gorselleri ekran yogunluguna gore (en cok 2500 px) istenir. Iade sayfasi 760 px okunur sutun. Filtreli bos sonuc icin yeni bos durum. Poppins indirilmez.
   v4 (15 Aralik 2026): Font: her metin Plus Jakarta Sans. Genel font kurali !important ve tum ogeleri kapsar (ikon fontlari i, .fa, [class*=fa-] disarida), satir ici stilleri ve #divOnyazi Poppins kuralini ezer. PJS 400 agirligi yuklenir. Sepet, odeme, uyelik ve hesap sayfalarinda (EXCL) yalniz font yuklemesi ve font kurali calisir, sayfanin geri kalanina dokunulmaz. Favicon: yeni net set (svg, 32 ve 16 png, apple-touch-icon 180).
   v3 (15 Aralik 2026): Ana sayfadaki 'Wonderskin ilk kez Turkiye'de' basligi (boshtml_13) ve once/sonra karsilastirma blogu (beforeafterblok_14) gizlendi.
   v2 (14 Aralik 2026): Logo 11 her yerde (header, footer, 404, sepet ve odeme dahil, favicon ve apple-touch-icon). Slider'da dosya adi veya alt metninde '-mobil-' gecen slaytlar masaustunde gizlenir.
   v1 (14 Aralik 2026): header, mega menu, ana sayfa A, kategori ve arama, urun sayfasi, footer, 404.
   Calisma: yalniz (min-width: 768px) (v5, onceden 901px). Mobil katman (html.agend-test) aciksa hic calismaz. ?agendtest=0 o sayfa gorunumunde kapatir.
   Sepet, odeme, uyelik, hesap ve favoriler sayfalarinda yalniz logo, favicon ve font (v4) calisir.
   Butun stiller html.agend-web altinda. Pencere 768 px altina inerse sayfa yeniden yuklenir (v5). */
(function () {
  'use strict';
  try { window.__uawS = performance.now(); if (/[?&]agendtest=0(?:&|$)/.test(location.search)) return; } catch (e) {}
  var D = document, H = D.documentElement;
  if (H.getAttribute('data-uaw')) return;
  H.setAttribute('data-uaw', '1');
  var P = location.pathname.toLowerCase();
  var BPQ = '(min-width: 768px)';
  /* v5: tema Temp.js icinde Poppins'i loadStyle ile yukler, metinler zaten Plus Jakarta Sans. Poppins istegi hic yapilmaz. Mobil katmanla ortak bayrak. */
  (function () {
    try {
      if (window.__uaNoPop) return; window.__uaNoPop = 1;
      var re = /fonts\.googleapis\.com\/css2?\?family=Poppins/i;
      var wrap = function () {
        var o = window.loadStyle; if (typeof o !== 'function' || o.__uaNP) return;
        var f = function (u, cb) { if (re.test(String(u))) { try { if (typeof cb === 'function') cb(); } catch (e) {} return; } return o.apply(this, arguments); };
        f.__uaNP = 1; window.loadStyle = f;
      };
      var sweep = function () { var l = D.querySelectorAll('link[href*="family=Poppins"]'); for (var i = 0; i < l.length; i++) if (l[i].parentNode) l[i].parentNode.removeChild(l[i]); };
      wrap(); sweep();
      D.addEventListener('DOMContentLoaded', function () { wrap(); sweep(); });
      window.addEventListener('load', function () { wrap(); sweep(); setTimeout(sweep, 1500); });
    } catch (e) {}
  })();
  var EXCL = /^\/(sepetim|sepet|checkout|odeme|payment|siparistamamlandi|siparis-tamamlandi|hesabim|uyegiris|uyeol|sifremiunuttum|favorilerim|siparistakip|uyelikbilgilerim)(\/|\.aspx|$)/i;
  var LOGO = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2000 423\"><path fill=\"#E3262E\" d=\"M413 304C401 358 358 401 304 413C277 418 245 422 211 422C177 422 146 418 119 413C64 401 21 358 9 304C4 277 0 245 0 211C0 188 2 156 9 119C21 64 64 21 119 9C146 4 177 0 211 0C245 0 277 4 304 9C358 21 401 64 413 119C420 156 422 188 422 211C422 234 420 266 413 304Z\"/><path fill=\"#1B1F2A\" d=\"M586 184C584 183 581 182 577 182C574 182 571 183 569 184C567 185 566 187 565 188C565 190 565 192 565 195V237C565 242 564 246 562 250C560 254 557 257 554 259C550 261 546 262 541 262C536 262 531 261 528 259C525 257 522 254 520 250C519 246 518 242 518 237V195C518 193 518 191 517 189C517 187 516 185 514 184C512 183 509 182 505 182C501 182 498 183 497 184C495 185 494 187 493 189C493 190 493 193 493 195V237C493 244 494 251 496 257C498 263 501 268 505 273C510 277 514 280 520 283C525 285 531 286 538 286C542 286 545 286 548 285C552 283 554 282 557 280C559 278 561 277 563 275C565 273 566 272 567 270L565 276C565 277 565 278 566 279C566 281 566 282 567 283C568 284 569 285 571 285C572 286 574 286 577 286C581 286 584 286 586 285C588 283 589 282 589 280C590 278 590 276 590 274V195C590 193 590 191 589 189C589 187 588 185 586 184ZM1245 184C1244 183 1241 182 1237 182C1233 182 1230 183 1228 185C1226 186 1225 189 1225 192L1226 198C1224 195 1222 193 1219 191C1216 188 1213 186 1209 185C1205 183 1200 183 1194 183C1188 183 1181 184 1176 187C1170 189 1165 193 1160 198C1156 203 1152 208 1149 214C1147 220 1146 227 1146 234C1146 241 1147 248 1149 254C1152 260 1156 266 1160 271C1164 276 1170 279 1175 282C1181 285 1187 286 1194 286C1200 286 1206 285 1210 283C1214 281 1218 279 1220 277C1223 274 1225 272 1226 270L1225 277C1225 280 1226 282 1228 284C1230 285 1233 286 1237 286C1241 286 1244 285 1245 284C1247 283 1248 282 1249 280C1249 278 1249 276 1249 273V196C1249 193 1249 191 1249 189C1248 187 1247 185 1245 184ZM1220 248C1218 252 1215 256 1211 258C1207 260 1203 262 1198 262C1193 262 1188 260 1184 258C1180 256 1176 252 1174 248C1172 244 1170 240 1170 235C1170 229 1172 225 1174 220C1176 216 1179 213 1184 211C1188 208 1192 207 1197 207C1202 207 1207 208 1210 210C1214 213 1217 216 1220 220C1222 224 1223 229 1223 234C1223 239 1222 244 1220 248ZM1123 196C1120 192 1115 188 1110 186C1105 183 1099 182 1092 182C1089 182 1085 183 1082 184C1079 185 1076 186 1073 188C1070 190 1067 192 1066 194C1064 196 1062 198 1061 200L1062 194C1062 193 1062 192 1062 191C1062 189 1061 188 1061 187C1060 186 1059 184 1057 184C1056 183 1053 182 1050 182C1046 182 1043 183 1041 184C1040 185 1038 186 1038 188C1038 190 1037 192 1037 194V273C1037 276 1038 278 1038 280C1038 282 1040 283 1041 284C1043 286 1046 286 1050 286C1054 286 1057 286 1058 285C1060 283 1061 282 1062 280C1062 278 1062 276 1062 274V231C1062 226 1063 222 1065 218C1067 215 1070 212 1074 210C1077 208 1082 207 1087 207C1092 207 1096 208 1099 210C1102 212 1105 215 1107 218C1109 222 1109 226 1109 231V273C1109 276 1110 278 1110 280C1110 282 1112 283 1113 284C1115 286 1118 286 1122 286C1126 286 1129 286 1131 285C1132 283 1134 282 1134 280C1134 278 1135 276 1135 274V232C1135 224 1134 217 1132 211C1130 205 1127 200 1123 196ZM908 262C906 261 904 261 902 261H854L908 204C909 203 910 201 911 200C911 198 912 196 912 195C912 191 910 188 908 186C906 184 903 182 899 182H831C829 182 827 183 825 183C823 184 821 185 820 186C819 188 818 191 818 195C818 199 819 202 820 204C821 205 823 206 825 207C827 207 829 208 831 208H873L817 264C816 266 815 267 815 269C814 270 814 272 814 274C814 278 815 281 817 283C819 285 822 286 826 286H901C904 286 906 286 908 286C910 285 911 284 913 282C914 281 914 278 914 274C914 270 914 267 913 265C912 264 910 262 908 262ZM799 184C797 183 794 182 790 182C786 182 783 183 782 184C780 185 779 187 778 188C778 190 778 192 778 195V237C778 242 777 246 775 250C773 254 770 257 766 259C763 261 758 262 753 262C748 262 744 261 741 259C737 257 735 254 733 250C731 246 731 242 731 237V195C731 193 730 191 730 189C729 187 728 185 727 184C725 183 722 182 718 182C714 182 711 183 709 184C708 185 706 187 706 189C706 190 705 193 705 195V237C705 244 707 251 709 257C711 263 714 268 718 273C722 277 727 280 733 283C738 285 744 286 750 286C754 286 758 286 761 285C764 283 767 282 770 280C772 278 774 277 776 275C778 273 779 272 780 270L778 276C778 277 778 278 778 279C779 281 779 282 780 283C781 284 782 285 783 285C785 286 787 286 790 286C794 286 797 286 799 285C800 283 801 282 802 280C802 278 803 276 803 274V195C803 193 802 191 802 189C801 187 800 185 799 184ZM691 258C689 256 688 254 686 253C684 252 683 251 681 251C680 251 678 251 677 252C676 253 674 254 673 255C672 256 670 257 668 258C667 259 665 260 662 261C660 261 657 262 655 262C650 262 645 261 641 258C637 256 634 253 631 249C629 244 628 240 628 234C628 229 629 224 631 220C634 216 637 213 641 211C645 208 650 207 655 207C658 207 660 207 662 208C664 209 666 210 668 211C670 212 671 213 673 214C675 215 677 216 679 217C682 218 685 217 689 213C690 212 691 210 692 209C693 208 693 207 694 205C694 203 694 201 693 200C691 198 690 197 688 195C686 193 684 191 681 189C678 187 674 185 669 184C665 182 660 182 655 182C649 182 642 183 636 185C629 188 624 191 619 196C614 200 610 206 606 212C603 219 602 226 602 234C602 243 603 250 606 257C610 263 614 269 619 273C624 278 630 281 636 283C642 286 649 287 656 287C660 287 665 286 669 285C673 284 677 282 681 280C684 279 686 277 688 275C690 274 692 272 693 270C694 268 695 266 695 264C694 263 693 260 691 258ZM1018 184C1016 183 1013 182 1009 182C1005 182 1002 183 1000 184C999 185 998 187 997 188C997 190 996 192 996 195V237C996 242 995 246 994 250C992 254 989 257 985 259C982 261 977 262 972 262C967 262 963 261 960 259C956 257 954 254 952 250C950 246 949 242 949 237V195C949 193 949 191 949 189C948 187 947 185 946 184C944 183 941 182 937 182C933 182 930 183 928 184C926 185 925 187 925 189C924 190 924 193 924 195V237C924 244 925 251 928 257C930 263 933 268 937 273C941 277 946 280 951 283C957 285 963 286 969 286C973 286 977 286 980 285C983 283 986 282 989 280C991 278 993 277 995 275C996 273 998 272 999 270L997 276C997 277 997 278 997 279C997 281 998 282 999 283C999 284 1001 285 1002 285C1004 286 1006 286 1009 286C1013 286 1016 286 1017 285C1019 283 1020 282 1021 280C1021 278 1022 276 1022 274V195C1022 193 1021 191 1021 189C1020 187 1019 185 1018 184ZM1810 192C1802 188 1794 185 1784 185C1777 185 1771 187 1765 189C1759 192 1753 196 1748 200C1744 205 1740 210 1738 216C1735 223 1734 229 1734 236C1734 244 1735 250 1738 256C1740 262 1744 268 1749 273C1753 277 1759 281 1765 283C1771 286 1778 287 1785 287C1792 287 1798 286 1804 284C1810 281 1816 277 1820 273C1825 268 1828 263 1831 256C1834 250 1835 244 1835 236C1835 226 1833 218 1828 210C1824 202 1818 196 1810 192ZM1818 256C1814 262 1810 267 1804 271C1798 274 1792 276 1784 276C1777 276 1771 274 1765 271C1759 267 1754 263 1751 256C1747 250 1745 244 1745 236C1745 229 1747 222 1751 216C1754 210 1759 205 1765 202C1770 198 1777 197 1784 197C1792 197 1798 198 1804 202C1810 205 1815 210 1818 216C1821 221 1823 228 1823 236C1823 243 1821 250 1818 256ZM1721 265C1720 264 1719 263 1718 262C1718 262 1717 261 1716 261C1715 261 1714 262 1713 262C1712 263 1711 264 1710 265C1708 267 1706 269 1703 270C1700 272 1697 273 1693 274C1690 275 1687 275 1684 275C1676 275 1669 274 1663 270C1657 267 1653 263 1650 257C1646 251 1645 244 1645 236C1645 229 1646 222 1650 216C1653 210 1657 205 1663 202C1669 199 1676 197 1684 197C1686 197 1689 198 1691 198C1694 199 1696 200 1698 201C1701 202 1703 203 1705 205C1707 207 1708 208 1710 210C1711 212 1713 213 1715 213C1715 213 1716 213 1717 212C1719 212 1719 211 1720 210C1721 209 1721 208 1721 207C1721 207 1721 205 1720 203C1718 200 1715 197 1711 195C1708 192 1703 190 1698 188C1693 187 1689 186 1684 186C1676 186 1669 187 1663 190C1657 192 1651 195 1647 200C1642 204 1638 210 1636 216C1634 222 1632 229 1632 236C1632 244 1634 251 1636 257C1638 263 1642 268 1647 273C1651 277 1657 281 1663 283C1670 285 1677 287 1684 287C1688 287 1692 286 1697 285C1701 283 1705 282 1710 279C1714 277 1717 275 1720 272C1721 271 1721 270 1722 269C1722 268 1722 268 1722 267C1722 266 1721 265 1721 265ZM1996 208C1993 201 1989 195 1984 191C1979 187 1972 186 1964 186C1959 186 1954 186 1950 188C1946 190 1942 193 1939 196C1936 200 1932 204 1929 210C1927 205 1924 200 1921 197C1918 193 1915 190 1911 188C1907 187 1902 186 1897 186C1894 186 1891 186 1888 187C1885 188 1882 189 1879 191C1876 192 1873 194 1871 196C1868 199 1867 201 1865 204V191C1865 189 1865 188 1864 187C1863 186 1862 186 1860 186C1858 186 1857 186 1856 186C1855 187 1855 187 1854 188C1854 189 1854 190 1854 191V280C1854 282 1854 283 1854 284C1855 285 1855 285 1856 286C1857 286 1858 286 1860 286C1861 286 1862 286 1863 286C1864 286 1865 285 1865 284C1866 283 1866 282 1866 280V233C1866 225 1867 219 1870 214C1872 208 1876 204 1881 201C1885 198 1891 197 1897 197C1902 197 1907 198 1910 201C1914 204 1916 208 1918 214C1920 219 1921 225 1921 233V280C1921 281 1921 282 1921 283C1921 284 1922 285 1922 285C1923 286 1924 286 1924 286C1926 287 1927 287 1928 287C1929 287 1931 286 1932 285C1932 284 1933 282 1933 281V233C1933 225 1934 219 1937 214C1940 208 1943 204 1948 201C1952 198 1958 197 1964 197C1969 197 1974 198 1977 201C1981 204 1984 208 1985 214C1987 219 1988 225 1988 233V280C1988 282 1988 283 1988 284C1989 285 1989 285 1990 286C1991 286 1993 286 1994 286C1996 286 1997 286 1998 286C1999 286 1999 285 1999 284C2000 283 2000 282 2000 280V233C2000 223 1999 215 1996 208ZM1353 197C1348 193 1343 189 1338 186C1332 184 1326 182 1319 182C1312 182 1306 184 1301 186C1296 189 1292 192 1289 196V148C1289 146 1289 143 1288 141C1288 139 1287 138 1285 137C1284 136 1281 135 1277 135C1273 135 1270 136 1268 137C1267 138 1265 139 1265 141C1265 143 1264 145 1264 148V274C1264 276 1265 278 1265 280C1265 282 1267 283 1268 285C1270 286 1273 286 1277 286C1281 286 1284 286 1286 284C1287 283 1288 281 1289 278V273C1292 277 1296 280 1301 282C1306 285 1312 286 1319 286C1326 286 1332 285 1338 282C1343 280 1348 276 1353 271C1357 266 1361 261 1363 254C1366 248 1367 241 1367 234C1367 227 1366 220 1363 214C1361 208 1357 202 1353 197ZM1339 248C1336 253 1333 256 1329 258C1325 260 1321 262 1316 262C1311 262 1307 260 1303 258C1299 256 1296 253 1293 248C1291 244 1290 240 1290 235C1290 229 1291 224 1293 220C1296 216 1299 213 1303 211C1307 208 1311 207 1316 207C1321 207 1325 208 1329 211C1333 213 1336 216 1339 220C1341 224 1342 229 1342 235C1342 240 1341 244 1339 248ZM1476 184C1474 183 1471 182 1467 182C1463 182 1460 183 1458 185C1456 186 1455 189 1455 192L1456 198C1455 195 1452 193 1449 191C1447 188 1443 186 1439 185C1435 183 1430 183 1425 183C1418 183 1412 184 1406 187C1400 189 1395 193 1391 198C1386 203 1383 208 1380 214C1377 220 1376 227 1376 234C1376 241 1377 248 1380 254C1383 260 1386 266 1390 271C1395 276 1400 279 1406 282C1412 285 1418 286 1425 286C1431 286 1436 285 1440 283C1445 281 1448 279 1451 277C1454 274 1456 272 1457 270L1455 277C1455 280 1456 282 1458 284C1460 285 1463 286 1467 286C1471 286 1474 285 1476 284C1478 283 1479 282 1479 280C1479 278 1480 276 1480 273V196C1480 193 1479 191 1479 189C1479 187 1478 185 1476 184ZM1450 248C1448 252 1445 256 1441 258C1437 260 1433 262 1428 262C1423 262 1418 260 1414 258C1410 256 1407 252 1405 248C1402 244 1401 240 1401 235C1401 229 1402 225 1404 220C1407 216 1410 213 1414 211C1418 208 1423 207 1428 207C1433 207 1437 208 1441 210C1445 213 1448 216 1450 220C1453 224 1454 229 1454 234C1454 239 1453 244 1450 248ZM1606 270C1604 270 1603 270 1601 271C1600 272 1599 272 1599 274C1598 275 1598 277 1598 279C1598 282 1598 284 1600 285C1601 286 1603 287 1606 287C1608 287 1610 286 1611 286C1612 285 1613 285 1614 283C1614 282 1614 281 1614 278C1614 275 1614 273 1613 272C1611 271 1609 270 1606 270ZM1578 264L1540 233L1568 207C1572 203 1573 201 1573 198C1574 196 1572 193 1568 189C1566 186 1564 185 1562 184C1560 184 1558 184 1557 184C1555 185 1552 187 1550 189L1521 217V148C1521 145 1521 143 1520 141C1520 139 1519 138 1517 136C1515 135 1513 135 1509 135C1505 135 1502 135 1500 136C1498 138 1497 139 1497 141C1496 143 1496 145 1496 148V274C1496 276 1496 278 1497 280C1497 282 1498 283 1500 285C1502 286 1504 286 1508 286C1512 286 1515 286 1517 285C1519 284 1520 282 1520 280C1521 278 1521 276 1521 274V249L1561 283C1564 285 1566 286 1568 287C1570 288 1572 288 1573 287C1575 286 1577 284 1580 282C1583 278 1584 275 1584 272C1584 270 1582 267 1578 264Z\"/><path fill=\"#fff\" d=\"M92 223C86 223 80 220 77 214C72 206 75 195 84 190L175 137C183 133 194 136 199 144C204 152 201 163 193 168L101 221C98 222 95 223 92 223ZM93 276C87 276 81 273 78 267C73 259 76 248 84 243L175 191C184 186 195 189 199 197C204 205 201 216 193 221L102 274C99 275 96 276 93 276ZM211 313C161 313 121 273 121 223V127C121 117 129 109 138 109C148 109 156 117 156 127V223C156 253 181 278 211 278C242 278 266 253 266 223V127C266 117 274 109 284 109C294 109 301 117 301 127V223C301 273 261 313 211 313Z\"/></svg>";
  var LOGO_URI = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(LOGO);
  var FAV_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 422 422\"><path fill=\"#E3262E\" d=\"M413 304C401 358 358 401 304 413C277 418 245 422 211 422C177 422 146 418 119 413C64 401 21 358 9 304C4 277 0 245 0 211C0 188 2 156 9 119C21 64 64 21 119 9C146 4 177 0 211 0C245 0 277 4 304 9C358 21 401 64 413 119C420 156 422 188 422 211C422 234 420 266 413 304Z\"/><path fill=\"#fff\" d=\"M92 223C86 223 80 220 77 214C72 206 75 195 84 190L175 137C183 133 194 136 199 144C204 152 201 163 193 168L101 221C98 222 95 223 92 223ZM93 276C87 276 81 273 78 267C73 259 76 248 84 243L175 191C184 186 195 189 199 197C204 205 201 216 193 221L102 274C99 275 96 276 93 276ZM211 313C161 313 121 273 121 223V127C121 117 129 109 138 109C148 109 156 117 156 127V223C156 253 181 278 211 278C242 278 266 253 266 223V127C266 117 274 109 284 109C294 109 301 117 301 127V223C301 273 261 313 211 313Z\"/></svg>", FAV32_URI = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAEf0lEQVR4nLWX229UVRTGf2ufMzNnpmcql8gtbSXQQqTYQiqW2wPxgUAk3BIv3B4woniN/AMmxJD4YqwYMRgTY9T4oFFIVCKk1YiaqJDQSRtgoEopiWkEhJnSmbYzZ/kw49zazohjv+Q8zNrfWt+39+y9zzpCBfQ3Ll9irPQqPFmEeE0g84F7sk84S4sDt4EY0I8QRfWS4P1SF+3tLldfJgqeaWvzzRoae0o8DiA0VTJZAb+h0hHzp4429/aOVjQwsHhpC2o+Ah6oUrgUvUJ6V+mKFBm4trjlYVWOkV/a/xtxEbbWXYx0jTOQnfkPUyiehcbUkjUN5yM9AAZA162zUfPB1IsDSK2k+fhMW5svZ2Dgj5v7gGVTL55Dy5z46N6cAfE4UI4twSD+ZS1I0KlYWYJOhhsKleUpcgBA+htbm43RnsmIJuwy+8QxjOvi3Y4xuGk7Xnxocu5XX2Bqw3h3hhncuAUvFp/URFq9JUYs2ss5Dax8CBMKIcEgJuwSWNWOf2kzdn3deO6qdoxbk+EGHQLtK8qVxiArbVQXliOJEyz8xfRDBxG/D4zh1sFD3PnsWAHXKZM7gQEjCw1oY1kWgGVlCtaEMGEXcRzE78fdtaNialkojcYgk66A2Db+5S3FM5PM1aHJJInvT1dnABpthdkTjThrVzP91VewZs8qHkinwRiGPvmUWMfbVamrcK8BakoHwvv2MvNIB9a8ubnlz2QoWBaaSuHueoLQ9s1VGUBxDeCWxt2djyOBwPgEEUinEZ8P8fsI795ZnQEyBrQ0mjjViSYS6PDw+JTsimgySfLHn6o1gE2mmZhZGLz12utgLNw9O9BUCrHt/GA6jY6NETt8hPj7HxYVM9Om5Q0qePFYJf0hm0wXU2Sg5tFt1Dy2HVSLxSF3w6Wv3xhXLbRlU+7EiN9Hqn+gvLwwZMi0UkXI7YHskUPz/5L4fbi7d+THAESofWE/vsYFeaO3bpP6/Up5feVPW5SrKsVvwsTJTuyGBkDRsRSJru8IbViPBB3EcXD37iG4cT3DJ06CKqEN67HmzcnNXhNJYm9WPqIe2merIVq6DWNH3mXsQhRxa0ic6kJHktjz5uJf1ooE/IjjYM+/j9qnn8wkFBxVHRlh9Fw3dz4/XtEASJ8R1Uvj4qokOr9l+PiXmZOQ9ri+/yVGzpxFE8k8z7KKxRNJRn49y/XnXgbPqywv9Mm1Rc2tinXuX9gFEUKPbKD2xWex6+vQ5Egm7ARIXR0g9tY7DH/9TdGeKV/PaxWAgUUtfcCCCvQimJkzcq/k1MA1vBs37yYdkMv10e6mzBlT6UD08N2kezduMnrXonko+gZkW7KYP3UUZdKuaAoQifvS70FBW57dC6eZ+s44jnhr6y/2RCC7AgB10d5uEbaCVrw/qxEX2PaPeJEBgLqLkS61ZA1I2Q/K/4gI4q2ti0Y6C4OmlNVwPtIzGLZXCPoMcKF6Xbms8Pxg2Pdg4cxzo5XSrzQtvd8yZjUqTaBNQAMwA6il+PM8JvCXolcRuYzqJUR/nki0EH8DudOKHT2BKP4AAAAASUVORK5CYII=", FAV16_URI = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACB0lEQVR4nJWTvU+TYRTFf/d53rYULEqgBLWFoiIatPIHOBg/AAOJK0RjIMbEQSdnjSFxd3HQQU1qNGFxEMHFxGhcDZEPtWAAaQKDhA8H6Nv2vQ4tQmkieKcn995zcs59coRCKUiqOd6uSjfCSVEagFBh/Bv4CToOvIwkR4cFFEAApmOt+xy/lwC62FXpm6xrrzTOjCwbBXH83rPdgwGk0/HnniuIzDXHO1CG/46CZdi6OrLTM0UQpzFGbmEBXVvf1GGkw6jSvXUx/OQRtQMJghfOYsM1APhajlM7kCD89HGxEE97HAMndEvPRg9iKiqoun8PdTPMnz6HE40iPh82cqDYCLQYhVgeaai8eQNbXQ3WImVBsjOzOx2jwQCVAKFrvYSu94ExeX/pNE59dCeCvYbCf7pjE0ggsCkvECAz9SP/9vvAWnAzJQwGWAXwHT6EptPgefn7LP5i8dZtpLycUN9VxO/H/fZ9O37FAVJAjTs+gbe0zPrHTwTbzmPCYfa/G8or2FOBt7zC6oOH2wlmHdAxkFb38wjzZ9oBWHv/gar+u4g1oOCtrLJ0p59McnI7wVdJNbV2qniDJeasxdd0BIDM5BTkcqUnFC6KgqSOxl8Bl0o3/llDkeSXLiOgWdf0qvD6P8CDWddcFlDZ6CjI3LFTbXjaU4hzPcVxnivE+UUkOfp2I85/AEE4qupENfHgAAAAAElFTkSuQmCC", APPLE_URI = "data:image/png;base64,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";
  var FAV_SVG_URI = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(FAV_SVG);
  /* v2: logo 11 ve favicon, sepet ve odeme dahil her masaustu sayfasinda. Eski panel logosu degisene kadar gizlenir. */
  function miniLogo() {
    if (!window.matchMedia || !window.matchMedia(BPQ).matches || H.classList.contains('agend-test')) return;
    var st = D.createElement('style'); st.id = 'lg11-css';
    st.textContent = 'img[src*="bankalogo/logo-ucuzunabak"],img[src*="adsiz-tasarim-2026-04-13t181437"]{visibility:hidden!important}' +
      '#header #logo img.uaw-lg{height:48px!important;width:auto!important;max-width:240px!important;max-height:none!important}' +
      '.footerLogo img.uaw-lg{height:48px!important;width:auto!important;max-width:260px!important;max-height:none!important}' +
      '.header-wrp a.logo{width:auto!important;max-width:none!important}.header-wrp a.logo img.uaw-lg{height:40px!important;width:auto!important;max-width:240px!important;max-height:none!important}';
    (D.head || H).appendChild(st);
    function sw() {
      var l = D.querySelectorAll('#header #logo img, .footerLogo img, .header-wrp a.logo img, img[src*="bankalogo/logo-ucuzunabak"], img[src*="adsiz-tasarim-2026-04-13t181437"]');
      for (var i = 0; i < l.length; i++) { var m = l[i]; if (m.getAttribute('src') === LOGO_URI) continue; m.removeAttribute('srcset'); m.removeAttribute('data-src'); m.setAttribute('src', LOGO_URI); m.setAttribute('alt', 'ucuzunabak.com'); m.classList.add('uaw-lg'); }
      var hd = D.head; if (hd && !hd.getAttribute('data-uaw-fav')) {
        hd.setAttribute('data-uaw-fav', '1');
        var o = hd.querySelectorAll('link[rel~="icon"], link[rel="shortcut icon"], link[rel^="apple-touch-icon"]');
        for (var j = 0; j < o.length; j++) o[j].parentNode.removeChild(o[j]);
        [['image/svg+xml', 'any', FAV_SVG_URI], ['image/png', '32x32', FAV32_URI], ['image/png', '16x16', FAV16_URI]].forEach(function (x) {
          var a = D.createElement('link'); a.rel = 'icon'; a.type = x[0]; a.setAttribute('sizes', x[1]); a.href = x[2]; hd.appendChild(a);
        });
        var b = D.createElement('link'); b.rel = 'apple-touch-icon'; b.setAttribute('sizes', '180x180'); b.href = APPLE_URI; hd.appendChild(b);
      }
    }
    sw();
    D.addEventListener('DOMContentLoaded', sw); window.addEventListener('load', sw);
    if (window.MutationObserver) { var mo = new MutationObserver(sw); mo.observe(D, { childList: true, subtree: true }); if (!EXCL.test(P)) setTimeout(function () { sw(); mo.disconnect(); }, 8000); }
  }
  /* v4: sepet, odeme, uyelik ve hesap sayfalarinda yalniz font: PJS yuklenir ve genel font kurali !important calisir. Baska hicbir kural eklenmez. */
  function fontOnly() {
    if (!window.matchMedia || !window.matchMedia(BPQ).matches || H.classList.contains('agend-test')) return;
    var head = D.head || H;
    if (!D.getElementById('uaw-fonts')) {
      var pc = D.createElement('link'); pc.rel = 'preconnect'; pc.href = 'https://fonts.gstatic.com'; pc.crossOrigin = 'anonymous';
      var f = D.createElement('link'); f.rel = 'stylesheet'; f.id = 'uaw-fonts';
      f.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      head.appendChild(pc); head.appendChild(f);
    }
    if (D.getElementById('uaw-fontonly')) return;
    var s = D.createElement('style'); s.id = 'uaw-fontonly';
    s.textContent = "html:not(#uw_):not(#uw__) body,html:not(#uw_):not(#uw__) body *:not(i):not(.fa):not(.fab):not(.far):not(.fal):not(.fas):not([class*=\"fa-\"]){font-family:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',Arial,sans-serif!important}";
    head.appendChild(s);
  }
  miniLogo();
  if (EXCL.test(P)) { fontOnly(); return; }
  if (!window.matchMedia) return;
  var MQ = window.matchMedia(BPQ);

  var CSS = "html.agend-web:not(#uw_):not(#uw__){--w-red:#E3262E;--w-red2:#C81E26;--w-price:#D21F27;--w-navy:#1B1F2A;--w-yel:#FFC629;--w-bg:#F5F5F7;--w-line:#E6E6E6;--w-mut:#6B7080;--w-pink:#FDECEC;--w-f:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;--w-max:1200px}\nhtml.agend-web:not(#uw_):not(#uw__) body{font-family:var(--w-f)!important;color:var(--w-navy);background:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) body *:not(i):not(.fa):not(.fab):not(.far):not(.fal):not(.fas):not([class*=\"fa-\"]){font-family:var(--w-f)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-hid{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-wrap{max-width:var(--w-max);width:calc(100% - 48px);margin:0 auto;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-x{box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-x *{box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) #header .htop{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band{display:block;background:var(--w-red);color:#fff;height:40px;font:600 13px/40px var(--w-f)}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band .uaw-wrap{display:flex;align-items:center;justify-content:space-between;height:40px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band .uaw-bl{display:flex;align-items:center;gap:8px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band svg{width:18px;height:18px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band .uaw-br{display:flex;gap:24px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band a{color:#fff!important;text-decoration:none;font-weight:500}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band a:hover{text-decoration:underline}\nhtml.agend-web:not(#uw_):not(#uw__) #header{background:#fff!important;position:relative;z-index:900;box-shadow:none!important;border:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header .headerContent{display:flex!important;align-items:center;gap:32px;max-width:var(--w-max)!important;width:calc(100% - 48px)!important;margin:0 auto!important;height:88px!important;padding:0!important;position:relative;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header .headerContent::before,html.agend-web:not(#uw_):not(#uw__) #header .headerContent::after{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #logo{order:1;flex:0 0 auto;width:auto!important;height:auto!important;float:none!important;position:static!important;margin:0!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #logo a{display:flex!important;align-items:center;height:56px!important;width:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #logo img{height:48px!important;width:auto!important;max-width:240px!important;position:static!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divTopProductSearch{order:2;flex:1 1 auto;position:relative!important;width:auto!important;max-width:none!important;left:auto!important;top:auto!important;margin:0 8px!important;float:none!important;transform:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divArama{position:relative!important;height:48px!important;width:100%!important;border:0!important;background:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #txtbxArama{width:100%!important;height:48px!important;border:1.5px solid transparent!important;border-radius:14px!important;background:var(--w-bg) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236B7080' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E\") no-repeat 16px 50%/20px!important;padding:0 104px 0 48px!important;font:500 15px/48px var(--w-f)!important;color:var(--w-navy)!important;box-shadow:none!important;outline:0;box-sizing:border-box!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #txtbxArama:focus{border-color:var(--w-red)!important;background-color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #txtbxArama::placeholder{color:#8A8F9C!important;opacity:1}\nhtml.agend-web:not(#uw_):not(#uw__) #header #btnKelimeAra{position:absolute!important;right:6px!important;top:6px!important;left:auto!important;width:80px!important;height:36px!important;border:0!important;border-radius:10px!important;background:var(--w-red)!important;color:#fff!important;font:700 14px/36px var(--w-f)!important;text-transform:none!important;letter-spacing:0!important;text-indent:0!important;cursor:pointer;padding:0!important;margin:0!important;display:block!important;background-image:none!important;opacity:1!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #btnKelimeAra:hover{background:var(--w-red2)!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header .ButtonMic{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-hicons{order:3;display:flex;gap:6px;align-items:center}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-hi{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:72px;height:56px;color:var(--w-navy)!important;text-decoration:none!important;font:600 12px/1 var(--w-f);border-radius:12px;position:relative;cursor:pointer;background:none;border:0;padding:0}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-hi:hover{background:var(--w-bg)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-hi svg{width:24px;height:24px}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart{order:4;position:relative!important;float:none!important;width:auto!important;height:auto!important;margin:0!important;top:auto!important;right:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart>a{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:72px;height:56px;border-radius:12px;color:var(--w-navy)!important;text-decoration:none!important;position:relative;padding:0!important;background:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart>a:hover{background:var(--w-bg)!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart>a::before{content:\"\";display:block;width:24px;height:24px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E\") no-repeat center/24px}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart>a>*{position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart .sepetTecxt{font:600 12px/1 var(--w-f)!important;color:var(--w-navy)!important;display:block!important;margin:0!important;padding:0!important;width:auto!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart .sepetUrunSayisi{position:absolute!important;top:4px!important;left:auto!important;right:14px!important;min-width:18px;height:18px!important;padding:0 5px!important;border-radius:9px!important;background:var(--w-red)!important;color:#fff!important;font:700 11px/18px var(--w-f)!important;text-align:center;box-sizing:border-box;width:auto!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart .sepetUrunSayisi:empty{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart .sepetUrun,html.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart .sepetTopTutar,html.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart>a>i,html.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart>a>img{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart .CartProduct{top:60px!important;right:0!important;left:auto!important;border-radius:16px!important;border:1px solid var(--w-line)!important;box-shadow:0 12px 32px rgba(27,31,42,.12)!important;overflow:hidden}\nhtml.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart::before,html.agend-web:not(#uw_):not(#uw__) #header #divHeaderCart::after{display:none!important;content:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header .usernav,html.agend-web:not(#uw_):not(#uw__) #header .yanResimliMenu{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header .navigation{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nav{display:block;border-top:1px solid #EFEFF1;border-bottom:1px solid #EFEFF1;background:#fff;position:relative}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nav .uaw-wrap{display:flex;align-items:center;gap:4px;height:52px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-allbtn{display:flex;align-items:center;gap:8px;height:38px;padding:0 16px;border-radius:10px;background:var(--w-navy);color:#fff;font:700 14px/1 var(--w-f);border:0;cursor:pointer;margin-right:8px;white-space:nowrap}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-allbtn svg{width:18px;height:18px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ni{position:relative;height:52px;display:flex;align-items:center}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ni>a{display:flex;align-items:center;gap:4px;height:52px;padding:0 12px;color:var(--w-navy)!important;font:600 15px/1 var(--w-f);text-decoration:none!important;white-space:nowrap;border-bottom:2px solid transparent;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ni>a svg{width:14px;height:14px;opacity:.6;transition:transform .15s}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ni.is-open>a,html.agend-web:not(#uw_):not(#uw__) .uaw-ni>a:hover,html.agend-web:not(#uw_):not(#uw__) .uaw-ni.is-cur>a{color:var(--w-red)!important;border-bottom-color:var(--w-red)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ni.is-open>a svg{transform:rotate(180deg);opacity:1}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-nsp{flex:1}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-fir{display:flex;align-items:center;gap:6px;height:38px;padding:0 16px;border-radius:10px;background:var(--w-pink);color:var(--w-red)!important;font:700 14px/1 var(--w-f);text-decoration:none!important;white-space:nowrap}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-fir svg{width:16px;height:16px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-fir:hover{background:#FAD9DA}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-mega{position:absolute;left:0;right:0;top:100%;z-index:950;display:none}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-mega.is-open{display:block}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-mega .uaw-mp{max-width:var(--w-max);width:calc(100% - 48px);margin:0 auto;background:#fff;border-radius:0 0 20px 20px;box-shadow:0 24px 48px rgba(27,31,42,.16);padding:28px 32px 32px;display:none;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-mega .uaw-mp.is-on{display:flex;gap:40px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mcol{flex:0 0 280px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mp h3{font:800 20px/1.2 var(--w-f);margin:0 0 14px;color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ml{display:block;list-style:none;margin:0;padding:0}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ml a{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 12px;border-radius:10px;color:var(--w-navy)!important;font:600 14.5px/1 var(--w-f);text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ml a svg{width:16px;height:16px;opacity:.5}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ml a:hover{background:var(--w-pink);color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mmid{flex:1;min-width:0}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mmid h4{font:600 13px/1 var(--w-f);color:var(--w-mut);margin:4px 0 14px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mtiles{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mtile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:112px;border-radius:14px;background:var(--w-bg);color:var(--w-navy)!important;text-decoration:none!important;font:700 13.5px/1.25 var(--w-f);text-align:center;padding:0 8px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mtile .uaw-ic{width:44px;height:44px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mtile .uaw-ic svg{width:24px;height:24px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mtile:hover{background:var(--w-pink)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mpromo{flex:0 0 260px;background:var(--w-yel);border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:10px;align-self:flex-start}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mpromo small{font:700 12px/1 var(--w-f);color:var(--w-red)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mpromo b{font:800 20px/1.25 var(--w-f);color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mpromo span{font:500 13.5px/1.4 var(--w-f);color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mpromo a{align-self:flex-start;margin-top:6px;height:38px;padding:0 16px;border-radius:10px;background:var(--w-navy);color:#fff!important;font:700 13.5px/38px var(--w-f);text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mall{grid-template-columns:repeat(4,1fr);gap:24px 32px;width:100%}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-mega .uaw-mp.uaw-mall.is-on{display:grid}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mall .uaw-mg h3{font-size:16px;margin:0 0 8px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mall .uaw-mg h3 a{color:var(--w-navy)!important;text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mall .uaw-mg h3 a:hover{color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mall .uaw-ml a{height:32px;padding:0 8px;font-size:14px;font-weight:500}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-veil{position:fixed;left:0;right:0;bottom:0;background:rgba(27,31,42,.32);z-index:800;display:none}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-veil.is-open{display:block}\nhtml.agend-web:not(#uw_):not(#uw__) #divIcerik{max-width:none!important;width:100%!important;padding:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #mainHolder_divBlocks{max-width:var(--w-max)!important;width:calc(100% - 48px)!important;margin:0 auto!important;padding:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .landing-block .ticiContainer.hazirBlokContent{max-width:var(--w-max)!important;width:calc(100% - 48px)!important;padding-left:0!important;padding-right:0!important;margin:0 auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .landing-block .txrow{margin-left:0!important;margin-right:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .landing-block .txcol-sm{padding-left:0!important;padding-right:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sh{display:flex;align-items:flex-end;justify-content:space-between;margin:40px 0 18px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sh h2,html.agend-web:not(#uw_):not(#uw__) .uaw-sh h1{font:800 26px/1.2 var(--w-f)!important;color:var(--w-navy)!important;margin:0!important;text-transform:none!important;letter-spacing:-.01em;text-align:left!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sh a{color:var(--w-red)!important;font:700 14px/1 var(--w-f);text-decoration:none!important;display:flex;align-items:center;gap:4px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sh a svg{width:16px;height:16px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sh a:hover{text-decoration:underline!important}\nhtml.agend-web:not(#uw_):not(#uw__) .landing-block[id^=boshtml_].uaw-shs{padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #sliderblok_0{padding-top:24px!important}\nhtml.agend-web:not(#uw_):not(#uw__) #sliderblok_0 .owl-carousel,html.agend-web:not(#uw_):not(#uw__) #sliderblok_0 .owl-stage-outer{border-radius:24px;overflow:hidden}\nhtml.agend-web:not(#uw_):not(#uw__) #sliderblok_0 .owl-dots{position:absolute!important;bottom:16px!important;left:0;right:0;text-align:center}\nhtml.agend-web:not(#uw_):not(#uw__) #sliderblok_0 .owl-dot span{background:rgba(255,255,255,.6)!important}\nhtml.agend-web:not(#uw_):not(#uw__) #sliderblok_0 .owl-dot.active span{background:#fff!important;width:22px!important;border-radius:6px!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-home{display:block}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cats{display:grid;grid-template-columns:repeat(8,1fr);gap:16px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat{display:flex;flex-direction:column;align-items:center;gap:12px;color:var(--w-navy)!important;text-decoration:none!important;font:600 14.5px/1.25 var(--w-f);text-align:center}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat .uaw-ci{width:112px;height:112px;border-radius:50%;background:#F0F0F0;display:flex;align-items:center;justify-content:center;transition:transform .15s,box-shadow .15s}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat .uaw-ci svg{width:46px;height:46px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat.is-red .uaw-ci{background:var(--w-red)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat:hover .uaw-ci{transform:translateY(-2px);box-shadow:0 8px 18px rgba(27,31,42,.12)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat:hover{color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-trust{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin:32px 0 8px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-tc{display:flex;align-items:center;gap:12px;background:var(--w-bg);border-radius:16px;padding:16px;min-height:80px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-tc .uaw-ti{flex:0 0 44px;height:44px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-tc .uaw-ti svg{width:22px;height:22px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-tc b{display:block;font:700 15px/1.25 var(--w-f);color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-tc small{display:block;font:500 12.5px/1.35 var(--w-f);color:var(--w-mut);margin-top:2px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-tc a{color:inherit!important;text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #boshtml_1,html.agend-web:not(#uw_):not(#uw__) #resimblok_2{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-home .landing-block{padding-top:0!important;padding-bottom:0!important;margin-top:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-home #sliderblok_0{padding-top:24px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-home .landing-block[id^=urunblok_]{margin-bottom:8px!important}\nhtml.agend-web:not(#uw_):not(#uw__) #beforeafterblok_14 .ticiContainer{max-width:640px!important}\nhtml.agend-web:not(#uw_):not(#uw__) #beforeafterblok_14{margin-top:8px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-home .owl-carousel .owl-nav button,html.agend-web:not(#uw_):not(#uw__) .uaw-home .owl-carousel .owl-nav>div{width:44px!important;height:44px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 4px 14px rgba(27,31,42,.14)!important;border:0!important;display:flex!important;align-items:center;justify-content:center;color:var(--w-navy)!important}\nhtml.agend-web:not(#uw_):not(#uw__) #markaslider_16 .JKatAdi{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #markaslider_16 .ticiContainer{max-width:var(--w-max)!important;width:calc(100% - 48px)!important;margin:0 auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uzb-seo{border-radius:20px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem{background:#fff!important;border:1px solid var(--w-line)!important;border-radius:16px!important;overflow:hidden;box-shadow:none!important;padding:0!important;display:flex!important;flex-direction:column;position:relative;height:auto!important;transition:box-shadow .15s,border-color .15s;box-sizing:border-box!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem:hover{box-shadow:0 10px 26px rgba(27,31,42,.10)!important;border-color:#DADADF!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productImage{background:#fff!important;border:0!important;margin:0!important;padding:0!important;width:100%!important;aspect-ratio:1/1;height:auto!important;position:relative!important;overflow:hidden;border-radius:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productImage a{display:flex!important;width:100%!important;height:100%!important;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productImage img{width:100%!important;height:100%!important;object-fit:contain!important;max-height:none!important;position:static!important;transform:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productImage img.resimOver,html.agend-web:not(#uw_):not(#uw__) .productItem .productImage .resimOver{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productDetail{padding:12px 14px 14px!important;display:flex!important;flex-direction:column;gap:6px;flex:1;height:auto!important;min-height:0!important;text-align:left!important;border:0!important;background:none!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productMarka{display:block!important;font:600 12px/1.2 var(--w-f)!important;color:var(--w-mut)!important;height:auto!important;margin:0!important;order:0}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productMarka:empty{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productName{order:1;height:auto!important;min-height:38px;margin:0!important;padding:0!important;text-align:left!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productName a{font:600 14px/19px var(--w-f)!important;color:var(--w-navy)!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal!important;height:auto!important;max-height:38px;text-align:left!important;text-transform:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productName a:hover{color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productPrice{order:2;display:flex!important;flex-direction:row-reverse;justify-content:flex-end;align-items:baseline;flex-wrap:wrap;gap:2px 8px;height:auto!important;min-height:26px;margin:2px 0 0!important;padding:0!important;text-align:left!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productPrice>div{display:block!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;float:none!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .discountPriceSpan{font:800 18px/1.2 var(--w-f)!important;color:var(--w-price)!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .regularPriceSpan{font:500 13px/1.2 var(--w-f)!important;color:#8A8F9C!important;text-decoration:line-through!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productFaMyEx{order:3;display:block!important;position:static!important;width:auto!important;height:auto!important;margin:auto 0 0!important;padding-top:6px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .mycartIcon{display:block!important;width:100%!important;height:auto!important;margin:0!important;position:static!important;float:none!important;opacity:1!important;visibility:visible!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart{display:flex!important;align-items:center;justify-content:center;width:100%!important;height:40px!important;border-radius:10px!important;background:var(--w-red)!important;border:0!important;color:#fff!important;margin:0!important;padding:0!important;box-shadow:none!important;text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart:hover{background:var(--w-red2)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart span,html.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart{font:700 14px/1 var(--w-f)!important;color:#fff!important;text-transform:none!important;letter-spacing:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart span{display:inline-block!important;position:static!important;padding:0!important;margin:0!important;background:none!important;width:auto!important;height:auto!important;text-transform:lowercase!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart span::first-letter{text-transform:uppercase}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart i,html.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart img,html.agend-web:not(#uw_):not(#uw__) .productItem .btnAddToCart svg{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .favori{display:block!important;position:absolute!important;top:10px!important;right:10px!important;left:auto!important;bottom:auto!important;z-index:6;width:36px!important;height:36px!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .favori a{display:flex!important;align-items:center;justify-content:center;width:36px!important;height:36px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 2px 8px rgba(27,31,42,.12)!important;color:var(--w-navy)!important;font-size:0!important;border:0!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .favori a::before{content:\"\";width:18px;height:18px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\") no-repeat center/18px}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .favori a.active::before,html.agend-web:not(#uw_):not(#uw__) .productItem .favori a.favoriEklendi::before,html.agend-web:not(#uw_):not(#uw__) .productItem .favori a.selected::before{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23E3262E' stroke='%23E3262E' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\")}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .favori a *{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productIcon{position:static!important;height:0!important;width:0!important;overflow:visible}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productIcon .cargoIcon,html.agend-web:not(#uw_):not(#uw__) .productItem .examineIcon{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .urunListeAdet,html.agend-web:not(#uw_):not(#uw__) .productItem .productItemVariantDetail{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi{position:absolute!important;top:10px!important;left:10px!important;right:54px!important;width:auto!important;height:auto!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px!important;z-index:5;pointer-events:none;margin:0!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi>*{position:static!important;margin:0!important;float:none!important;flex:0 0 auto;display:inline-flex!important;align-items:center;height:24px!important;min-height:0!important;padding:0 9px!important;border-radius:12px!important;font:700 12px/24px var(--w-f)!important;white-space:nowrap!important;width:auto!important;max-width:none!important;box-sizing:border-box!important;text-indent:0!important;transform:none!important;top:auto!important;left:auto!important;letter-spacing:0!important;text-transform:none!important;border:0!important;box-shadow:none!important;overflow:hidden}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi .discountIcon{order:1;background:var(--w-yel)!important;color:var(--w-navy)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi .discountIcon span{font:700 12px/24px var(--w-f)!important;color:var(--w-navy)!important;position:static!important;background:none!important;padding:0!important;margin:0!important;width:auto!important;height:auto!important;display:inline!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi .discountIcon .discountIcon_s2,html.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi .discountIcon .discountIconDetail{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi .sofra-kampanya-alt{order:2;background:var(--w-red)!important;color:#fff!important;opacity:1!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi .newIcon{order:3;background:var(--w-navy)!important;color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi .firsatIcon{order:4;background:var(--w-red)!important;color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi>.uaw-rz-hide,html.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi>.uaw-rz-off{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ItemOrj>.sofra-kampanya-alt{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem.StokYok .productImage img{opacity:.55}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxTabHead{float:none!important;height:auto!important;margin:8px 0 16px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxTabHead ul{gap:8px;justify-content:center;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxTabHead li{margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxTabHead li a{height:40px!important;padding:0 18px!important;border-radius:999px!important;border:1.5px solid var(--w-line)!important;background:#fff!important;color:var(--w-navy)!important;font:700 14px/1 var(--w-f)!important;display:inline-flex!important;align-items:center}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxTabHead li.ticimaxTabHead_active a{background:var(--w-navy)!important;border-color:var(--w-navy)!important;color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab{float:none!important;width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab>.txrow{height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab>.txrow:has(>.txcol-sm-3){align-items:start;gap:16px;grid-template-columns:280px minmax(0,1fr)!important;display:grid!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab>.txrow:has(>.txcol-sm-3)>*{width:auto!important;max-width:none!important;padding:0!important;flex:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .blokResimLink{border-radius:20px;overflow:hidden;display:block}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .blokResimLink img{width:100%;height:auto;display:block}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent{height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent>#ProductPageProductList{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;height:auto!important;width:auto!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent>#ProductPageProductList::before,html.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent>#ProductPageProductList::after{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent>#ProductPageProductList>*{width:auto!important;max-width:none!important;float:none!important;margin:0!important;padding:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent>#ProductPageProductList .productItem{height:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent .productItem .productImage{display:block!important}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-nav .owl-prev{left:-22px!important;right:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-nav .owl-next{right:-22px!important;left:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-stage{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px;transform:none!important;width:auto!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-item{width:auto!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-item.cloned{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-nav,html.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-dots{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-grid .productItem .productImage{aspect-ratio:1/1!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-stage-outer{padding:4px 0 8px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-item li{height:100%}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-stage{display:flex!important}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-item{display:flex!important}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-item>li{display:flex!important;width:100%}\nhtml.agend-web:not(#uw_):not(#uw__) .anasayfa_urun_slider .owl-item .productItem{width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) #ticimaxTabContent .productItem{height:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #mainHolder_divBlocks{display:flex!important;gap:32px;align-items:flex-start;padding-top:8px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divLeftBlock{flex:0 0 256px!important;width:256px!important;max-width:256px!important;float:none!important;padding:0!important;margin:0!important;position:sticky;top:12px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divLeftBlock .filterBlock{width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divCenterBlock{flex:1 1 auto!important;width:auto!important;min-width:0;float:none!important;margin:0!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductListMainContainer{width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .categoryTitle{display:block!important;height:auto!important;margin:0!important;padding:0!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .categoryTitleText{height:auto!important;padding:0!important;margin:0!important;float:none!important;width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb{display:flex!important;flex-wrap:wrap;align-items:center;gap:0;padding:16px 0 0!important;margin:0!important;background:none!important;font-size:0!important;list-style:none}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb li{font-size:0!important;display:flex!important;align-items:center;color:transparent!important;padding:0!important;margin:0!important;background:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb li::before,html.agend-web:not(#uw_):not(#uw__) .breadcrumb li::after,html.agend-web:not(#uw_):not(#uw__) .breadcrumb a::before,html.agend-web:not(#uw_):not(#uw__) .breadcrumb a::after{display:none!important;content:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb a{display:inline-flex!important;align-items:center}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb li+li::before{content:\"/\"!important;display:inline-block!important;font:500 13px/1 var(--w-f);color:#A3A7B2;margin:0 8px;background:none!important;width:auto!important;height:auto!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb a,html.agend-web:not(#uw_):not(#uw__) .breadcrumb span{font:500 13px/1.4 var(--w-f)!important;color:var(--w-mut)!important;text-decoration:none!important;background:none!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb li:last-child a,html.agend-web:not(#uw_):not(#uw__) .breadcrumb li:last-child span{color:var(--w-navy)!important;font-weight:700!important}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb i,html.agend-web:not(#uw_):not(#uw__) .breadcrumb img,html.agend-web:not(#uw_):not(#uw__) .breadcrumb svg{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-lh{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin:14px 0 20px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-lh h1{font:800 32px/1.15 var(--w-f);margin:0;color:var(--w-navy);letter-spacing:-.01em}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-lh p{font:500 14px/1.4 var(--w-f);color:var(--w-mut);margin:6px 0 0}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sortw{position:relative;flex:0 0 auto}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sortbtn{display:flex;align-items:center;gap:8px;height:44px;padding:0 16px;border-radius:12px;border:1.5px solid var(--w-line);background:#fff;font:500 14px/1 var(--w-f);color:var(--w-mut);cursor:pointer}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sortbtn b{color:var(--w-navy);font-weight:700}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sortbtn svg{width:18px;height:18px;color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-sortbtn:hover{border-color:#C9CBD2}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divSayfalamaUst{position:static!important;height:auto!important;margin:0!important;padding:0!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .brandlistselection{position:absolute!important;height:0!important;width:0!important;overflow:visible!important;border:0!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent.uaw-open{display:block!important;position:fixed!important;z-index:960;background:#fff;border:1px solid var(--w-line);border-radius:14px;box-shadow:0 16px 36px rgba(27,31,42,.14);padding:8px!important;margin:0!important;width:240px!important;height:auto!important;list-style:none}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent.uaw-open li{display:block!important;float:none!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;border:0!important;background:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent.uaw-open li.appliedFilter,html.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent li.FiltrelemeUrunAdet{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent.uaw-open li a{display:flex!important;align-items:center;height:40px!important;padding:0 12px!important;border-radius:10px;border:0!important;background:none!important;color:var(--w-navy)!important;text-decoration:none!important;width:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent.uaw-open li a span{font:600 14px/1 var(--w-f)!important;color:inherit!important;padding:0!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent.uaw-open li a:hover,html.agend-web:not(#uw_):not(#uw__) .uaw-list .sortingContent.uaw-open li.uaw-sel a{background:var(--w-pink)!important;color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .blockSelect{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .pageNumber:not(.pageNumberBottom){display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;width:100%!important;margin:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList::before,html.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList::after{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList>.ItemOrj{width:auto!important;max-width:none!important;padding:0!important;margin:0!important;float:none!important;display:flex!important;flex-direction:column;height:auto!important;min-width:0}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList>.ItemOrj>.productItem{flex:1;width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList>:not(.ItemOrj){grid-column:1/-1}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .category-vertical-filters{width:100%!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel{border:0!important;border-bottom:1px solid #EEEEF0!important;border-radius:0!important;box-shadow:none!important;padding:14px 0!important;margin:0!important;background:none!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel .panel-heading{padding:0!important;background:none!important;border:0!important;height:auto!important;min-height:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel .panel-title{display:flex!important;align-items:center;justify-content:space-between;height:32px!important;font:700 15px/32px var(--w-f)!important;color:var(--w-navy)!important;text-transform:none!important;padding:0!important;background:none!important;text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .div-kargo .panel-title{font-size:20px!important;font-weight:800!important;height:40px!important;pointer-events:none}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .div-kargo .panel-title *{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .div-kargo .panel-title::after{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel ul{padding:0!important;margin:6px 0 0!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li{border:0!important;background:none!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li a{font:500 14px/20px var(--w-f)!important;color:var(--w-navy)!important;padding-top:6px!important;padding-bottom:6px!important;display:block!important;height:auto!important;text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li a:hover{color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement a{position:relative;padding-left:30px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement a::before{content:\"\"!important;position:absolute!important;left:0!important;top:7px!important;width:18px!important;height:18px!important;border:1.5px solid #C9CBD2!important;border-radius:5px!important;background:#fff!important;box-sizing:border-box;display:block!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement.active a::before,html.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement.selected a::before,html.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement a.active::before,html.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement a.selected::before{background:var(--w-red) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E\") no-repeat center/14px!important;border-color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement a::after,html.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement::before,html.agend-web:not(#uw_):not(#uw__) .uaw-list .vertical-filter-panel li.liFiltreElement::after{display:none!important;content:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .div-kategori ul ul{margin:0 0 0 12px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .panel-search-textbox{height:38px!important;border:1.5px solid var(--w-line)!important;border-radius:10px!important;padding:0 12px!important;font:500 14px var(--w-f)!important;width:100%!important;box-sizing:border-box!important;margin:8px 0 4px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .FiyatSlider .ui-slider{background:#E4E5E9!important;height:4px!important;border:0!important;border-radius:2px;margin:24px 8px 0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .FiyatSlider .ui-slider-range{background:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .FiyatSlider .ui-slider-handle{width:18px!important;height:18px!important;border-radius:50%!important;background:#fff!important;border:2px solid var(--w-red)!important;top:-8px!important;margin-left:-9px!important;cursor:pointer}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .FiyatSlider .amount{font:600 13.5px/1 var(--w-f)!important;color:var(--w-navy)!important;margin-top:16px!important;text-align:left!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .marka ul,html.agend-web:not(#uw_):not(#uw__) .uaw-list ul.marka{max-height:300px;overflow:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divSayfalamaAlt{height:auto!important;padding:32px 0 8px!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .pageNumberBottom{display:flex!important;justify-content:center;height:auto!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .pageBorder{display:flex!important;gap:8px;float:none!important;width:auto!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .pageBorder a{display:flex!important;align-items:center;justify-content:center;min-width:44px;height:44px!important;padding:0 12px!important;border-radius:12px!important;border:1.5px solid var(--w-line)!important;background:#fff!important;color:var(--w-navy)!important;font:700 14px/1 var(--w-f)!important;text-decoration:none!important;width:auto!important;margin:0!important;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .pageBorder a.SelectedSayfa{background:var(--w-navy)!important;border-color:var(--w-navy)!important;color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .pageBorder a:not(.SelectedSayfa):hover{border-color:var(--w-red)!important;color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .categoryOverlay{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #mainHolder_divBlocks{padding-top:4px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #divCenterBlock{width:100%!important;float:none!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .ProductDetailMain{width:100%!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .TopDet{display:grid!important;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:48px;align-items:start;height:auto!important;padding-top:20px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .TopDet>.clear,html.agend-web:not(#uw_):not(#uw__) .uaw-product .TopDet>*:not(.leftImage):not(.RightDetail){display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .leftImage{width:auto!important;float:none!important;display:flex!important;flex-direction:row-reverse;gap:16px;align-items:flex-start;height:auto!important;padding:0!important;margin:0!important;position:relative!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .leftImage .Images{flex:1 1 auto;width:auto!important;max-width:none!important;height:auto!important;aspect-ratio:1/1;background:#fff!important;border:1px solid #EFEFF1!important;border-radius:20px!important;display:flex!important;align-items:center;justify-content:center;overflow:hidden;float:none!important;margin:0!important;padding:16px!important;box-sizing:border-box;position:relative!important;left:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .leftImage .Images img#imgUrunResim{max-width:100%!important;max-height:100%!important;width:auto!important;height:auto!important;object-fit:contain!important;position:static!important;margin:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .SmallImages{flex:0 0 84px;width:84px!important;height:auto!important;max-height:620px;overflow:auto!important;display:flex!important;flex-direction:column;gap:10px;float:none!important;margin:0!important;padding:0!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .SmallImages .AltImgCapSmallImg{width:84px!important;height:84px!important;border:1.5px solid #EFEFF1!important;border-radius:14px!important;overflow:hidden;margin:0!important;padding:4px!important;box-sizing:border-box;background:#fff!important;display:flex!important;align-items:center;justify-content:center;cursor:pointer;flex:0 0 auto}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .SmallImages .AltImgCapSmallImg:hover,html.agend-web:not(#uw_):not(#uw__) .uaw-product .SmallImages .AltImgCapSmallImg.active,html.agend-web:not(#uw_):not(#uw__) .uaw-product .SmallImages .AltImgCapSmallImg.cloudzoom-gallery-active,html.agend-web:not(#uw_):not(#uw__) .uaw-product .SmallImages .AltImgCapSmallImg:has(.cloudzoom-gallery-active){border-color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .SmallImages img{width:100%!important;height:100%!important;object-fit:contain!important;border:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .RightDetail{width:auto!important;float:none!important;padding:0!important;margin:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .RightDetail .TopList,html.agend-web:not(#uw_):not(#uw__) .uaw-product .RightDetail .MiddleList,html.agend-web:not(#uw_):not(#uw__) .uaw-product .RightDetail .BottomList{width:100%!important;padding:0!important;margin:0!important;float:none!important;height:auto!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .TopList{display:flex!important;flex-direction:column}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #divMarka{order:-1;margin:0 0 6px!important;padding:0!important;border:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #divMarka .lineTitle{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #divMarka .right_line,html.agend-web:not(#uw_):not(#uw__) .uaw-product #divMarka a,html.agend-web:not(#uw_):not(#uw__) .uaw-product #divMarka a span{font:800 13px/1.2 var(--w-f)!important;color:var(--w-red)!important;text-decoration:none!important;text-transform:none!important;letter-spacing:0;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .ProductName{display:flex!important;align-items:flex-start;gap:16px;height:auto!important;margin:0 0 16px!important;padding:0!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .ProductName h1{flex:1;margin:0!important;padding:0!important;width:auto!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .ProductName h1,html.agend-web:not(#uw_):not(#uw__) .uaw-product .ProductName h1 span{font:800 28px/1.25 var(--w-f)!important;color:var(--w-navy)!important;letter-spacing:-.01em;text-transform:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UFavorilerimeEkle{flex:0 0 48px;width:48px!important;height:48px!important;float:none!important;position:static!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #aFavoriEkleBtn{display:flex!important;align-items:center;justify-content:center;width:48px!important;height:48px!important;border-radius:14px!important;border:1.5px solid var(--w-line)!important;background:#fff!important;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #aFavoriEkleBtn i{font-size:0!important;width:22px;height:22px;display:block!important;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231B1F2A' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'/%3E%3C/svg%3E\") no-repeat center/22px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #aFavoriEkleBtn i::before{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #aFavoriEkleBtn .box1{display:flex!important;position:static!important;width:auto!important;height:auto!important;background:none!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #aFavoriEkleBtn:hover{border-color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .puanVer,html.agend-web:not(#uw_):not(#uw__) .uaw-product #divOnyazi:empty{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList{display:block!important;background:var(--w-bg)!important;border-radius:18px!important;padding:18px 20px!important;margin:0 0 16px!important;border:0!important;height:auto!important;width:100%!important;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .Formline{border:0!important;padding:0!important;margin:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #pnlFiyatlar,html.agend-web:not(#uw_):not(#uw__) .uaw-product #divFiyatAlanlari,html.agend-web:not(#uw_):not(#uw__) .uaw-product .urunDetayFiyatContainer{width:auto!important;height:auto!important;display:flex!important;flex-direction:column-reverse;align-items:flex-start;gap:4px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .lineTitle{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .indirimliFiyat,html.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList #fiyat2 span,html.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .indirimliFiyat span{font:800 34px/1.1 var(--w-f)!important;color:var(--w-price)!important;letter-spacing:-.01em}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .PiyasafiyatiDetay,html.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList #divPiyasaFiyati .right_line,html.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .piyasaFiyati,html.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList #divIndirimsizFiyat:not(:last-child) .right_line{font:500 15px/1.2 var(--w-f)!important;color:#8A8F9C!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .indirimOrani,html.agend-web:not(#uw_):not(#uw__) .uaw-product .PriceList .productDetailDiscount{background:var(--w-yel)!important;color:var(--w-navy)!important;border-radius:11px;padding:2px 9px!important;font:700 13px/18px var(--w-f)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #pnlFiyatlar,html.agend-web:not(#uw_):not(#uw__) .uaw-product #divFiyatAlanlari{float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .uaw-tak{clear:both;width:100%;display:flex;align-items:center;gap:8px;margin-top:10px;font:600 14px/1.3 var(--w-f);color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .uaw-tak svg{width:20px;height:20px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .uaw-stock{display:flex;align-items:center;gap:8px;margin:0 0 14px;font:500 14px/1.3 var(--w-f);color:var(--w-mut)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .uaw-stock b{color:#1E8E3E;font-weight:700;display:flex;align-items:center;gap:6px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .uaw-stock b::before{content:\"\";width:8px;height:8px;border-radius:50%;background:#1E8E3E}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .MiddleList{padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product #divSatinAl{padding:0!important;margin:0!important;height:auto!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .BasketBtn{display:flex!important;align-items:stretch;gap:12px;height:auto!important;margin:0 0 12px!important;padding:0!important;width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp{flex:0 0 132px;width:132px!important;height:56px!important;margin:0!important;padding:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp .RadInput{display:flex!important;width:132px!important;height:56px!important;border:1.5px solid var(--w-line)!important;border-radius:14px!important;overflow:hidden;position:relative!important;box-sizing:border-box;background:#fff}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp .RadInput>*{position:static!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp .qtyMinus{order:1}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp input{order:2;flex:1;width:40px!important;min-width:0;height:53px!important;border:0!important;text-align:center!important;font:700 16px/53px var(--w-f)!important;color:var(--w-navy)!important;background:none!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp .qtyPlus{order:3}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp .qtyMinus,html.agend-web:not(#uw_):not(#uw__) .uaw-product .Basketinp .qtyPlus{flex:0 0 42px;width:42px!important;height:53px!important;display:flex!important;align-items:center;justify-content:center;color:var(--w-navy)!important;background:none!important;border:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .basketBtn{flex:1 1 auto;width:auto!important;height:56px!important;margin:0!important;padding:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Addtobasket{width:100%!important;height:56px!important;border-radius:14px!important;background:var(--w-red)!important;border:0!important;color:#fff!important;font:800 17px/56px var(--w-f)!important;cursor:pointer;margin:0!important;padding:0!important;box-shadow:none!important;text-transform:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .Addtobasket:hover{background:var(--w-red2)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .buyfast{flex:0 0 auto}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UGelinceHaberVer .button,html.agend-web:not(#uw_):not(#uw__) .uaw-product .UGelinceHaberVer a{border-radius:14px!important;height:56px!important;line-height:56px!important;font:700 15px/56px var(--w-f)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share{height:auto!important;margin:0 0 16px!important;padding:0!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share ul{padding:0!important;margin:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share li.whts{width:100%!important;height:auto!important;margin:0!important;padding:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share li.whts a{display:flex!important;align-items:center;justify-content:center;gap:10px;height:48px!important;border-radius:14px!important;border:1.5px solid #25A35A!important;background:#fff!important;color:#1A7F45!important;font:700 15px/1 var(--w-f)!important;text-decoration:none!important;width:100%!important;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share li.whts a{font-size:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share li.whts a .uaw-wat{font:700 15px/1 var(--w-f)!important;color:#1A7F45!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share li.whts a i{font-size:20px!important;line-height:1!important;color:#25A35A!important;height:auto!important;width:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share li.whts a:hover{background:#F1FAF4!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .UD_Share li:not(.whts){display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .BottomList .ProductIcon,html.agend-web:not(#uw_):not(#uw__) .uaw-product .ProductIcon2,html.agend-web:not(#uw_):not(#uw__) .uaw-product #liTabYorumlar,html.agend-web:not(#uw_):not(#uw__) .uaw-product #divTabYorumlar{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .BottomList{padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-dcard{border:1px solid #EAEAEE;border-radius:18px;padding:6px 18px;margin:0 0 14px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-drow{display:flex;align-items:center;gap:14px;padding:12px 0}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-drow+.uaw-drow{border-top:1px solid #F0F0F2}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-drow .uaw-ti{flex:0 0 40px;height:40px;border-radius:50%;background:var(--w-bg);display:flex;align-items:center;justify-content:center}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-drow .uaw-ti svg{width:20px;height:20px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-drow b{display:block;font:700 14.5px/1.3 var(--w-f);color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-drow small{display:block;font:500 13px/1.35 var(--w-f);color:var(--w-mut);margin-top:2px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .ProductDetailMainRow{margin-top:48px!important;width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunOzellik{width:100%!important;margin:0!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunTab{border-bottom:1px solid var(--w-line)!important;margin:0 0 20px!important;height:auto!important;background:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunTab ul{display:flex!important;gap:28px;padding:0!important;margin:0!important;width:auto!important;border:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunTab li{float:none!important;width:auto!important;margin:0!important;padding:0!important;border:0!important;background:none!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunTab li a{display:block!important;padding:14px 2px!important;height:auto!important;font:600 15px/1.2 var(--w-f)!important;color:var(--w-mut)!important;text-transform:none!important;border:0!important;border-bottom:2px solid transparent!important;margin-bottom:-1px!important;background:none!important;text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunTab li a span{font:inherit!important;color:inherit!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunTab li.active a{color:var(--w-red)!important;border-bottom-color:var(--w-red)!important;font-weight:700!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunDetayPanel{font:500 15px/1.6 var(--w-f)!important;color:#2E3240!important;max-width:820px;padding:0!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunDetayPanel *{font-family:var(--w-f)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .urunDetayPanel img{max-width:100%;height:auto}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .categoryTitle,html.agend-web:not(#uw_):not(#uw__) .uaw-product .categoryTitleText{height:auto!important;padding:0!important;margin:0!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .categoryTitle{max-width:var(--w-max)!important;width:calc(100% - 48px)!important;margin:0 auto!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .categoryTitleText{width:100%!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #linkOncekiSayfa{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .MiddleList,html.agend-web:not(#uw_):not(#uw__) .uaw-product #divSatinAl,html.agend-web:not(#uw_):not(#uw__) .uaw-product .BottomList{display:flow-root!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .uaw-dcard,html.agend-web:not(#uw_):not(#uw__) .uaw-product .uaw-stock{clear:both}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .categoryTitle .oncekiSayfa,html.agend-web:not(#uw_):not(#uw__) .uaw-product .categoryTitle a.geriDon,html.agend-web:not(#uw_):not(#uw__) .uaw-product .categoryTitle .backLink{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl{display:block;background:var(--w-navy);color:#fff;margin-top:64px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl .uaw-wrap{display:flex;align-items:center;gap:32px;min-height:132px;padding:24px 0}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl .uaw-nlt{flex:1}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl h2{font:800 26px/1.2 var(--w-f);margin:0 0 6px;color:#fff}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl p{font:500 14px/1.45 var(--w-f);margin:0;color:#C7CAD3}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl .uaw-nlf{flex:0 0 460px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl #divNewsLetter{width:100%!important;margin:0!important;padding:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl #divNewsLetter label{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl .newsletterContent{display:flex!important;gap:10px;width:100%!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl #txtbxNewsletterMail{flex:1;height:52px!important;border-radius:14px!important;border:0!important;background:#fff!important;padding:0 18px!important;font:500 15px/52px var(--w-f)!important;color:var(--w-navy)!important;width:auto!important;margin:0!important;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl #btnMailKaydet{flex:0 0 auto;height:52px!important;padding:0 24px!important;border-radius:14px!important;background:var(--w-yel)!important;color:var(--w-navy)!important;font:800 15px/52px var(--w-f)!important;border:0!important;width:auto!important;margin:0!important;text-decoration:none!important;display:block!important;text-align:center}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nl #btnMailKaydet:hover{background:#FFD24D!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer{background:var(--w-navy)!important;margin:0!important;padding:0!important;border:0!important;color:#fff}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .footerTop{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterSC{background:var(--w-navy)!important;padding:0!important;margin:0!important;border-top:1px solid rgba(255,255,255,.08)}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterTop{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterMiddle{background:none!important;padding:44px 0 24px!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterMiddle .ticiContainer{max-width:var(--w-max)!important;width:calc(100% - 48px)!important;padding:0!important;margin:0 auto!important;display:flex;gap:40px}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fcol0{flex:0 0 300px;color:#C7CAD3;font:500 14px/1.6 var(--w-f)}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-flogo{display:inline-flex;background:#fff;border-radius:14px;padding:8px 14px;margin-bottom:16px}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-flogo img{height:40px;width:auto;display:block}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fcol0 a{color:#fff!important;text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fcol0 a:hover{text-decoration:underline!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fcol0 .uaw-fins{display:inline-flex;align-items:center;gap:8px;margin-top:10px}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .linkler{flex:1;width:auto!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul{display:grid!important;grid-template-columns:repeat(4,1fr);gap:24px;padding:0!important;margin:0!important;width:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li{width:auto!important;float:none!important;background:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;padding:0!important;margin:0!important;height:auto!important;min-height:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li>span{display:block!important;font:700 15px/1.2 var(--w-f)!important;color:#fff!important;text-transform:none!important;margin:0 0 14px!important;padding:0!important;height:auto!important;border:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li>span::after,html.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li>span::before{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li ul{padding:0!important;margin:0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li ul li{height:auto!important;float:none!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li a{font:500 14px/30px var(--w-f)!important;color:#C7CAD3!important;text-decoration:none!important;height:auto!important;display:block!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul>li a:hover{color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .ebultenDiv>span,html.agend-web:not(#uw_):not(#uw__) #footer .ebultenGelecek,html.agend-web:not(#uw_):not(#uw__) #footer .copy{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fct{font:500 14px/1.6 var(--w-f);color:#C7CAD3}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fct a{display:inline!important;line-height:1.6!important;color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom{background:none!important;border-top:1px solid rgba(255,255,255,.1)!important;padding:16px 0!important;height:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .ticiContainer{max-width:var(--w-max)!important;width:calc(100% - 48px)!important;padding:0!important;margin:0 auto!important;display:flex!important;align-items:center;justify-content:space-between;gap:24px}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .creditCard{display:flex!important;align-items:center;justify-content:flex-end;gap:12px;width:auto!important;height:auto!important;margin:0!important;padding:0!important;float:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .creditCard>div{background:#fff!important;border-radius:10px!important;padding:4px 10px!important;margin:0!important;float:none!important;width:auto!important;position:static!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .creditCard img{height:28px!important;width:auto!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fcopy{font:500 13px/1.4 var(--w-f);color:#A3A7B2;white-space:nowrap}\nhtml.agend-web:not(#uw_):not(#uw__) #divTicimaxCopyrightContent{background:var(--w-navy)!important;padding:8px 0 24px!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #divTicimaxCopyrightContent svg{filter:brightness(0) invert(1);opacity:.7}\nhtml.agend-web:not(#uw_):not(#uw__) .ticiBottomBlockContent:empty,html.agend-web:not(#uw_):not(#uw__) .ticiTopBlockContent:empty{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header .ui-autocomplete,html.agend-web:not(#uw_):not(#uw__) .ui-autocomplete.ui-menu{border-radius:16px!important;border:1px solid var(--w-line)!important;box-shadow:0 16px 36px rgba(27,31,42,.14)!important;overflow:hidden;font-family:var(--w-f)!important}\nhtml.agend-web:not(#uw_):not(#uw__).uaw-nf body{height:auto!important;width:auto!important;font-family:var(--w-f)!important}\nhtml.agend-web:not(#uw_):not(#uw__).uaw-nf .errorPageContent{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf{display:block}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfh{display:flex;align-items:center;gap:32px;height:88px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfh img{height:48px;width:auto}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfh form{flex:1;position:relative}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf input[type=search]{width:100%;height:48px;border:1.5px solid transparent;border-radius:14px;background:var(--w-bg);padding:0 18px;font:500 15px/48px var(--w-f);color:var(--w-navy);outline:0}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf input[type=search]:focus{border-color:var(--w-red);background:#fff}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfm{text-align:center;padding:72px 0 24px;max-width:640px;margin:0 auto}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfc{font:800 120px/1 var(--w-f);color:var(--w-red);letter-spacing:-.03em}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf h1{font:800 32px/1.2 var(--w-f);margin:16px 0 10px;color:var(--w-navy)}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf p{font:500 16px/1.5 var(--w-f);color:var(--w-mut);margin:0 0 28px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfs{position:relative;max-width:520px;margin:0 auto 20px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfs input{height:56px;padding:0 20px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfhome{display:inline-flex;align-items:center;gap:8px;height:52px;padding:0 24px;border-radius:14px;background:var(--w-red);color:#fff!important;font:800 15px/1 var(--w-f);text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nfhome svg{width:20px;height:20px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-cats{margin:24px 0 64px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nff{background:var(--w-navy);color:#C7CAD3;font:500 14px/1.6 var(--w-f);padding:28px 0}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nff .uaw-wrap{display:flex;justify-content:space-between;align-items:center}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nf .uaw-nff a{color:#fff!important;text-decoration:none!important}\n@media (max-width:1239px){\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat .uaw-ci{width:88px;height:88px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cat .uaw-ci svg{width:38px;height:38px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-trust{grid-template-columns:repeat(3,1fr)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList{grid-template-columns:repeat(3,minmax(0,1fr))}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-ni>a{padding:0 8px;font-size:14px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-hi{min-width:60px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mpromo{display:none!important}\n}\n@media (max-width:1100px){\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nav .uaw-ni>a svg{display:none}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-allbtn span{display:none}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .TopDet{gap:28px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divLeftBlock{flex-basis:220px!important;width:220px!important}\n}\nhtml.agend-web:not(#uw_):not(#uw__) #sliderblok_0.uaw-sl-empty{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) section#boshtml_13.landing-block,\nhtml.agend-web:not(#uw_):not(#uw__) section#beforeafterblok_14.beforeAfterBlockWrapper{display:none!important;margin:0!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header .mobilMenuAcButton{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-allbtn span{display:inline!important}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .ticiContainer{flex-wrap:wrap}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .creditCard{flex:0 1 auto;min-width:0;max-width:100%;flex-wrap:wrap}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .creditCard>div{flex:0 1 auto;min-width:0;max-width:100%;box-sizing:border-box}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterBottom .creditCard img{height:auto!important;width:auto!important;max-height:28px!important;max-width:100%!important;object-fit:contain!important;display:block}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-flogo img{height:40px!important;width:auto!important;max-width:100%!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList{grid-template-columns:repeat(4,minmax(0,1fr))}\n@media (min-width:1440px){html.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList{grid-template-columns:repeat(5,minmax(0,1fr))}}\n@media (max-width:1099.98px){html.agend-web:not(#uw_):not(#uw__) .uaw-list #ProductPageProductList{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:1279.98px){html.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-stage{grid-template-columns:repeat(5,minmax(0,1fr))}}\n@media (max-width:1023.98px){html.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-stage{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media (max-width:899.98px){html.agend-web:not(#uw_):not(#uw__) .uaw-grid .owl-stage{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:1099.98px){html.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab>.txrow:has(>.txcol-sm-3){grid-template-columns:220px minmax(0,1fr)!important}html.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent>#ProductPageProductList{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:899.98px){html.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab>.txrow:has(>.txcol-sm-3){grid-template-columns:200px minmax(0,1fr)!important}html.agend-web:not(#uw_):not(#uw__) .ticimaxAnasayfaTab .ProductListContent>#ProductPageProductList{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (max-width:1023.98px){\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-nav .uaw-ni{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mall{grid-template-columns:repeat(3,1fr)}\nhtml.agend-web:not(#uw_):not(#uw__) #header .headerContent{gap:20px!important}\nhtml.agend-web:not(#uw_):not(#uw__) #header #logo img,html.agend-web:not(#uw_):not(#uw__) #header #logo img.uaw-lg{height:40px!important;max-width:200px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-cats{grid-template-columns:repeat(4,1fr);gap:20px 16px}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .FooterMiddle .ticiContainer{flex-wrap:wrap;gap:32px}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .uaw-fcol0{flex:1 1 100%}\nhtml.agend-web:not(#uw_):not(#uw__) #footer .blink>ul{grid-template-columns:repeat(2,1fr)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-fcopy{white-space:normal!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #mainHolder_divBlocks{gap:24px}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divLeftBlock{flex-basis:200px!important;width:200px!important;max-width:200px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-product .TopDet{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}\n}\n@media (max-width:899.98px){\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-band .uaw-br a:nth-child(n+3){display:none}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-trust{grid-template-columns:repeat(2,1fr)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-mall{grid-template-columns:repeat(2,1fr)}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-hi span{display:none}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-hi{min-width:44px}\n}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade #mainHolder_divDesign .landing-block .ticiContainer.hazirBlokContent{max-width:760px!important;width:calc(100% - 48px)!important;margin:0 auto!important;padding:40px 0 72px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade #mainHolder_divDesign .landing-block{padding-left:0!important;padding-right:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context{color:#3A3F4B}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p,html.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p span,html.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context li{font-size:16px!important;line-height:1.7!important;color:#3A3F4B!important;background:none!important;text-align:left!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p{margin:0 0 16px!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context ul,html.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context ol{list-style:none!important;padding:0!important;margin:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context li{margin:0!important;padding:0!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context br+br{display:none}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p.uaw-ih{margin:40px 0 12px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p.uaw-ih1st{margin-top:8px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p.uaw-ih,html.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p.uaw-ih *{font-size:20px!important;line-height:1.35!important;font-weight:800!important;color:var(--w-navy)!important;letter-spacing:-.01em}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade #uaw-ih1{font:800 36px/1.15 var(--w-f)!important;color:var(--w-navy)!important;letter-spacing:-.02em;margin:0 0 24px!important;padding:0 0 20px!important;border-bottom:1px solid var(--w-line);text-transform:none!important;text-align:left!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty{grid-column:1/-1;text-align:center;padding:48px 24px 40px;border-radius:24px;background:var(--w-bg);margin:8px 0 24px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-eico{width:72px;height:72px;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-eico svg{width:32px;height:32px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty small{display:block;font:600 13px/1.3 var(--w-f);color:var(--w-mut);margin-bottom:6px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty h1{font:800 28px/1.2 var(--w-f)!important;color:var(--w-navy)!important;margin:0 0 10px!important;letter-spacing:-.01em;text-transform:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty p{font:500 15px/1.55 var(--w-f);color:var(--w-mut);margin:0 auto 20px;max-width:520px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-echips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 20px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-echips a{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px 0 16px;border-radius:999px;border:1.5px solid var(--w-red);background:var(--w-pink);color:var(--w-red)!important;font:700 14px/1 var(--w-f);text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-echips a span{font:700 18px/1 var(--w-f);margin-top:-2px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-echips a:hover{background:#fff}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ebtns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-bottom:28px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ebtn,html.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ebtn2{display:inline-flex;align-items:center;height:48px;padding:0 22px;border-radius:14px;font:800 15px/1 var(--w-f);text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ebtn{background:var(--w-red);color:#fff!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ebtn2{background:#fff;color:var(--w-navy)!important;border:1.5px solid var(--w-line)}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ecats{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ecats a{display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:999px;background:#fff;border:1px solid var(--w-line);color:var(--w-navy)!important;font:600 13.5px/1 var(--w-f);text-decoration:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-ecats a:hover{border-color:var(--w-red);color:var(--w-red)!important}\nhtml.agend-web:not(#uw_):not(#uw__) #uaw-empty .uaw-echips a b{font:inherit;color:inherit}\n@media (min-width:900px) and (max-width:1023.98px){\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divLeftBlock{display:block!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list .mobilFilterOpenBtn,html.agend-web:not(#uw_):not(#uw__) .uaw-list #divLeftBlock .topFilter-Block_Text{display:none!important}\n}\n@media (max-width:899.98px){\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divSayfalamaUst .topFilter-Block_Text{display:flex!important;justify-content:flex-start;margin:0 0 16px!important;padding:0!important;border:0!important;height:auto!important;background:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divSayfalamaUst .mobilFilterOpenBtn{display:block!important;width:auto!important;float:none!important;border:0!important;padding:0!important;margin:0!important;background:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divSayfalamaUst .mobilSiralamBtn{display:none!important}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-list #divSayfalamaUst .mobilFilterBtn{display:inline-flex!important;align-items:center;height:44px!important;padding:0 18px!important;border:1.5px solid var(--w-line)!important;border-radius:12px!important;background:#fff!important;color:var(--w-navy)!important;font:700 14px/1 var(--w-f)!important;text-decoration:none!important;width:auto!important}\n}\nhtml.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context>br,html.agend-web:not(#uw_):not(#uw__) .uaw-iade .html-context p>br:last-child{display:none}\n@media (max-width:899.98px){html.agend-web:not(#uw_):not(#uw__) .uaw-list .category-vertical-filters.top-filters>*:not(.FiltreUst){padding-left:24px!important;padding-right:24px!important;box-sizing:border-box!important}}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .favori{top:8px!important;right:6px!important;width:44px!important;height:44px!important;display:flex!important;align-items:center;justify-content:center;cursor:pointer}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .favori a{width:36px!important;height:36px!important;flex:0 0 36px}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productYeInUcFi.uaw-rz-alt{top:var(--uaw-rz-top,56px)!important}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb.uaw-bc8-on{flex-wrap:nowrap!important;max-width:100%;overflow:hidden}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb.uaw-bc8-on>li{flex:0 0 auto;white-space:nowrap}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb.uaw-bc8-on>li:last-of-type{flex:0 1 auto;min-width:0;overflow:hidden}\nhtml.agend-web:not(#uw_):not(#uw__) .breadcrumb .uaw-bc8-cur{display:inline-block!important;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom;font:700 13px/1.4 var(--w-f)!important;color:var(--w-navy)!important;cursor:default}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .productName a{min-height:38px!important}\nhtml.agend-web:not(#uw_):not(#uw__) .productItem .regularPriceSpan{color:#656972!important}";
  var LOGO_SRC = LOGO_URI;
  var WA_NUM = '905337781933', WA_TXT = '+90 533 778 19 33';
  var FIRSAT = '/firsat-urunler';
  var SV = function (d, x) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '>' + d + '</svg>'; };
  var R = ' style="color:#E3262E"';
  var ICO = {
    pot: SV('<path d="M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M3 10h2M19 10h2"/><path d="M9 6h6M12 6V4.5"/>', R),
    plate: SV('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.2"/>', R),
    toy: SV('<circle cx="7" cy="6.5" r="2.3"/><circle cx="17" cy="6.5" r="2.3"/><circle cx="12" cy="13" r="6.5"/><circle cx="12" cy="14.5" r="2"/>', R),
    home: SV('<path d="M4 10l8-6 8 6v10H4z"/><path d="M10 20v-5h4v5"/>', R),
    baby: SV('<circle cx="12" cy="12" r="8"/><path d="M9 14.5c1.6 1.4 4.4 1.4 6 0"/><path d="M9.5 10h0M14.5 10h0" stroke-width="2.6"/>', R),
    lip: SV('<path d="M8 21v-7h8v7z"/><path d="M9 14v-3h6v3"/><path d="M10 11V6.5L13.5 3 15 4.5V11"/>', R),
    pencil: SV('<path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 0a2 2 0 0 1 0 3L8 19z"/><path d="M14 7l3 3"/>', R),
    pct: SV('<path d="M18 6L6 18"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>', ' style="color:#fff"'),
    pctr: SV('<path d="M18 6L6 18"/><circle cx="7.5" cy="7.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>'),
    truck: SV('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>', R),
    truckw: SV('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>', ' style="color:#FFC629"'),
    ret: SV('<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/>', R),
    box: SV('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>', R),
    lock: SV('<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', R),
    chat: SV('<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/>', R),
    card: SV('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/>'),
    user: SV('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-5 8-5s6.5 1 8 5"/>'),
    heart: SV('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    menu: SV('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    down: SV('<path d="M6 9l6 6 6-6"/>'),
    chev: SV('<path d="M9 6l6 6-6 6"/>'),
    sort: SV('<path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/>'),
    homeb: SV('<path d="M4 10l8-6 8 6v10H4z"/><path d="M10 20v-5h4v5"/>')
  };
  /* Menu sirasi (Kerim karari): LEGO yok, Firsat en sonda. Alt kategoriler canli menudeki linkler (mobil katmanla ayni veri). */
  var CATS = [
    { t: 'Mutfak', u: '/mutfak', ico: 'pot', sub: [['Tencere ve Tava', '/tencere-tava-urunleri'], ['Düdüklü Tencere', '/duduklu-tencere'], ['Tencere Seti', '/tencere-seti'], ['Tava Seti', '/tava-seti'], ['Saklama Kapları', '/saklama-kaplari'], ['Cam Kapaklar', '/cam-kapaklar'], ['Diğer Mutfak Ürünleri', '/diger-mutfak-urunleri']], promo: ['Mutfak indirimi', 'İndirimli mutfak ürünleri', 'Stoktaki indirimli ürünler, her hafta yenilenir.', '/mutfak?indirimli=1'] },
    { t: 'Sofra', u: '/sofra', ico: 'plate', sub: [['Kahvaltı Takımı', '/kahvalti-takimi'], ['Çay ve Kahve Setleri', '/cay-kahve-setleri'], ['Sürahiler ve Karaflar', '/surahiler-karaflar'], ['Tabak ve Kase', '/tabak-kase']] },
    { t: 'Oyuncak ve Hobi', u: '/oyuncak', ico: 'toy', sub: [['Barbie', '/barbie'], ['Hot Wheels', '/hot-wheels'], ['Fisher Price', '/fisher-price'], ['Nerf', '/nerf'], ['Kumandalı Oyuncaklar', '/kumandali-oyuncaklar'], ['Eğitici Oyuncaklar', '/egitici-oyuncaklar'], ['Plaj Oyuncakları', '/plaj-oyuncaklari']] },
    { t: 'Ev ve Yaşam', u: '/ev-yasam', ico: 'home', sub: [['Mutfak', '/mutfak'], ['Sofra', '/sofra'], ['Termoslar', '/termoslar'], ['Çerçeveler', '/cerceveler']] },
    { t: 'Anne Bebek', u: '/anne-bebek', ico: 'baby' },
    { t: 'Kozmetik', u: '/kozmetik', ico: 'lip' },
    { t: 'Kırtasiye', u: '/kirtasiye', ico: 'pencil' }
  ];
  var HEADS = [
    [/FIRSAT/i, 'Fırsat Ürünler', FIRSAT],
    [/EV\s*&\s*YA/i, 'Ev ve Yaşam', '/ev-yasam'],
    [/YEN[İI]\s*GELEN/i, 'Yeni gelenler', ''],
    [/WONDERSKIN/i, 'Wonderskin ilk kez Türkiye\'de', ''],
    [/KOZMET/i, 'Kozmetik', '/kozmetik'],
    [/MARKALAR/i, 'Markalarımız', '']
  ];

  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function txt(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fire(e) {
    if (!e) return;
    var jq = window.jQuery;
    if (jq) { try { jq(e).trigger('click'); return; } catch (x) {} }
    e.click();
  }
  function searchUrl(v) { return '/Arama?1&kelime=' + encodeURIComponent(v).replace(/%20/g, '+'); }

  /* Geri alinabilir degisiklikler: tasinan dugumler, degisen metin ve nitelikler */
  var MOVES = [], TEXTS = [], ATTRS = [];
  function move(node, parent, before) {
    if (!node || !parent || node.parentNode === parent) return;
    if (!node.__uawMoved) { node.__uawMoved = 1; MOVES.push({ n: node, p: node.parentNode, nx: node.nextSibling }); }
    parent.insertBefore(node, before || null);
  }
  function setText(e, t) {
    if (!e || e.textContent === t) return;
    if (!e.__uawText) { e.__uawText = 1; TEXTS.push({ e: e, t: e.textContent }); }
    e.textContent = t;
  }
  function setAttr(e, a, v) {
    if (!e || e.getAttribute(a) === v) return;
    if (!e['__uawA' + a]) { e['__uawA' + a] = 1; ATTRS.push({ e: e, a: a, v: e.getAttribute(a) }); }
    e.setAttribute(a, v);
  }
  function restore() {
    for (var i = MOVES.length - 1; i >= 0; i--) {
      var m = MOVES[i];
      try { if (m.p) m.p.insertBefore(m.n, m.nx && m.nx.parentNode === m.p ? m.nx : null); } catch (e) {}
      m.n.__uawMoved = 0;
    }
    MOVES = [];
    TEXTS.forEach(function (x) { x.e.textContent = x.t; x.e.__uawText = 0; }); TEXTS = [];
    ATTRS.forEach(function (x) { if (x.v == null) x.e.removeAttribute(x.a); else x.e.setAttribute(x.a, x.v); x.e['__uawA' + x.a] = 0; }); ATTRS = [];
  }

  /* ---------- Stil: en erken anda (DOMContentLoaded beklenmez) ---------- */
  function addStyle() {
    if (D.getElementById('uaw-style')) return;
    var head = D.head || H;
    var pc = D.createElement('link'); pc.rel = 'preconnect'; pc.href = 'https://fonts.gstatic.com'; pc.crossOrigin = 'anonymous';
    var f = D.createElement('link'); f.rel = 'stylesheet'; f.id = 'uaw-fonts';
    f.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    var s = D.createElement('style'); s.id = 'uaw-style'; s.textContent = CSS;
    /* katman kapaliyken (900 px alti) eklenen dugumler gorunmez */
    var g = D.createElement('style'); g.id = 'uaw-guard'; g.textContent = 'html:not(.agend-web) .uaw-x{display:none!important}' +
      /* v5: 768 px altina daraltilinca eski header gorunmez, beyaz ortu ve yeniden yukleme */
      "@media not all and (min-width:768px){html.agend-web body{visibility:hidden!important;overflow:hidden!important}html.agend-web::after{content:'Sayfa yeni ekran genişliğine göre yükleniyor';position:fixed;left:0;top:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;background:#fff;color:#1B1F2A;font:600 15px/1.4 'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;z-index:2147483647;visibility:visible}}";
    head.appendChild(pc); head.appendChild(f); head.appendChild(s); head.appendChild(g);
  }

  var page = 'other';
  function detect() {
    var b = D.body; if (!b) return;
    page = 'other';
    if ($('.errorPageContent') && !$('#header')) page = 'nf';
    else if ($('#divNewUyeGirisContent, .newUserLoginContent, #newUyeOlSection, #divSifremiUnuttum, .checkoutContainer, #divSepetim, .basketContainer')) page = 'skip';
    else if ($('#header.homeHeader') || b.classList.contains('homeBody') || $('#divIcerik.homepage')) page = 'home';
    else if ($('#divIcerik.searchContainer')) page = 'search';
    else if ($('#divIcerik.categoryContainer')) page = 'category';
    else if ($('#divIcerik.productDetailContainer') || $('#ProductDetailMain') || $('#hddnUrunID')) page = 'product';
    ['uaw-home', 'uaw-search', 'uaw-category', 'uaw-product', 'uaw-list', 'uaw-other', 'uaw-nf'].forEach(function (c) { b.classList.remove(c); });
    b.classList.add('uaw-' + page);
    if (page === 'category' || page === 'search') b.classList.add('uaw-list');
    if (page === 'nf') H.classList.add('uaw-nf');
    b.classList.toggle('uaw-iade', page === 'other' && P.replace(/\/$/, '') === '/iade-degisim-kosullari');
  }

  /* ---------- Header ---------- */
  function band() {
    var h = $('#header'); if (!h || $('#uaw-band')) return;
    var b = el('div', 'uaw-x', '<div class="uaw-wrap"><div class="uaw-bl">' + ICO.truckw + '<span>Aynı gün kargo ve 14 gün kolay iade</span></div>' +
      '<div class="uaw-br"><a href="/Hesabim#/Siparislerim">Sipariş takibi</a><a href="/iade-degisim-kosullari">İade ve değişim</a>' +
      '<a href="https://wa.me/' + WA_NUM + '" target="_blank" rel="noopener">WhatsApp destek</a><a href="/bize-ulasin">Yardım</a></div></div>');
    b.id = 'uaw-band';
    h.insertBefore(b, h.firstChild);
  }
  function headIcons() {
    var hc = $('#header .headerContent'); if (!hc) return;
    if (!$('#uaw-hicons')) {
      var w = el('div', 'uaw-x');
      w.id = 'uaw-hicons';
      w.innerHTML = '<a class="uaw-hi uaw-acc" href="/Hesabim.aspx">' + ICO.user + '<span>Hesabım</span></a>' +
        '<a class="uaw-hi" href="/Hesabim.aspx#/Favorilerim">' + ICO.heart + '<span>Favorilerim</span></a>';
      var cart = $('#divHeaderCart', hc);
      hc.insertBefore(w, cart || null);
      $('.uaw-acc', w).addEventListener('click', function (e) {
        var lg = $('.headerUyeGiris a');
        if (lg && txt(lg)) { e.preventDefault(); fire(lg); }
      });
    }
    var inp = $('#txtbxArama'); if (inp) setAttr(inp, 'placeholder', 'Ürün, kategori veya marka ara');
    var btn = $('#btnKelimeAra'); if (btn && btn.type !== 'text') setAttr(btn, 'value', 'Ara');
    var st = $('#divHeaderCart .sepetTecxt'); if (st) setText(st, 'Sepetim');
  }

  /* ---------- Menu ve mega menu ---------- */
  var megaT = 0;
  function curCat() {
    var best = null;
    CATS.forEach(function (c) {
      if (P === c.u || P.indexOf(c.u + '/') === 0) best = c;
      (c.sub || []).forEach(function (s) { if (P === s[0 + 1]) best = best || c; });
    });
    return best;
  }
  function nav() {
    var h = $('#header'); if (!h || $('#uaw-nav')) return;
    var cur = curCat();
    var items = CATS.map(function (c, i) {
      return '<div class="uaw-ni' + (cur === c ? ' is-cur' : '') + '" data-i="' + i + '"><a href="' + c.u + '"' + (c.sub ? ' aria-haspopup="true" aria-expanded="false"' : '') + '>' + esc(c.t) + (c.sub ? ICO.down : '') + '</a></div>';
    }).join('');
    var n = el('nav', 'uaw-x');
    n.id = 'uaw-nav'; n.setAttribute('aria-label', 'Kategoriler');
    n.innerHTML = '<div class="uaw-wrap"><button type="button" class="uaw-allbtn" aria-expanded="false">' + ICO.menu + '<span>Tüm kategoriler</span></button>' + items +
      '<span class="uaw-nsp"></span><a class="uaw-fir" href="' + FIRSAT + '">' + ICO.pctr + 'Fırsat Ürünler</a></div>';
    var mega = el('div', 'uaw-x'); mega.id = 'uaw-mega';
    var panels = '<div class="uaw-mp uaw-mall" data-p="all">' + CATS.map(function (c) {
      return '<div class="uaw-mg"><h3><a href="' + c.u + '">' + esc(c.t) + '</a></h3><ul class="uaw-ml">' +
        (c.sub || []).map(function (s) { return '<li><a href="' + s[1] + '">' + esc(s[0]) + '</a></li>'; }).join('') +
        '<li><a href="' + c.u + '">Tümünü gör</a></li></ul></div>';
    }).join('') + '<div class="uaw-mg"><h3><a href="' + FIRSAT + '">Fırsat Ürünler</a></h3><ul class="uaw-ml"><li><a href="' + FIRSAT + '">İndirimli ürünler</a></li></ul></div></div>';
    CATS.forEach(function (c, i) {
      if (!c.sub) return;
      var pr = c.promo;
      panels += '<div class="uaw-mp" data-p="' + i + '"><div class="uaw-mcol"><h3>' + esc(c.t) + '</h3><ul class="uaw-ml">' +
        '<li><a href="' + c.u + '">Tüm ' + esc(c.t) + ' ürünleri' + ICO.chev + '</a></li>' +
        c.sub.map(function (s) { return '<li><a href="' + s[1] + '">' + esc(s[0]) + ICO.chev + '</a></li>'; }).join('') + '</ul></div>' +
        '<div class="uaw-mmid"><h4>Öne çıkan alt kategoriler</h4><div class="uaw-mtiles">' +
        c.sub.slice(0, 4).map(function (s) { return '<a class="uaw-mtile" href="' + s[1] + '"><span class="uaw-ic">' + ICO[c.ico] + '</span>' + esc(s[0]) + '</a>'; }).join('') + '</div></div>' +
        (pr ? '<div class="uaw-mpromo"><small>' + esc(pr[0]) + '</small><b>' + esc(pr[1]) + '</b><span>' + esc(pr[2]) + '</span><a href="' + pr[3] + '">İndirimleri gör</a></div>'
            : '<div class="uaw-mpromo"><small>Fırsat Ürünler</small><b>İndirimdeki ürünler</b><span>Tüm kategorilerdeki indirimli ürünler tek sayfada.</span><a href="' + FIRSAT + '">İndirimleri gör</a></div>') +
        '</div>';
    });
    mega.innerHTML = panels;
    n.appendChild(mega);
    /* her zaman #header'in dogrudan cocugu, .headerContent'in hemen ardi (tema .navigation'i bazen headerContent icine aliyor) */
    var hc = $('.headerContent', h);
    if (hc && hc.parentNode === h) h.insertBefore(n, hc.nextSibling); else h.appendChild(n);
    var veil = el('div', 'uaw-x'); veil.id = 'uaw-veil'; D.body.appendChild(veil);
    var open = null;
    function show(key) {
      clearTimeout(megaT);
      if (open === key) return;
      open = key;
      $$('.uaw-mp', mega).forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-p') === String(key)); });
      $$('.uaw-ni', n).forEach(function (x) { var on = x.getAttribute('data-i') === String(key); x.classList.toggle('is-open', on); var a = x.firstChild; if (a.hasAttribute('aria-expanded')) a.setAttribute('aria-expanded', on ? 'true' : 'false'); });
      $('.uaw-allbtn', n).setAttribute('aria-expanded', key === 'all' ? 'true' : 'false');
      mega.classList.add('is-open');
      var r = n.getBoundingClientRect(); veil.style.top = Math.max(0, r.bottom) + 'px';
      veil.classList.add('is-open');
    }
    function hide() {
      open = null; mega.classList.remove('is-open'); veil.classList.remove('is-open');
      $$('.uaw-ni', n).forEach(function (x) { x.classList.remove('is-open'); var a = x.firstChild; if (a.hasAttribute('aria-expanded')) a.setAttribute('aria-expanded', 'false'); });
      $('.uaw-allbtn', n).setAttribute('aria-expanded', 'false');
    }
    function later() { clearTimeout(megaT); megaT = setTimeout(hide, 180); }
    $$('.uaw-ni', n).forEach(function (x) {
      var i = x.getAttribute('data-i');
      x.addEventListener('mouseenter', function () { clearTimeout(megaT); megaT = setTimeout(function () { if (CATS[i].sub) show(i); else hide(); }, 90); });
      x.addEventListener('mouseleave', later);
      x.firstChild.addEventListener('focus', function () { if (CATS[i].sub) show(i); else hide(); });
    });
    var all = $('.uaw-allbtn', n);
    all.addEventListener('click', function () { if (open === 'all') hide(); else show('all'); });
    all.addEventListener('mouseleave', later);
    mega.addEventListener('mouseenter', function () { clearTimeout(megaT); });
    mega.addEventListener('mouseleave', later);
    veil.addEventListener('mouseenter', later);
    veil.addEventListener('click', hide);
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
    window.addEventListener('scroll', function () { if (open) { var r = n.getBoundingClientRect(); veil.style.top = Math.max(0, r.bottom) + 'px'; } }, { passive: true });
  }

  /* ---------- Ana sayfa ---------- */
  function catsHtml() {
    return CATS.map(function (c) { return '<a class="uaw-cat" href="' + c.u + '"><span class="uaw-ci">' + ICO[c.ico] + '</span><span>' + esc(c.t) + '</span></a>'; }).join('') +
      '<a class="uaw-cat is-red" href="' + FIRSAT + '"><span class="uaw-ci">' + ICO.pct + '</span><span>Fırsat Ürünler</span></a>';
  }
  function trustHtml() {
    return '<div class="uaw-tc"><span class="uaw-ti">' + ICO.truck + '</span><span><b>Aynı gün kargo</b><small>Kadıköy deposundan</small></span></div>' +
      '<div class="uaw-tc"><span class="uaw-ti">' + ICO.ret + '</span><span><b>14 gün iade</b><small>Kolay iade ve değişim</small></span></div>' +
      '<div class="uaw-tc"><span class="uaw-ti">' + ICO.box + '</span><span><b>1.000 TL üzeri</b><small>Kargo bedava</small></span></div>' +
      '<div class="uaw-tc"><span class="uaw-ti">' + ICO.lock + '</span><span><b>Güvenli ödeme</b><small>PayTR altyapısı</small></span></div>' +
      '<a class="uaw-tc" href="https://wa.me/' + WA_NUM + '" target="_blank" rel="noopener"><span class="uaw-ti">' + ICO.chat + '</span><span><b>WhatsApp destek</b><small>' + WA_TXT + '</small></span></a>';
  }
  function home() {
    if (page !== 'home') return;
    var holder = $('#mainHolder_divDesign'); if (!holder) return;
    if (!$('#uaw-home')) {
      var s = el('section', 'uaw-x');
      s.id = 'uaw-home';
      s.innerHTML = '<div class="uaw-wrap"><div class="uaw-sh"><h2>Kategoriler</h2></div><div class="uaw-cats">' + catsHtml() + '</div>' +
        '<div class="uaw-trust">' + trustHtml() + '</div></div>';
      var sl = $('#sliderblok_0', holder);
      holder.insertBefore(s, sl ? sl.nextSibling : holder.firstChild);
    }
    $$('section[id^="boshtml_"]', holder).forEach(function (sec) {
      if (sec.classList.contains('uaw-shs')) return;
      var ctx = $('.html-context', sec); if (!ctx) return;
      var t = txt(ctx);
      if (!t || t.length > 60 || $('img,section,form', ctx)) return;
      var m = HEADS.filter(function (x) { return x[0].test(t); })[0];
      var title = m ? m[1] : t.replace(/[^\p{L}\p{N}&' .,!?-]/gu, '').trim();
      if (!m) title = title.toLocaleLowerCase('tr-TR').replace(/^./, function (c) { return c.toLocaleUpperCase('tr-TR'); });
      var link = m && m[2] ? '<a href="' + m[2] + '">Tümünü gör' + ICO.chev + '</a>' : '';
      var tag = $('h1', ctx) ? 'h1' : 'h2';
      Array.prototype.forEach.call(ctx.children, function (c) { c.classList.add('uaw-hid'); });
      var hd = el('div', 'uaw-sh uaw-x', '<' + tag + '>' + esc(title) + '</' + tag + '>' + link);
      ctx.appendChild(hd);
      sec.classList.add('uaw-shs');
    });
  }

  /* ---------- Urun kartlari: Sofra kampanya etiketi ve rozet kurali ---------- */
  function cardBadges() {
    $$('.sofra-kampanya-alt').forEach(function (k) {
      var item = k.closest('.ItemOrj') || k.parentElement; if (!item) return;
      var p = k.closest('.productItem') || $('.productItem', item); if (!p) return;
      var row = $('.productYeInUcFi', p);
      if (!row) { row = el('div', 'productYeInUcFi uaw-x'); p.appendChild(row); }
      if (k.parentNode !== row) move(k, row);
      var t = txt(k);
      if (/^sepette\s/i.test(t) && t !== t.replace(/^sepette\s+(.*)$/i, function (_, r) { return 'Sepette ' + r.toLocaleLowerCase('tr-TR'); })) setText(k, 'Sepette ' + t.replace(/^sepette\s+/i, '').toLocaleLowerCase('tr-TR'));
    });
    $$('.productItem').forEach(function (p) {
      var row = $('.productYeInUcFi', p); if (!row) return;
      var nw = $('.newIcon', row); if (nw && /yeni/i.test(txt(nw))) setText(nw, 'Yeni');
      var fr = $('.firsatIcon', row); if (fr && /f[ıi]rsat/i.test(txt(fr))) setText(fr, 'Fırsat');
      var list = [$('.discountIcon', row), $('.sofra-kampanya-alt', row), nw, fr].filter(Boolean);
      var n = 0;
      list.forEach(function (e) {
        e.classList.remove('uaw-rz-hide');
        var ok = txt(e).length > 0 && (!e.classList.contains('discountIcon') || /%\s*\d|\d\s*%/.test(txt(e)));
        e.classList.toggle('uaw-rz-off', !ok);
        if (ok) { n++; if (n > 2) e.classList.add('uaw-rz-hide'); }
      });
      /* Sigdirma: satir kalbe tasarsa once "Sepette %10", sonra ikinci rozet gizlenir */
      if (row.clientWidth > 0 && row.scrollWidth > row.clientWidth + 1) {
        var k = $('.sofra-kampanya-alt', row);
        if (k && !k.classList.contains('uaw-rz-hide')) { var sh = txt(k).replace(/\s*indirim\s*$/i, ''); if (sh !== txt(k)) setText(k, sh); }
        if (row.scrollWidth > row.clientWidth + 1) {
          var vis = list.filter(function (e) { return !e.classList.contains('uaw-rz-hide') && !e.classList.contains('uaw-rz-off'); });
          if (vis.length > 1) vis[vis.length - 1].classList.add('uaw-rz-hide');
        }
      }
    });
  }

  /* v7: dar kartlarda (sekmeli vitrin, 768 px civari) sol ustteki rozet satiri sag ustteki kalple cakisirsa rozet satiri kalbin altina iner */
  function badgeFit7() {
    $$('.productItem').forEach(function (p) {
      var row = $('.productYeInUcFi', p), f = $('.favori', p), im = $('.productImage', p);
      if (!row) return;
      row.classList.remove('uaw-rz-alt');
      if (!f || !im || p.closest('.cloned')) return;
      var rr = row.getBoundingClientRect(), fr = f.getBoundingClientRect(), ir = im.getBoundingClientRect();
      if (!rr.width || !fr.width) return;
      var kids = $$(':scope > *', row).filter(function (e) { var b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1; });
      var right = rr.left; kids.forEach(function (e) { right = Math.max(right, e.getBoundingClientRect().right); });
      var vOverlap = rr.top < fr.bottom && rr.bottom > fr.top;
      if (vOverlap && right > fr.left - 3) {
        row.classList.add('uaw-rz-alt');
        row.style.setProperty('--uaw-rz-top', Math.round(fr.bottom - ir.top + 4) + 'px');
      }
    });
  }

  function eqGrid() {
    if (page !== 'home') return;
    $$('.anasayfa_urun_slider .owl-carousel').forEach(function (oc) {
      if (oc.classList.contains('uaw-grid')) return;
      var its = $$('.owl-item:not(.cloned)', oc); if (its.length < 2 || its.length > 12) return;
      var ws = its.map(function (i) { return Math.round(i.getBoundingClientRect().width); });
      if (Math.max.apply(null, ws) - Math.min.apply(null, ws) > 2) oc.classList.add('uaw-grid');
    });
  }

  /* ---------- Kategori ve arama ---------- */
  var SORT_TXT = [[/artan/i, 'Fiyat artan'], [/azalan/i, 'Fiyat azalan'], [/A\s*>\s*Z/i, 'Ada göre (A-Z)'], [/Z\s*<\s*A/i, 'Ada göre (Z-A)'], [/stokta/i, 'Yalnızca stoktakiler']];
  function listHead() {
    if (page !== 'category' && page !== 'search') return;
    var ct = $('.categoryTitle'); if (!ct) return;
    var cnt = null, ce = $('#divSayfalamaUst .FiltrelemeUrunAdet span') || $('.FiltrelemeUrunAdet span');
    var m = /(\d[\d.]*)/.exec(txt(ce)); if (m) cnt = parseInt(m[1].replace(/\./g, ''), 10);
    var title = '';
    if (page === 'search') {
      var q = ''; try { q = new URLSearchParams(location.search).get('kelime') || ''; } catch (e) {}
      title = q ? '"' + q + '" için sonuçlar' : 'Arama sonuçları';
    } else {
      var crumbs = $$('.breadcrumb li', ct);
      title = crumbs.length ? txt(crumbs[crumbs.length - 1]).replace(/[>\s]+$/, '') : txt($('h1', ct));
    }
    var lh = $('#uaw-lh');
    if (!lh) {
      lh = el('div', 'uaw-x'); lh.id = 'uaw-lh';
      lh.innerHTML = '<div><h1></h1><p></p></div><div class="uaw-sortw"><button type="button" class="uaw-sortbtn" aria-haspopup="listbox" aria-expanded="false">' + ICO.sort + '<span>Sıralama:</span><b>Önerilen</b>' + ICO.down + '</button></div>';
      var tt = $('.categoryTitleText', ct);
      ct.insertBefore(lh, tt ? tt.nextSibling : ct.firstChild);
      var btn = $('.uaw-sortbtn', lh);
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var ul = $('.sortingContent'); if (!ul) return;
        var on = !ul.classList.contains('uaw-open');
        ul.classList.toggle('uaw-open', on);
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
        if (on) { var r = btn.getBoundingClientRect(); ul.style.setProperty('top', (r.bottom + 8) + 'px', 'important'); ul.style.setProperty('left', Math.max(8, r.right - 240) + 'px', 'important'); }
      });
      D.addEventListener('click', function (e) {
        var ul = $('.sortingContent.uaw-open'); if (!ul) return;
        if (e.target.closest && e.target.closest('.uaw-sortbtn')) return;
        ul.classList.remove('uaw-open'); btn.setAttribute('aria-expanded', 'false');
      });
      window.addEventListener('scroll', function () { var ul = $('.sortingContent.uaw-open'); if (ul) { ul.classList.remove('uaw-open'); btn.setAttribute('aria-expanded', 'false'); } }, { passive: true });
    }
    var h1 = $('h1', lh); if (h1.textContent !== title) h1.textContent = title;
    var p = $('p', lh), pt = cnt != null ? cnt.toLocaleString('tr-TR') + ' ürün' : '';
    if (p.textContent !== pt) p.textContent = pt;
    var sel = 'Önerilen';
    $$('.sortingContent li.sortingButton').forEach(function (li) {
      var sp = $('span', li) || $('a', li); var t = txt(sp);
      SORT_TXT.forEach(function (x) { if (x[0].test(t) && t !== x[1]) setText(sp, x[1]); });
      var a = $('a', li);
      var act = /activ|select|secili/i.test(li.className + ' ' + (a ? a.className : ''));
      li.classList.toggle('uaw-sel', act);
      if (act && !/stokta/i.test(txt(sp))) sel = txt(sp);
    });
    var b = $('.uaw-sortbtn b', lh); if (b && b.textContent !== sel) b.textContent = sel;
    var kp = $('.div-kargo .panel-title'); if (kp && !$('.uaw-ft', kp)) kp.appendChild(el('span', 'uaw-x uaw-ft', ''));
  }

  /* ---------- Urun sayfasi ---------- */
  function product() {
    if (page !== 'product') return;
    var rd = $('.RightDetail'); if (!rd) return;
    var pl = $('.PriceList', rd);
    if (pl && !$('.uaw-offer', pl)) pl.appendChild(el('div', 'uaw-offer uaw-x', '<div class="uaw-tak uaw-x">' + ICO.box + '<span>1.000 TL ve üzeri kargo ücretsiz!</span></div><div class="uaw-tak uaw-x">' + ICO.card + '<span>Kredi kartına 9 taksit fırsatı</span></div>'));
    var add = $('.Addtobasket', rd);
    var inStock = add && add.offsetParent !== null && !$('.UGelinceHaberVer:not([style*="none"])', rd);
    var ml = $('.MiddleList', rd);
    var st = $('.uaw-stock', rd);
    if (inStock && !st && ml) ml.parentNode.insertBefore(el('div', 'uaw-stock uaw-x', '<b>Stokta</b><span>Kadıköy deposundan gönderilir</span>'), ml);
    if (!inStock && st) st.remove();
    if (add && /sepete ekle/i.test(add.value || '') && add.value !== 'Sepete ekle') setAttr(add, 'value', 'Sepete ekle');
    if (ml && !$('.uaw-dcard', rd)) {
      var dc = el('div', 'uaw-dcard uaw-x',
        '<div class="uaw-drow"><span class="uaw-ti">' + ICO.truck + '</span><span><b>Aynı gün kargo</b><small>Kadıköy deposundan gönderilir</small></span></div>' +
        '<div class="uaw-drow"><span class="uaw-ti">' + ICO.box + '</span><span><b>1.000 TL üzeri kargo bedava</b><small>Sepet tutarı 1.000 TL ve üzerindeyse kargo ücretsiz</small></span></div>' +
        '<div class="uaw-drow"><span class="uaw-ti">' + ICO.ret + '</span><span><b>14 gün içinde kolay iade</b><small><a href="/iade-degisim-kosullari" style="color:inherit">İade ve değişim koşulları</a></small></span></div>' +
        '<div class="uaw-drow"><span class="uaw-ti">' + ICO.lock + '</span><span><b>Güvenli ödeme</b><small>PayTR altyapısı</small></span></div>');
      ml.parentNode.insertBefore(dc, ml.nextSibling);
    }
    var wa = $('.UD_Share li.whts a', rd);
    if (wa && !$('.uaw-wat', wa)) wa.appendChild(el('span', 'uaw-wat uaw-x', 'WhatsApp ile sor'));
    var tabs = { liTabOzellikler: 'Ürün açıklaması', liTabOdemeSecenekleri: 'Taksit seçenekleri', liTabUrunOnerileri: 'Ürün önerileri' };
    Object.keys(tabs).forEach(function (id) { var a = $('#' + id + ' > a'); if (a && !a.children.length) setText(a, tabs[id]); });
  }

  /* ---------- Bulten ve footer ---------- */
  function footer() {
    var f = $('#footer'); if (!f) return;
    if (!$('#uaw-nl')) {
      var nl = el('section', 'uaw-x'); nl.id = 'uaw-nl';
      nl.innerHTML = '<div class="uaw-wrap"><div class="uaw-nlt"><h2>İndirimleri ilk sen duy</h2><p>Yeni indirimler ve stoğa yeniden giren ürünler e-posta ile gelsin.</p></div><div class="uaw-nlf"></div></div>';
      f.parentNode.insertBefore(nl, f);
    }
    var news = $('#divNewsLetter'), slot = $('#uaw-nl .uaw-nlf');
    if (news && slot && news.parentNode !== slot) move(news, slot);
    var mi = $('#txtbxNewsletterMail'); if (mi) setAttr(mi, 'placeholder', 'E-posta adresin');
    var mb = $('#btnMailKaydet'); if (mb) setText(mb, 'Abone ol');
    var ul = $('.FooterMiddle .blink > ul', f);
    if (ul && !$('.uaw-fcats', ul)) {
      var lis = $$(':scope > li', ul);
      lis.forEach(function (li) {
        var sp = $(':scope > span', li); var t = txt(sp);
        if (/POP[ÜU]LER/i.test(t) || /lego/i.test(txt(li))) li.classList.add('uaw-hid');
        else if (/ALI[ŞS]VER/i.test(t)) setText(sp, 'Alışveriş');
        else if (/KURUMSAL/i.test(t)) setText(sp, 'Kurumsal');
        else if (/B[ÜU]LTEN/i.test(t)) {
          setText(sp, 'Bize ulaşın');
          var eb = $('.ebultenDiv', li);
          if (eb && !$('.uaw-fct', li)) eb.parentNode.insertBefore(el('div', 'uaw-fct uaw-x', 'WhatsApp destek<br><a href="https://wa.me/' + WA_NUM + '" target="_blank" rel="noopener">' + WA_TXT + '</a><br><br>Aynı gün kargo<br>Kadıköy deposundan'), eb);
        }
      });
      var cats = el('li', 'uaw-fcats uaw-x', '<span>Kategoriler</span><ul>' + CATS.map(function (c) { return '<li><a href="' + c.u + '">' + esc(c.t) + '</a></li>'; }).join('') + '<li><a href="' + FIRSAT + '">Fırsat Ürünler</a></li></ul>');
      ul.insertBefore(cats, ul.firstChild);
    }
    var tc = $('.FooterMiddle .ticiContainer', f);
    if (tc && !$('.uaw-fcol0', tc)) {
      var ins = $('.socialDiv a[href*="instagram"]', f);
      var c0 = el('div', 'uaw-fcol0 uaw-x', '<a class="uaw-flogo" href="/"><img alt="ucuzunabak.com" src="' + LOGO_SRC + '"></a>' +
        '<div>Mutfak, sofra, oyuncak, anne bebek ve kozmetik ürünleri.</div><div>2019\'dan beri Kadıköy deposundan gönderim.</div>' +
        (ins ? '<a class="uaw-fins" href="' + esc(ins.getAttribute('href')) + '" target="_blank" rel="noopener">Instagram</a>' : ''));
      tc.insertBefore(c0, tc.firstChild);
    }
    var fb = $('.FooterBottom .ticiContainer', f);
    if (fb && !$('.uaw-fcopy', fb)) fb.insertBefore(el('div', 'uaw-fcopy uaw-x', '© ' + new Date().getFullYear() + ' ucuzunabak.com. Tarabya E-ticaret A.Ş.'), fb.firstChild);
  }

  /* ---------- 404 (Ticimax statik hata sayfasi; canlida yukleyici bu sayfaya ulasmiyor) ---------- */
  function notFound() {
    if (page !== 'nf' || $('#uaw-nf')) return;
    var box = el('div', 'uaw-x'); box.id = 'uaw-nf';
    box.innerHTML = '<div id="uaw-band"><div class="uaw-wrap"><div class="uaw-bl">' + ICO.truckw + '<span>Aynı gün kargo ve 14 gün kolay iade</span></div><div class="uaw-br"><a href="/bize-ulasin">Yardım</a></div></div></div>' +
      '<div class="uaw-wrap uaw-nfh"><a href="/"><img alt="ucuzunabak.com" src="' + LOGO_SRC + '"></a><form role="search" class="uaw-nfq"><input type="search" placeholder="Ürün, kategori veya marka ara" aria-label="Ara"></form></div>' +
      '<div class="uaw-wrap"><div class="uaw-nfm"><div class="uaw-nfc">404</div><h1>Bu sayfa burada yok</h1><p>Adres değişmiş ya da sayfa kaldırılmış olabilir. Aradığını aşağıdan arayabilir ya da kategorilere göz atabilirsin.</p>' +
      '<form role="search" class="uaw-nfs uaw-nfq"><input type="search" placeholder="Ne aramıştın?" aria-label="Ara"></form>' +
      '<a class="uaw-nfhome" href="/">' + ICO.homeb + 'Ana sayfaya dön</a></div>' +
      '<div class="uaw-sh"><h2>Kategoriler</h2></div><div class="uaw-cats">' + catsHtml() + '</div></div>' +
      '<footer class="uaw-nff"><div class="uaw-wrap"><span>© ' + new Date().getFullYear() + ' ucuzunabak.com</span><span>WhatsApp destek: <a href="https://wa.me/' + WA_NUM + '" target="_blank" rel="noopener">' + WA_TXT + '</a></span></div></footer>';
    D.body.insertBefore(box, D.body.firstChild);
    $$('.uaw-nfq', box).forEach(function (fm) {
      fm.addEventListener('submit', function (e) { e.preventDefault(); var v = $('input', fm).value.trim(); if (v.length > 1) location.href = searchUrl(v); });
    });
  }

  /* ---------- v2: slider. '-mobil-' gecen slaytlar masaustunde gorunmez ---------- */
  function slideMob(a) {
    var im = a.querySelector('img'); if (!im) return false;
    var t = [im.getAttribute('src'), im.getAttribute('data-src'), im.getAttribute('data-original'), im.getAttribute('alt'), a.getAttribute('title')].join(' ').toLowerCase();
    return t.indexOf('-mobil-') > -1;
  }
  function slider2() {
    var sec = $('#sliderblok_0'); if (!sec) return;
    var box = $('.owl-carousel', sec); if (!box) return;
    var jq = window.jQuery, loaded = box.classList.contains('owl-loaded');
    var links = loaded ? $$('.owl-item:not(.cloned) a.blokResimLink', box) : $$('a.blokResimLink', box);
    var drop = links.filter(slideMob);
    if (drop.length) {
      if (loaded && jq) {
        var all = $$('.owl-item:not(.cloned)', box);
        for (var i = all.length - 1; i >= 0; i--) { if (slideMob(all[i].querySelector('a.blokResimLink') || all[i])) { try { jq(box).trigger('remove.owl.carousel', [i]); } catch (e) {} } }
        try { jq(box).trigger('refresh.owl.carousel'); } catch (e) {}
        $$('.owl-item:not(.cloned)', box).forEach(function (it) { if (slideMob(it.querySelector('a.blokResimLink') || it)) it.style.display = 'none'; });
      } else drop.forEach(function (a) { var it = a.closest('.owl-item'); (it || a).style.display = 'none'; if (!it && a.parentNode) a.parentNode.removeChild(a); });
    }
    var left = (loaded ? $$('.owl-item:not(.cloned) a.blokResimLink', box) : $$('a.blokResimLink', box)).filter(function (a) { return !slideMob(a); });
    sec.classList.toggle('uaw-sl-empty', !left.length);
  }

  /* ---------- v5: slider gorselleri ekran yogunluguna gore ---------- */
  /* Ticimax gorsel adresi /cdn-cgi/image/width=N,.../ biciminde. Gorunen genislik x devicePixelRatio (100'e yuvarli, en cok 2500) istenir. Kaynak dosya daha kucukse CDN kaynak boyutunu verir, buyutme yapmaz. */
  function hiresWant() {
    var sec = $('#sliderblok_0'); if (!sec) return 0;
    var dpr = window.devicePixelRatio || 1;
    var im = $('.owl-item:not(.cloned) img', sec) || $('img', sec); var w = 0;
    if (im) w = im.getBoundingClientRect().width;
    var oc = $('.owl-carousel', sec) || $('.ticiContainer', sec); var ow = oc ? oc.getBoundingClientRect().width : 0;
    /* katman stilleri uygulanmadan once gorsel 1240 px genis olabilir, kapsayici genisligi ust sinirdir */
    if (w && ow) w = Math.min(w, ow);
    if (!w) w = ow;
    if (!w) w = Math.min(sec.getBoundingClientRect().width || window.innerWidth, 1250);
    return Math.min(2500, Math.ceil(w * dpr / 100) * 100);
  }
  function hiresUrl(u) {
    if (!u || u.indexOf('/cdn-cgi/image/') < 0 || u.indexOf('/uploads/sayfatasarim/') < 0) return u;
    var want = hiresWant(); if (!want) return u;
    var m = /\/cdn-cgi\/image\/([^/]*)\//.exec(u); if (!m) return u;
    var cur = /(?:^|,)width=(\d+)/.exec(m[1]); var cw = cur ? parseInt(cur[1], 10) : 0;
    if (cw >= want) return u;
    var opts = cur ? m[1].replace(/(^|,)width=\d+/, '$1width=' + want) : 'width=' + want + ',' + m[1];
    return u.replace(m[0], '/cdn-cgi/image/' + opts + '/');
  }
  /* v6: tema betigi (jQuery attr) slider gorselinin src ve data-src degerini gorunen genislige gore yeniden yazar (width=1200) ve katmanin degerini geri alir.
     Bu yuzden slider icindeki img ogelerinde src ve data-src yazmalari yakalanir, yazilan adres istenen genislige cikarilir. */
  var hiresHooked = false;
  function hiresHook() {
    if (hiresHooked) return; hiresHooked = true;
    var SA = Element.prototype.setAttribute;
    function inSlider(e) { try { return e.tagName === 'IMG' && !!e.closest('#sliderblok_0'); } catch (x) { return false; } }
    Element.prototype.setAttribute = function (n, v) {
      if ((n === 'src' || n === 'data-src') && inSlider(this)) { try { v = hiresUrl(String(v)); } catch (x) {} }
      return SA.call(this, n, v);
    };
    try {
      var d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
      if (d && d.set && d.get) Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, enumerable: d.enumerable, get: function () { return d.get.call(this); }, set: function (v) { if (inSlider(this)) { try { v = hiresUrl(String(v)); } catch (x) {} } d.set.call(this, v); } });
    } catch (x) {}
    if (window.MutationObserver) {
      var mo = new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          var e = m.target; if (!inSlider(e)) return;
          var u = e.getAttribute(m.attributeName); var n = hiresUrl(u);
          if (n !== u) SA.call(e, m.attributeName, n);
        });
      });
      var start = function () { var sec = $('#sliderblok_0'); if (sec) { mo.observe(sec, { attributes: true, subtree: true, attributeFilter: ['src', 'data-src'] }); return true; } return false; };
      if (!start()) D.addEventListener('DOMContentLoaded', start);
    }
  }
  function hiresSlides() {
    var sec = $('#sliderblok_0'); if (!sec) return;
    hiresHook();
    var SA = Element.prototype.setAttribute;
    $$('img', sec).forEach(function (im) {
      ['src', 'data-src'].forEach(function (a) {
        var u = im.getAttribute(a); if (!u) return;
        var n = hiresUrl(u); if (n !== u) SA.call(im, a, n);
      });
    });
  }

  /* ---------- v5: iade sayfasi okunur sutun ---------- */
  function iade() {
    if (!D.body.classList.contains('uaw-iade')) return;
    var ctx = $('#mainHolder_divDesign .html-context'); if (!ctx || ctx.getAttribute('data-uaw5')) return;
    ctx.setAttribute('data-uaw5', '1');
    var first = true;
    $$('p', ctx).forEach(function (p) {
      var t = (p.textContent || '').replace(/[\s\u00a0]+/g, ' ').trim();
      if (!t && !$('img,a,iframe', p)) { p.classList.add('uaw-hid'); return; }
      var st = $('strong,b', p);
      if (st && t.length < 140 && (st.textContent || '').replace(/[\s\u00a0]+/g, ' ').trim() === t) { p.classList.add('uaw-ih'); if (first) p.classList.add('uaw-ih1st'); }
      first = false;
    });
    var h = el('h1', 'uaw-x', 'İade ve değişim koşulları'); h.id = 'uaw-ih1';
    ctx.insertBefore(h, ctx.firstChild);
  }

  /* ---------- v5: bos liste (filtreli kategori, bos kategori, sonucsuz arama) ---------- */
  function filtInfo() {
    var out = { chips: [], clear: location.pathname };
    var sp; try { sp = new URLSearchParams(location.search); } catch (e) { return out; }
    var SKIP = { nc: 1, sayfa: 1, agendtest: 1, kelime: 1, siralama: 1, sirala: 1, utm_source: 1, utm_medium: 1, utm_campaign: 1, gclid: 1, fbclid: 1 };
    var keep = new URLSearchParams(); sp.forEach(function (v, k) { if (SKIP[k] && k !== 'sayfa' && k !== 'nc') keep.append(k, v); });
    var kq = keep.toString(); out.clear = location.pathname + (kq ? '?' + kq : '');
    var without = function (keys) { var q = new URLSearchParams(location.search); keys.forEach(function (k) { q.delete(k); }); q.delete('sayfa'); q.delete('nc'); var t = q.toString(); return location.pathname + (t ? '?' + t : ''); };
    var fmt = function (n) { var x = parseFloat(String(n).replace(',', '.')); return isNaN(x) ? String(n) : Math.round(x).toLocaleString('tr-TR'); };
    if (sp.get('indirimli') === '1') out.chips.push(['İndirimli ürünler', without(['indirimli'])]);
    var mn = sp.get('min'), mx = sp.get('max');
    if (mn || mx) out.chips.push([mn && mx ? fmt(mn) + '-' + fmt(mx) + ' TL' : mx ? fmt(mx) + ' TL altı' : fmt(mn) + ' TL üstü', without(['min', 'max'])]);
    var mk = sp.get('marka');
    if (mk) {
      var names = mk.split(',').map(function (id) {
        var e = $('li[data-type="marka"][data-value="' + id + '"]') || $('[data-type="marka"][data-value="' + id + '"]');
        return e ? (e.getAttribute('title') || txt(e)).replace(/\(\d+\)\s*$/, '').trim() : '';
      }).filter(Boolean);
      var uniq = names.filter(function (n, i) { return names.indexOf(n) === i; });
      out.chips.push([uniq.length ? uniq.join(', ') : 'Marka', without(['marka']), mk]);
    }
    var other = []; sp.forEach(function (v, k) { if (!SKIP[k] && ['indirimli', 'min', 'max', 'marka'].indexOf(k) < 0 && other.indexOf(k) < 0) other.push(k); });
    if (other.length) out.chips.push(['Diğer filtreler', without(other)]);
    return out;
  }
  function emptyList() {
    if (page !== 'category' && page !== 'search') return;
    var none = $('#divUrunYok'), box = $('#uaw-empty');
    if (!none) { if (box) box.remove(); return; }
    if (box) {
      $$('.uaw-echips a[data-marka]', box).forEach(function (a) {
        var b = $('b', a); if (!b || b.textContent !== 'Marka') return;
        var n = a.getAttribute('data-marka').split(',').map(function (id) { var e = $('li[data-type="marka"][data-value="' + id + '"]'); return e ? (e.getAttribute('title') || txt(e)).trim() : ''; }).filter(Boolean);
        if (n.length) b.textContent = n.filter(function (x, i) { return n.indexOf(x) === i; }).join(', ');
      });
      return;
    }
    var cur = curCat(), name = '';
    if (cur) { name = cur.t; (cur.sub || []).forEach(function (x) { if (P === x[1]) name = x[0]; }); }
    var h;
    if (page === 'search') {
      var q = ''; try { q = new URLSearchParams(location.search).get('kelime') || ''; } catch (e) {}
      h = '<small>Arama</small><h1>' + (q ? '"' + esc(q) + '" için sonuç bulamadık' : 'Sonuç bulamadık') + '</h1><p>Yazımı kontrol edebilir ya da daha kısa bir kelimeyle yeniden arayabilirsin.</p>';
    } else {
      var fi = filtInfo();
      if (fi.chips.length) {
        h = (name ? '<small>' + esc(name) + '</small>' : '') + '<h1>Bu filtrelerle ürün bulunamadı</h1><p>Seçtiğin filtrelere uyan ürün yok. Bir filtreyi kaldırabilir ya da tüm filtreleri temizleyebilirsin.</p>' +
          '<div class="uaw-echips">' + fi.chips.map(function (c) { return '<a href="' + esc(c[1]) + '"' + (c[2] ? ' data-marka="' + esc(c[2]) + '"' : '') + ' aria-label="' + esc(c[0]) + ' filtresini kaldır"><b>' + esc(c[0]) + '</b><span aria-hidden="true">×</span></a>'; }).join('') + '</div>' +
          '<div class="uaw-ebtns"><a class="uaw-ebtn" href="' + esc(fi.clear) + '">Filtreleri temizle</a><a class="uaw-ebtn2" href="' + FIRSAT + '">Fırsat ürünlerine göz at</a></div>';
      } else {
        h = (name ? '<small>' + esc(name) + '</small>' : '') + '<h1>Bu kategoride şu an ürün yok</h1><p>Yeni ürünler eklenince burada görünecek. Bu arada diğer kategorilere göz atabilirsin.</p>';
      }
    }
    h += '<div class="uaw-ecats">' + CATS.map(function (c) { return '<a href="' + c.u + '">' + esc(c.t) + '</a>'; }).join('') + '<a href="' + FIRSAT + '">Fırsat Ürünler</a></div>';
    box = el('div', 'uaw-x', '<span class="uaw-eico">' + ICO.box + '</span>' + h); box.id = 'uaw-empty';
    none.parentNode.insertBefore(box, none);
    none.classList.add('uaw-hid');
  }

  /* ---------- v8: QA V6 urun breadcrumb ---------- */
  /* Son halka urun adi olur ve tiklanamaz metne cevrilir (aria-current="page"). Ara halkalar temanin kendi breadcrumb'idir.
     Tema breadcrumb'i yoksa ya da urun adi eksikse sayfadaki productDetailModel (productName, breadCrumb) kullanilir, uydurma halka eklenmez. */
  function normPath8(u) { try { return decodeURIComponent(new URL(u, location.href).pathname).replace(/\/+$/, '').toLowerCase(); } catch (e) { return String(u || ''); } }
  function crumb8() {
    if (page !== 'product') return;
    var ul = $('.breadcrumb');
    var m = window.productDetailModel || null;
    var here = normPath8(location.pathname);
    var name = (m && m.productName ? String(m.productName) : '').replace(/\s+/g, ' ').trim() || txt($('.ProductName h1') || $('h1'));
    if (!ul) {
      if (!m || !m.breadCrumb || $('.uaw-bc8')) return;
      var host = $('.categoryTitle') || $('#ProductDetailMain'); if (!host) return;
      ul = el('ul', 'breadcrumb uaw-bc8');
      var its = [{ t: 'Anasayfa', u: '/' }].concat(m.breadCrumb.slice().reverse().map(function (c) { return { t: String(c.tanim || '').trim(), u: c.urlKod || null }; }).filter(function (x) { return x.t; }));
      ul.innerHTML = its.map(function (x) { return '<li><a href="' + esc(x.u || '/') + '"><span>' + esc(x.t) + '</span></a></li>'; }).join('');
      host.parentNode.insertBefore(ul, $('.categoryTitle') ? host.nextSibling : host);
    }
    var lis = $$(':scope > li', ul); if (!lis.length && !name) return;
    var last = lis[lis.length - 1];
    var la = last ? $('a', last) : null;
    var lt = last ? txt($('span', last) || last) : '';
    var lastIsProduct = !!last && ((la && normPath8(la.getAttribute('href')) === here) || (name && lt === name));
    if (!lastIsProduct && name) {
      last = el('li', 'uaw-bc8-add'); ul.appendChild(last); lastIsProduct = true; lt = '';
    }
    if (!last) return;
    if (name && lt !== name && (last.classList.contains('uaw-bc8-add') || !lt)) lt = name;
    var cur = $('span.uaw-bc8-cur', last);
    if (!cur) {
      cur = el('span', 'uaw-bc8-cur');
      cur.setAttribute('aria-current', 'page');
      last.innerHTML = '';
      last.appendChild(cur);
    }
    lt = lt || name;
    if (cur.textContent !== lt) cur.textContent = lt;
    if (!ul.classList.contains('uaw-bc8-on')) ul.classList.add('uaw-bc8-on');
  }

  /* ---------- Calistirma ---------- */
  var active = false, owlKick = 0;
  function step(fn) { try { fn(); } catch (e) { if (window.console) console.warn('[agend-web]', fn.name, e && e.message); } }
  function apply() {
    if (!active || !D.body) return;
    detect();
    if (page === 'skip') { off(true); return; }
    if (page === 'nf') { step(notFound); return; }
    step(band); step(headIcons); step(nav); step(slider2); step(home); step(eqGrid); step(cardBadges); step(badgeFit7); step(listHead); step(emptyList); step(product); step(crumb8); step(footer); step(hiresSlides); step(iade); step(owl5);
  }
  var pend = 0;
  function schedule() { if (pend) return; pend = 1; (window.requestAnimationFrame || setTimeout)(function () { pend = 0; if (active) { obs && obs.disconnect(); apply(); watch(); } }); }
  var obs = null;
  function watch() {
    if (!window.MutationObserver || !D.body) return;
    if (!obs) obs = new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var t = ms[i].target;
        if (t && t.closest && t.closest('.uaw-x')) continue;
        if (ms[i].addedNodes.length) { schedule(); return; }
      }
    });
    obs.observe(D.body, { childList: true, subtree: true });
  }
  /* v5: urun kaydiricilari dar ekranda tek buyuk karta dusmez. Tema 768-1040 arasinda 1 kart veriyordu. Kart sayisi: 3 (768-899), 4 (900-1023), 5 (1024-1279), 6 (1280 ve ustu). Owl bazi bloklarda ekrana girince kurulur, bu yuzden her apply'da yeni kurulanlar duzeltilir. */
  function owl5(noRefresh) {
    var jq = window.jQuery; if (!jq) return;
    $$('.owl-carousel.owl-loaded').forEach(function (oc) {
      if (oc.__uaw5 || oc.closest('#sliderblok_0') || !oc.querySelector('.productItem')) return;
      var d = jq(oc).data('owl.carousel'); if (!d) return;
      var o = d.options || {}, r = o.responsive || {}, n = {};
      Object.keys(r).forEach(function (k) { if (+k < 768) n[k] = r[k]; });
      [[768, 3], [900, 4], [1024, 5], [1280, 6]].forEach(function (x) { n[x[0]] = { items: x[1], center: false, stagePadding: 0 }; });
      o.responsive = n; oc.__uaw5 = 1;
      if (!noRefresh) { try { jq(oc).trigger('refresh.owl.carousel'); } catch (e) {} }
    });
  }
  function kickOwl(reset) {
    /* owl, olcusunu katman stilinden once aldiysa yeniden hesaplasin. reset: ilk urune hizala (yalniz ilk saniyelerde) */
    clearTimeout(owlKick);
    owlKick = setTimeout(function () {
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      try { if (window.jQuery) { var $o = window.jQuery('.owl-carousel.owl-loaded');
        /* vitrinlerde yan kesik kart (stagePadding) Figma'daki duz izgaraya uymaz */
        $o.each(function () { if (!this.closest('.anasayfa_urun_slider')) return; var d = window.jQuery(this).data('owl.carousel'); if (!d || this.closest('#sliderblok_0')) return; var o = d.options || {}; if (o.stagePadding) { o.stagePadding = 0; Object.keys(o.responsive || {}).forEach(function (k) { if (o.responsive[k] && o.responsive[k].stagePadding) o.responsive[k].stagePadding = 0; }); } });
        owl5(true);
        $o.trigger('refresh.owl.carousel'); if (reset) $o.each(function () { if (!this.__uawUser) window.jQuery(this).trigger('to.owl.carousel', [0, 0, true]); }); } } catch (e) {}
    }, 60);
  }
  function on() {
    if (active || H.classList.contains('agend-test')) return;
    active = true;
    addStyle();
    H.classList.add('agend-web');
    if (!window.__uawC) window.__uawC = performance.now();
    if (D.body) { apply(); watch(); }
    kickOwl();
  }
  function off(skip) {
    if (!active && !skip) return;
    active = false;
    if (obs) obs.disconnect();
    H.classList.remove('agend-web', 'uaw-nf');
    restore();
    kickOwl();
  }
  if (MQ.matches) on();
  /* v5: 768 px altina inince off() ile eski header'a donulmez. Ortu CSS ile aninda gelir, yeniden boyutlandirma bitince sayfa yeniden yuklenir (yukleyici o genislikte mobil katmani acar). Geri genisletilirse yukleme iptal olur. */
  var swT = 0;
  function swapLater() { clearTimeout(swT); swT = setTimeout(function () { if (!MQ.matches && active) { window.__uawSwapReload = 1; location.reload(); } }, 600); }
  var onChange = function (e) { if (e.matches) { clearTimeout(swT); on(); } else if (active) swapLater(); };
  window.addEventListener('resize', function () { if (active && !MQ.matches) swapLater(); });
  if (MQ.addEventListener) MQ.addEventListener('change', onChange); else if (MQ.addListener) MQ.addListener(onChange);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { if (active) { apply(); kickOwl(); } });
  window.addEventListener('load', function () { if (active) { apply(); kickOwl(); setTimeout(function () { if (active) { apply(); kickOwl(true); } }, 1500); setTimeout(function () { if (active) kickOwl(true); }, 3500); } });
  D.addEventListener('pointerdown', function (e) { var oc = e.target && e.target.closest && e.target.closest('.owl-carousel'); if (oc) oc.__uawUser = 1; }, true);

  /* ---------- v30/v7: kart kalbi tiklaninca urun sayfasina gitmez ---------- */
  /* Tiklama kalbin kendisine ya da 44 px alanina gelirse olay kart baglantisina ve ust ogelere ulasmaz.
     Temanin kendi favori islemi (satir ici onclick productFavoritesProcess) calismaya devam eder, misafirde temanin giris yonlendirmesi degismez. */
  (function () {
    function heartOf(t) { return t && t.closest ? t.closest('.productItem .favori') : null; }
    function guard(e) {
      var f = heartOf(e.target); if (!f) return;
      if (e.target.closest && e.target.closest('a[href]') && !e.target.closest('.favori a')) return;
      e.stopPropagation();
      var a = f.querySelector('a');
      if (e.type === 'click') {
        if (a && e.target !== a && !a.contains(e.target)) { e.preventDefault(); if (!f.__uaFwd) { f.__uaFwd = 1; try { a.click(); } finally { f.__uaFwd = 0; } } }
        else if (a && (!a.getAttribute('href') || /^javascript:/i.test(a.getAttribute('href')))) e.preventDefault();
      }
    }
    ['click', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'pointerdown', 'pointerup'].forEach(function (t) { D.addEventListener(t, guard, false); });
  })();
  /* ---------- v8: kart ad kutusunun tamami urune gider ---------- */
  /* Ad kutusunun (.productName) baglanti disinda kalan bos kismina tiklaninca kartin urun baglantisi tiklanir. Kalp ve diger dugmeler etkilenmez. */
  (function () {
    D.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      var n = t.closest('.productItem .productName'); if (!n || t.closest('a,button,input,select,label')) return;
      var a = n.querySelector('a[href]'); if (!a || a.contains(t)) return;
      if (n.__uaFwd8) return;
      n.__uaFwd8 = 1; try { a.click(); } finally { n.__uaFwd8 = 0; }
    }, false);
  })();
})();
