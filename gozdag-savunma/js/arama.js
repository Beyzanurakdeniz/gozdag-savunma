document.addEventListener("DOMContentLoaded", function () {
  const isEn = document.documentElement.lang === "en";
  const form = document.querySelector(".arama-form");
  const input = document.querySelector(".arama-input");

  if (!form || !input) return;

  const routes = [
    { keys: ["ana sayfa", "anasayfa", "home", "index"], url: isEn ? "index-en.html" : "index.html" },
    { keys: ["hakkımızda", "hakkimizda", "about", "kurumsal", "misyon", "vizyon", "tarihçe", "tarihce", "tsk"], url: isEn ? "hakkimizda-en.html" : "hakkimizda.html" },
    { keys: ["araçlar", "araclar", "araç", "arac", "vehicles", "platform", "sistemler", "karşılaştırma", "karsilastirma"], url: isEn ? "sistemler-en.html" : "sistemler.html" },
    { keys: ["mk-ii", "mk2", "mk 2", "6x6"], url: (isEn ? "sistemler-en.html" : "sistemler.html") + "#mk2" },
    { keys: ["siper", "8x8"], url: (isEn ? "sistemler-en.html" : "sistemler.html") + "#siper" },
    { keys: ["kale", "paletli", "tracked"], url: (isEn ? "sistemler-en.html" : "sistemler.html") + "#kale" },
    { keys: ["ika-x", "ikax", "ika", "insansız", "insansiz", "unmanned"], url: (isEn ? "sistemler-en.html" : "sistemler.html") + "#ika-x" },
    { keys: ["teknoloji", "ar-ge", "arge", "technology", "r&d", "yapay zeka", "ai"], url: isEn ? "teknoloji-en.html" : "teknoloji.html" },
    { keys: ["bilge-edge", "bilge", "edge"], url: (isEn ? "teknoloji-en.html" : "teknoloji.html") + "#bilge-edge" },
    { keys: ["göz-sim", "goz-sim", "simülasyon", "simulasyon", "simulation"], url: (isEn ? "teknoloji-en.html" : "teknoloji.html") + "#goz-sim" },
    { keys: ["kariyer", "career", "careers", "staj", "pozisyon", "başvuru", "basvuru"], url: isEn ? "kariyer-en.html" : "kariyer.html" },
    { keys: ["tedarik", "yerlilik", "supply", "localization", "üretim", "uretim", "kobi"], url: isEn ? "tedarik-en.html" : "tedarik.html" },
    { keys: ["iletişim", "iletisim", "contact", "adres", "telefon", "form", "mail", "eposta"], url: isEn ? "iletisim-en.html" : "iletisim.html" }
  ];

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const query = input.value.trim().toLocaleLowerCase("tr-TR");
    if (!query) return;

    const match = routes.find((item) =>
      item.keys.some((k) => k.includes(query) || query.includes(k))
    );

    if (match) {
      window.location.href = match.url;
    } else {
      alert(isEn ? "No matching page or vehicle found." : "Aradığınız sayfa veya araç bulunamadı.");
    }
  });
});