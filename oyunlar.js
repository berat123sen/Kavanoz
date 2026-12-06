/* Kavanoz oyun listesi. Yeni oyun: oyunlar/<id>/index.html klasörünü ekle, buraya bir kayıt yaz.
   İlk kayıt rafın baş köşesine konur. */
window.OYUNLAR = [
  {
    id: 'kement',
    ad: 'Kement',
    tur: 'Refleks · hayatta kalma',
    ozet: 'Sen bir ateşböceğisin, arkanda ışıktan bir iz var. İzinle düğüm at; düğümün içinde kalan her şey yok olur.',
    cihaz: 'Bilgisayar ve telefon',
    kapak: '#c32f3c',
    isik: '#ffe066',
    motif: 'bocek',
    nasil: [
      ['Uç', 'Işık, fareni ya da parmağını takip eder. Arkanda belli uzunlukta bir iz kalır.'],
      ['Düğüm at', 'İzini kendi üstünden geçirip halka yap. Halkanın içindeki düşmanlar yok olur.'],
      ['Toplu avla', 'Tek halkada ne kadar çok düşman, o kadar katlanan skor. Gölgeler başına değerse can gider.'],
      ['Kırmızı bomba', 'O senin dostun. Halkaya al, patlayıp çevresini temizlesin.'],
      ['Şekil büyüleri', 'Çember skoru 1,5 ile çarpar, üçgen patlar, kare çevresini dondurur, ince uzun halka ekranı biçer.']
    ],
    kontroller: [
      ['Fare', 'Işık imleci takip eder'],
      ['Dokunmatik', 'Parmağını ekranın herhangi bir yerinde kaydır'],
      ['W A S D / oklar', 'Klavyeyle uç'],
      ['P', 'Duraklat']
    ],
    notlar: [['4 Aralık 2026', 'Kement kavanoza kondu. İlk oyun.']]
  }
];
