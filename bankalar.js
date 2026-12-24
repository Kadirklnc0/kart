// Banka listesi, logolar ve IBAN linki biçimi. Hem IBAN sayfası (index.html) hem panel (panel.html) kullanır.
//
// Link biçimleri (dağıtılmış kartlar bunlara bakıyor, ikisi de çalışmaya devam etmeli):
//   tek hesap    ?i=TR…&a=Ad&b=Banka      b: isteğe bağlı; banka anahtarı ya da eski kartlardaki serbest yazı
//   çok hesap    ?k=<hesap>-<hesap>&a=Ad  <hesap>: IBAN'ın 24 rakamı 36'lık tabanda 16 karakter (karta sığsın diye),
//                                         TR dışı IBAN'lar olduğu gibi (büyük harf); sonuna .banka eklenebilir.
//                                         Adlar farklıysa a=Ad1*Ad2*Ad3; boş ad ilkiyle aynı demek
(function(){
  "use strict";
  // [anahtar, ad, TR IBAN'daki banka kodu, renk, logo dosyası, logo en/boy oranı, yazıda aranan parçalar, tamamı buysa eşleşen kısa yazımlar]
  // Kodlar: TCMB FAST katılımcı listesi. Logoların kaynağı: logolar/KAYNAK.md
  var HAM=[
    ['ziraat','Ziraat Bankası','00010','#e30613','ziraat.svg',5.41,'ziraat','tczb'],
    ['isbank','İş Bankası','00064','#1a4fa0','isbank.svg',3.19,'isbankasi,isbank,turkiyeis','is'],
    ['garanti','Garanti BBVA','00062','#13a04a','garanti.svg',5.65,'garanti,bbva',''],
    ['yapikredi','Yapı Kredi','00067','#004990','yapikredi.svg',5.72,'yapikredi,yapivekredi','ykb'],
    ['akbank','Akbank','00046','#e2000f','akbank.svg',8.93,'akbank',''],
    ['vakifbank','VakıfBank','00015','#f5a800','vakifbank.svg',8.28,'vakifbank,vakiflarbankasi,vakifbankasi,turkiyevakiflar','vakif,vakiflar'],
    ['halkbank','Halkbank','00012','#0061a8','halkbank.svg',5.16,'halkbank','halk'],
    ['qnb','QNB','00111','#8a1c5c','qnb.svg',3.43,'qnb,finansbank',''],
    ['denizbank','DenizBank','00134','#0058a6','denizbank.svg',5.72,'denizbank','deniz'],
    ['teb','TEB','00032','#00945e','teb.svg',2.17,'turkekonomi,turkiyeekonomi,tebbank','teb,cepteteb'],
    ['kuveytturk','Kuveyt Türk','00205','#0a9b72','kuveytturk.svg',5.54,'kuveyt',''],
    ['enpara','Enpara','00157','#a445a8','enpara.svg',2.82,'enpara',''],
    ['ing','ING','00099','#ff6200','ing.svg',4.02,'ingbank','ing'],
    ['turkiyefinans','Türkiye Finans','00206','#00b5ad','turkiyefinans.svg',4.37,'turkiyefinans',''],
    ['albaraka','Albaraka Türk','00203','#f07d00','albaraka.svg',3.34,'albaraka',''],
    ['ziraatkatilim','Ziraat Katılım','00209','#e30613','ziraatkatilim.svg',5.34,'ziraatkatilim',''],
    ['vakifkatilim','Vakıf Katılım','00210','#3b3f8f','vakifkatilim.svg',4.5,'vakifkatilim',''],
    ['emlakkatilim','Emlak Katılım','00211','#d8232a','emlakkatilim.svg',5.01,'emlak',''],
    ['sekerbank','Şekerbank','00059','#00843d','sekerbank.svg',5.4,'sekerbank','seker'],
    ['fibabanka','Fibabanka','00103','#0a5bc4','fibabanka.png',5.1,'fibabank','fiba'],
    ['odeabank','Odeabank','00146','#4b5563','odeabank.svg',5.38,'odeabank','odea'],
    ['hsbc','HSBC','00123','#db0011','hsbc.svg',3.72,'hsbc',''],
    ['aktifbank','Aktif Bank','00143','#d5202a','aktifbank.svg',4.15,'aktifbank,aktifyatirim','aktif'],
    ['nkolay','N Kolay','','#0b72ff','nkolay.svg',2.97,'nkolay',''],
    ['anadolubank','Anadolubank','00135','#1479d1','anadolubank.svg',7.13,'anadolubank',''],
    ['alternatifbank','Alternatif Bank','00124','#e8862e','alternatifbank.svg',2.77,'alternatif,abank',''],
    ['burgan','Burgan Bank','00125','#0089cf','burgan.svg',2.92,'burgan',''],
    ['icbc','ICBC Turkey','00109','#c7000b','icbc.svg',3.02,'icbc',''],
    ['hayatfinans','Hayat Finans','00212','#24418e','hayatfinans.svg',2.75,'hayatfinans',''],
    ['dunyakatilim','Dünya Katılım','00214','#14357d','dunyakatilim.svg',4.71,'dunyakatilim',''],
    ['tomkatilim','TOM Katılım','00213','#0f5d4e','',0,'tomkatilim,tombank','tom'],
    ['colendi','Colendi Bank','00158','#0f5d4e','',0,'colendi',''],
    ['ziraatdinamik','Ziraat Dinamik','00160','#e30613','',0,'ziraatdinamik',''],
    ['terabank','Tera Bank','00154','#101c4d','terabank.svg',9.92,'terabank,terayatirim','tera'],
    ['misyon','Misyon Bank','00153','#0f5d4e','',0,'misyonbank,misyonyatirim','misyon'],
    ['destek','Destek Bank','00152','#0f5d4e','',0,'destekbank,destekyatirim',''],
    ['turkticaret','Türk Ticaret Bankası','00060','#0f5d4e','',0,'turkticaret',''],
    ['fups','Fups Bank','00159','#0f5d4e','',0,'fups',''],
    ['aytemiz','Aytemiz Yatırım Bankası','00161','#0f5d4e','',0,'aytemiz',''],
    ['goldenglobal','Golden Global','00150','#a51c30','goldenglobal.svg',1.65,'goldenglobal',''],
    ['freedombank','Freedom Bank','00096','#3ba63b','freedombank.svg',3.32,'freedombank,turkishbank',''],
    ['citibank','Citibank','00092','#003b70','citibank.svg',3.69,'citibank','citi'],
    ['atbank','A&T Bank','00091','#0095da','atbank.svg',3.34,'arapturk,atbank',''],
    ['ptt','PTT','00807','#f5b800','ptt.svg',3.26,'pttbank,postavetelgraf','ptt'],
    ['papara','Papara','00829','#111111','papara.svg',4.16,'papara',''],
    ['param','Param','00827','#49267f','param.svg',5.94,'turkelektronikpara','param'],
    ['paycell','Paycell','00869','#0f5d4e','',0,'paycell,turkcellodeme',''],
    ['sipay','Sipay','00838','#4f4999','sipay.svg',2.76,'sipay',''],
    ['iyzico','iyzico','00864','#1e64ff','iyzico.svg',2.84,'iyzi',''],
    ['tosla','Tosla','','#ef2f24','tosla.svg',2.63,'tosla',''],
    ['ininal','ininal','','#f7a600','ininal.svg',2.2,'ininal',''],
    ['getirfinans','Getir Finans','','#5d3ebc','getirfinans.svg',5.17,'getirfinans,getir','']
  ];
  var LISTE=HAM.map(function(h){ return {k:h[0],ad:h[1],kod:h[2],renk:h[3],logo:h[4],oran:h[5],ara:h[6].split(','),tam:h[7]?h[7].split(','):[]}; });

  var TR={'İ':'i','I':'i','ı':'i','Ş':'s','ş':'s','Ğ':'g','ğ':'g','Ü':'u','ü':'u','Ö':'o','ö':'o','Ç':'c','ç':'c'};
  function sade(s){ return String(s||'').replace(/[İIıŞşĞğÜüÖöÇç]/g,function(c){ return TR[c]; }).toLowerCase().replace(/[^a-z0-9]/g,''); }
  function anahtardan(k){ return LISTE.filter(function(b){ return b.k===k; })[0]||null; }

  // Elle yazılmış banka adından bankayı bulur. En uzun eşleşen parça kazanır: "Ziraat Katılım" Ziraat'a,
  // "ziraatbank" içindeki "atbank" A&T Bank'a gitmesin.
  function yazidan(metin){
    var n=sade(metin), en=null, boy=0; if(!n) return null;
    LISTE.forEach(function(b){
      if(b.k===n || b.tam.indexOf(n)>=0){ en=b; boy=99; return; }
      b.ara.forEach(function(p){ if(p.length>boy && n.indexOf(p)>=0){ en=b; boy=p.length; } }); });
    return en; }
  function ibandan(iban){
    if(!/^TR\d{24}$/.test(iban)) return null; var kod=iban.slice(4,9);
    return LISTE.filter(function(b){ return b.kod===kod; })[0]||null; }

  // Boşluk, nokta ve "IBAN:" gibi fazlalıkları atar
  function temiz(s){ s=String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,''); var m=s.match(/TR\d{24}/); return m?m[0]:s; }
  function grupla(iban){ return iban.match(/.{1,4}/g)||[]; }
  function gecerli(iban){
    if(!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
    if(iban.indexOf('TR')===0 && iban.length!==26) return false;
    var r=iban.slice(4)+iban.slice(0,4), k=0;
    for(var i=0;i<r.length;i++){ var c=r.charCodeAt(i), v=c>=65?String(c-55):r[i]; for(var j=0;j<v.length;j++) k=(k*10+ +v[j])%97; }
    return k===1; }

  // Taban çevirme (BigInt eski telefonlarda yok)
  function cevir(basamaklar,eski,yeni){
    var cikti=[];
    while(basamaklar.length){ var kalan=0, bolum=[];
      basamaklar.forEach(function(d){ var t=kalan*eski+d, q=Math.floor(t/yeni); kalan=t%yeni; if(bolum.length||q) bolum.push(q); });
      cikti.unshift(kalan); basamaklar=bolum; }
    return cikti; }
  function doldur(s,n){ while(s.length<n) s='0'+s; return s; }
  function sikistir(iban){ return /^TR\d{24}$/.test(iban) ? doldur(cevir(iban.slice(2).split('').map(Number),10,36).map(function(d){ return d.toString(36); }).join(''),16) : iban; }
  function ac(kod){ return /^[0-9a-z]{16}$/.test(kod) ? 'TR'+doldur(cevir(kod.split('').map(function(c){ return parseInt(c,36); }),36,10).join(''),24) : temiz(kod); }

  // Karttaki yazı bankayı gösteriyorsa o, göstermiyorsa IBAN'ın içindeki banka kodu
  function bankaBul(iban,metin){ return anahtardan(metin)||yazidan(metin)||ibandan(iban); }

  function linkOku(sorgu){
    var p=new URLSearchParams(sorgu), k=p.get('k'), ham;
    if(k) ham=k.split('-').filter(Boolean).map(function(x){ var y=x.split('.'); return {iban:ac(y[0]),metin:y[1]||''}; });
    else ham=[{iban:temiz(p.get('i')),metin:(p.get('b')||'').trim()}];
    var a=(p.get('a')||'').trim(), adlar=k?a.split('*').map(function(x){ return x.trim(); }):[a];
    ham.forEach(function(h,i){ h.ad=adlar[i]||adlar[0]; h.banka=bankaBul(h.iban,h.metin); });
    ham=ham.filter(function(h){ return h.iban; });
    // ad: hesapların ortak adı; adlar farklıysa boş
    var ortak=ham.length&&ham.every(function(h){ return h.ad===ham[0].ad; })?ham[0].ad:'';
    return {ad:ortak, hesaplar:ham}; }

  // hesaplar: [{iban, banka, ad}]  banka: anahtar ya da eski serbest yazı; IBAN'dan zaten anlaşılıyorsa linke yazılmaz
  function linkYaz(adres,hesaplar){
    var p=new URLSearchParams(), adlar=hesaplar.map(function(h){ return String(h.ad||'').replace(/\*/g,' ').trim(); });
    var ad=adlar.map(function(x,i){ return i&&x===adlar[0]?'':x; }).join('*').replace(/\*+$/,'');
    var l=hesaplar.map(function(h){ var b=yazidan(h.banka), oto=ibandan(h.iban); return {iban:h.iban, ek:b?(b===oto?'':b.k):(oto?'':h.banka||'')}; });
    if(l.length===1){ p.set('i',l[0].iban); if(ad) p.set('a',ad); if(l[0].ek) p.set('b',l[0].ek); }
    else { p.set('k',l.map(function(h){ return sikistir(h.iban)+(yazidan(h.ek)?'.'+h.ek:''); }).join('-')); if(ad) p.set('a',ad); }
    return adres+'?'+p.toString(); }

  // Geniş ve dar logolar göze aynı büyüklükte gelsin diye boyut alana göre hesaplanır
  function logo(b,alan,enFazlaEn){
    var y=Math.sqrt(alan/b.oran), x=y*b.oran; if(enFazlaEn && x>enFazlaEn){ x=enFazlaEn; y=x/b.oran; }
    return '<img class="banka-logo" src="logolar/'+b.logo+'" alt="'+b.ad.replace('&','&amp;')+'" width="'+Math.round(x)+'" height="'+Math.round(y)+'">'; }

  window.Banka={liste:LISTE, sade:sade, yazidan:yazidan, ibandan:ibandan, bul:bankaBul, temiz:temiz, grupla:grupla, gecerli:gecerli,
    linkOku:linkOku, linkYaz:linkYaz, logo:logo};

  // Logo yüklenemezse yerine banka adı kalsın
  document.addEventListener('error',function(e){ var r=e.target; if(!r.classList||!r.classList.contains('banka-logo')) return;
    var b=document.createElement('b'); b.className='banka-adi'; b.textContent=r.alt; r.replaceWith(b); },true);
})();
