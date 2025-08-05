const duyurular = [
  { baslik: "Sistem Bakımı", tarih: "22.07.2025", icerik: "Sistemlerde gece 23:00'te bakım yapılacaktır." },
  { baslik: "Yeni Web Arayüzü", tarih: "20.07.2025", icerik: "Kurumsal web arayüzümüz yenilendi!" },
  { baslik: "Kampüs WiFi", tarih: "18.07.2025", icerik: "Kablosuz ağlara yeni kullanıcı yönetimi entegre edildi." }
];

const liste = document.getElementById("duyuruListesi");
duyurular.forEach(duyuru => {
  const li = document.createElement("li");
  li.className = "list-group-item";
  li.innerHTML = `<strong>${duyuru.baslik}</strong> - ${duyuru.tarih}<br><small>${duyuru.icerik}</small>`;
  liste.appendChild(li);
});
