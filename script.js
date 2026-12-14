// [kitap adı, yazar, kategori, durum (3 iyi, 2 orta, 1 yıpranmış), fiyat]
const KITAPLAR = [
  ["Sefiller", "Victor Hugo", "Roman", 3, 120],
  ["Suç ve Ceza", "Fyodor Dostoyevski", "Roman", 2, 85],
  ["İnce Memed 1", "Yaşar Kemal", "Roman", 2, 70],
  ["Kürk Mantolu Madonna", "Sabahattin Ali", "Roman", 1, 25],
  ["Tutunamayanlar", "Oğuz Atay", "Roman", 3, 150],
  ["Saatleri Ayarlama Enstitüsü", "Ahmet Hamdi Tanpınar", "Roman", 2, 65],
  ["Genel Kimya", "Ders kitabı, 1. sınıf", "Ders kitabı", 2, 90],
  ["Calculus", "Thomas, Weir, Hass", "Ders kitabı", 1, 60],
  ["Mikroiktisat", "Ders kitabı, iktisat", "Ders kitabı", 3, 110],
  ["Nutuk", "Mustafa Kemal Atatürk", "Tarih", 3, 95],
  ["Osmanlı İmparatorluğu'nun Klasik Çağı", "Halil İnalcık", "Tarih", 2, 80],
  ["Türkiye'nin Çağdaşlaşması", "Niyazi Berkes", "Tarih", 1, 45],
  ["Sokrates'in Savunması", "Platon", "Felsefe", 3, 40],
  ["Sofie'nin Dünyası", "Jostein Gaarder", "Felsefe", 2, 55],
  ["Bütün Şiirleri", "Orhan Veli Kanık", "Şiir", 2, 50],
  ["Bir Bulut Olsam", "Nâzım Hikmet", "Şiir", 3, 75],
  ["Küçük Prens", "Antoine de Saint-Exupéry", "Çocuk", 1, 20],
  ["Pinokyo", "Carlo Collodi", "Çocuk", 3, 35]
];

// Örnek veri: 4.000 kitap daha üretilir (her açılışta aynı kitaplar çıkar)
(function () {
  let t = 7;
  const rnd = () => (t = (t * 16807) % 2147483647) / 2147483647;
  const sec = a => a[Math.floor(rnd() * a.length)];
  const adlar = ["Ahmet", "Ayşe", "Mehmet", "Elif", "Mustafa", "Zeynep", "Ali", "Selin", "Hasan", "Deniz", "Emre", "Burcu", "Kemal", "Leyla", "Cem", "Nehir"];
  const soyadlar = ["Yılmaz", "Kaya", "Demir", "Çelik", "Şahin", "Aydın", "Özdemir", "Arslan", "Koç", "Kurt", "Aksoy", "Polat", "Erdem", "Güneş"];
  const sifat = ["Karanlık", "Eski", "Sessiz", "Uzak", "Kayıp", "Son", "Gizli", "Yalnız", "Mavi", "Soğuk", "Büyük", "Unutulmuş"];
  const isim = ["Sokak", "Yolcu", "Ev", "Deniz", "Şehir", "Mektup", "Bahçe", "Köprü", "Gece", "Rüzgâr", "Hikâye", "Kapı"];
  const dersler = ["Fizik", "Kimya", "Biyoloji", "Matematik", "Edebiyat", "Coğrafya", "İktisat", "Hukuk", "Psikoloji", "Sosyoloji", "Muhasebe", "İstatistik"];
  const donemler = ["Osmanlı", "Selçuklu", "Cumhuriyet", "Bizans", "Roma", "Anadolu", "Balkanlar", "Akdeniz"];
  const felsefe = ["Bilgi", "Ahlak", "Varlık", "Akıl", "Özgürlük", "Adalet", "Zaman", "Dil"];
  const cocuk = ["Minik Tilkinin Maceraları", "Küçük Kedinin Günlüğü", "Uykucu Ayı", "Cesur Balık", "Neşeli Kuş", "Orman Arkadaşları", "Gökkuşağı Ülkesi"];
  const kats = ["Roman", "Roman", "Roman", "Ders kitabı", "Ders kitabı", "Tarih", "Felsefe", "Şiir", "Çocuk"];

  for (let i = 0; i < 4000; i++) {
    const kat = sec(kats);
    let yazar = sec(adlar) + " " + sec(soyadlar);
    let ad;
    if (kat === "Roman") ad = sec(sifat) + " " + sec(isim);
    else if (kat === "Ders kitabı") { ad = sec(dersler) + " " + (1 + Math.floor(rnd() * 4)); yazar = "Prof. Dr. " + yazar; }
    else if (kat === "Tarih") ad = sec(donemler) + " Tarihi, " + (1 + Math.floor(rnd() * 3)) + ". Cilt";
    else if (kat === "Felsefe") ad = sec(felsefe) + " Üzerine Denemeler";
    else if (kat === "Şiir") ad = sec(sifat) + " " + sec(["Şiirler", "Dizeler", "Türküler"]);
    else ad = sec(cocuk);

    const r = rnd();
    const d = r < 0.3 ? 3 : r < 0.75 ? 2 : 1;
    const taban = kat === "Ders kitabı" ? 60 + rnd() * 100 : 20 + rnd() * 120;
    const fiyat = Math.max(10, Math.round(taban * (d === 3 ? 1 : d === 2 ? 0.7 : 0.45) / 5) * 5);
    KITAPLAR.push([ad, yazar, kat, d, fiyat]);
  }
})();

