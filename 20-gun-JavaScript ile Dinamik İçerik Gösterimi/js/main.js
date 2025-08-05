// Dinamik Duyurular
function duyurulariYukle() {
  const duyurular = [
    { baslik: "Sistem Bakımı", tarih: "22.07.2025", icerik: "Sistemlerde gece 23:00'te bakım yapılacaktır." },
    { baslik: "Yeni Web Arayüzü", tarih: "20.07.2025", icerik: "Kurumsal web arayüzümüz yenilendi!" },
    { baslik: "Kampüs WiFi", tarih: "18.07.2025", icerik: "Kablosuz ağlara yeni kullanıcı yönetimi entegre edildi." }
  ];

  const liste = document.getElementById("duyuruListesi");
  if (liste) {
    duyurular.forEach(duyuru => {
      const li = document.createElement("li");
      li.className = "list-group-item";
      li.innerHTML = `<strong>${duyuru.baslik}</strong> - ${duyuru.tarih}<br><small>${duyuru.icerik}</small>`;
      liste.appendChild(li);
    });
  }
}

// Dinamik Personel Kartları
function personelYukle() {
  const personelListesi = [
    { ad: "Dr. Haluk Şen", unvan: "Web Geliştirici", email: "haluk@uni.edu.tr" },
    { ad: "Merve Kaya", unvan: "UI/UX Tasarımcısı", email: "merve@uni.edu.tr" }
  ];

  const row = document.getElementById("personelRow");
  if (row) {
    personelListesi.forEach(p => {
      row.innerHTML += `
        <div class="col-md-6 mb-3">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h5 class="card-title">${p.ad}</h5>
              <h6 class="card-subtitle mb-2 text-muted">${p.unvan}</h6>
              <p class="card-text"><a href="mailto:${p.email}">${p.email}</a></p>
            </div>
          </div>
        </div>
      `;
    });
  }
}

// İletişim Formu Doğrulama
function formKontrol() {
  const form = document.getElementById("iletisimForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const ad = document.getElementById("ad").value.trim();
      const email = document.getElementById("email").value.trim();
      const mesaj = document.getElementById("mesaj").value.trim();
      const sonuc = document.getElementById("formSonuc");

      if (ad && email.includes("@") && mesaj.length > 10) {
        sonuc.textContent = "Mesaj başarıyla gönderildi.";
        sonuc.className = "alert alert-success mt-3";
        form.reset();
      } else {
        sonuc.textContent = "Lütfen tüm alanları geçerli şekilde doldurun.";
        sonuc.className = "alert alert-danger mt-3";
      }
    });
  }
}

// Sayfa yüklenince ne yapılacak
document.addEventListener("DOMContentLoaded", () => {
  duyurulariYukle();
  personelYukle();
  formKontrol();
});
