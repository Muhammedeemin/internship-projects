// Varsayılan kullanıcı tanımı
const sabitKullanici = { kullanici: "admin", sifre: "1234" };

// localStorage'da kullanıcı yoksa admin'i ekle
if (!localStorage.getItem("kullanicilar")) {
  localStorage.setItem("kullanicilar", JSON.stringify([sabitKullanici]));
}

document.addEventListener("DOMContentLoaded", () => {
  const girisForm = document.getElementById("girisForm");
  const kayitForm = document.getElementById("kayitForm");
  const hata = document.getElementById("hata");

  // GİRİŞ
  if (girisForm) {
    girisForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const kullanici = document.getElementById("girisKullanici").value.trim();
      const sifre = document.getElementById("girisSifre").value.trim();
      const kullanicilar = JSON.parse(localStorage.getItem("kullanicilar"));

      const eslesen = kullanicilar.find(u => u.kullanici === kullanici && u.sifre === sifre);

      if (eslesen) {
        localStorage.setItem("oturum", kullanici);
        window.location.href = "panel.html";
      } else {
        hata.textContent = "Hatalı kullanıcı adı veya şifre.";
      }
    });
  }

  // KAYIT
  if (kayitForm) {
    kayitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const kullanici = document.getElementById("kayitKullanici").value.trim();
      const sifre = document.getElementById("kayitSifre").value.trim();
      const kullanicilar = JSON.parse(localStorage.getItem("kullanicilar"));

      const varsa = kullanicilar.find(u => u.kullanici === kullanici);
      if (varsa) {
        hata.textContent = "Bu kullanıcı adı zaten kayıtlı!";
        return;
      }

      kullanicilar.push({ kullanici, sifre });
      localStorage.setItem("kullanicilar", JSON.stringify(kullanicilar));
      hata.textContent = "Kayıt başarılı! Giriş yapabilirsiniz.";

      kayitForm.reset();
    });
  }

  // panel.html kontrol
  if (window.location.pathname.includes("panel.html")) {
    if (!localStorage.getItem("oturum")) {
      alert("Bu sayfaya erişmek için giriş yapmalısınız.");
      window.location.href = "giris.html";
    }
  }
});

function cikisYap() {
  localStorage.removeItem("oturum");
  window.location.href = "giris.html";
}