const RENKLER = ["#7a2e3b", "#c4912a", "#24405f", "#3f7a6a", "#8a5a3a", "#5b3f73"];
const DURUM = { 3: "İyi", 2: "Orta", 1: "Yıpranmış" };
const KATEGORILER = ["Hepsi", ...new Set(KITAPLAR.map(k => k[2]))];

const raf = document.getElementById("raf");
const bos = document.getElementById("bos");
const sayac = document.getElementById("sayac");
const ara = document.getElementById("ara");
const durum = document.getElementById("durum");
const sirala = document.getElementById("sirala");
const katKutu = document.getElementById("kategoriler");
const daha = document.getElementById("daha");
let aktifKat = "Hepsi";

// Türkçe harfleri ve büyük/küçük farkını yok sayar (ör. "ince" -> "İnce Memed")
function sade(s) {
  return s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
}

function kategoriButonlari() {
  katKutu.innerHTML = "";
  KATEGORILER.forEach(ad => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = ad;
    b.setAttribute("aria-pressed", ad === aktifKat);
    b.addEventListener("click", () => { aktifKat = ad; kategoriButonlari(); goster(); });
    katKutu.appendChild(b);
  });
}

let limit = 48; // ekranda aynı anda gösterilen kitap sayısı
function goster(yeni = true) {
  if (yeni) limit = 48;
  const q = sade(ara.value.trim());
  let liste = KITAPLAR.map((k, i) => ({ ad: k[0], yazar: k[1], kat: k[2], d: k[3], fiyat: k[4], renk: RENKLER[i % RENKLER.length] }))
    .filter(k => (aktifKat === "Hepsi" || k.kat === aktifKat)
      && (!durum.value || String(k.d) === durum.value)
      && (!q || sade(k.ad + " " + k.yazar).includes(q)));

  if (sirala.value === "ucuz") liste.sort((a, b) => a.fiyat - b.fiyat);
  if (sirala.value === "pahali") liste.sort((a, b) => b.fiyat - a.fiyat);
  if (sirala.value === "ad") liste.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));

  raf.innerHTML = liste.slice(0, limit).map(k => `
    <article class="kitap">
      <div class="kapak" style="--renk:${k.renk}"><span>${k.ad}</span></div>
      <h3>${k.ad}</h3>
      <p class="yazar">${k.yazar}</p>
      <div class="alt-satir">
        <span class="rozet d${k.d}"><i></i>${DURUM[k.d]}</span>
        <strong>${k.fiyat} TL</strong>
      </div>
    </article>`).join("");

  bos.hidden = liste.length > 0;
  const g = Math.min(limit, liste.length);
  sayac.textContent = liste.length.toLocaleString("tr") + " kitaptan " + g.toLocaleString("tr") + " tanesi gösteriliyor";
  daha.hidden = liste.length <= limit;
}

[ara, durum, sirala].forEach(el => el.addEventListener("input", () => goster()));
daha.addEventListener("click", () => { limit += 48; goster(false); });
document.getElementById("temizle").addEventListener("click", () => {
  ara.value = ""; durum.value = ""; sirala.value = ""; aktifKat = "Hepsi";
  kategoriButonlari(); goster();
});

kategoriButonlari();
goster();
