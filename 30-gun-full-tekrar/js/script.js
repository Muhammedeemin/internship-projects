// DUYURU İŞLEMLERİ
let duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];

const duyuruForm = document.getElementById("duyuruForm");
const duyuruTableBody = document.getElementById("duyuruTableBody");
const duyuruAlert = document.getElementById("duyuruAlert");
const duyuruId = document.getElementById("duyuruId");

function showAlert(message, type = "success") {
  duyuruAlert.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
  setTimeout(() => (duyuruAlert.innerHTML = ""), 3000);
}

function saveDuyurular() {
  localStorage.setItem("duyurular", JSON.stringify(duyurular));
}

function renderDuyurular(filter = "") {
  duyuruTableBody.innerHTML = "";

  let filtered = duyurular.filter(d =>
    d.baslik.toLowerCase().includes(filter.toLowerCase())
  );

  filtered.forEach((duyuru, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${duyuru.baslik}</td>
      <td>${duyuru.aciklama}</td>
      <td>${duyuru.tarih}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editDuyuru(${index})">Düzenle</button>
        <button class="btn btn-sm btn-danger" onclick="deleteDuyuru(${index})">Sil</button>
      </td>`;
    duyuruTableBody.appendChild(row);
  });
}

function editDuyuru(index) {
  const d = duyurular[index];
  document.getElementById("baslik").value = d.baslik;
  document.getElementById("aciklama").value = d.aciklama;
  duyuruId.value = index;
  new bootstrap.Modal(document.getElementById("duyuruModal")).show();
}

function deleteDuyuru(index) {
  if (confirm("Bu duyuruyu silmek istediğinize emin misiniz?")) {
    duyurular.splice(index, 1);
    saveDuyurular();
    renderDuyurular();
    showAlert("Duyuru silindi.", "danger");
  }
}

duyuruForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const baslik = document.getElementById("baslik").value.trim();
  const aciklama = document.getElementById("aciklama").value.trim();
  const id = duyuruId.value;

  if (id) {
    // Güncelle
    duyurular[id] = {
      ...duyurular[id],
      baslik,
      aciklama
    };
    showAlert("Duyuru güncellendi.");
  } else {
    // Yeni ekle
    const tarih = new Date().toLocaleDateString();
    duyurular.push({ baslik, aciklama, tarih });
    showAlert("Yeni duyuru eklendi.");
  }

  saveDuyurular();
  renderDuyurular();
  duyuruForm.reset();
  duyuruId.value = "";
  bootstrap.Modal.getInstance(document.getElementById("duyuruModal")).hide();
});

// Canlı Arama
document.getElementById("searchInput").addEventListener("keyup", function () {
  renderDuyurular(this.value);
});

// Sayfa yüklendiğinde verileri getir
renderDuyurular();
let talepler = JSON.parse(localStorage.getItem("talepler")) || [];

const hizmetForm = document.getElementById("hizmetForm");
const formAlert = document.getElementById("formAlert");
const talepTableBody = document.getElementById("talepTableBody");

function showFormAlert(msg, type = "success") {
  formAlert.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
  setTimeout(() => (formAlert.innerHTML = ""), 3000);
}

function saveTalepler() {
  localStorage.setItem("talepler", JSON.stringify(talepler));
}

function renderTalepler() {
  talepTableBody.innerHTML = "";
  talepler.forEach((t, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${i + 1}</td>
      <td>${t.adsoyad}</td>
      <td>${t.email}</td>
      <td>${t.hizmet}</td>
      <td>${t.tarih}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteTalep(${i})">Sil</button></td>
    `;
    talepTableBody.appendChild(row);
  });
}

function deleteTalep(index) {
  if (confirm("Bu talebi silmek istiyor musunuz?")) {
    talepler.splice(index, 1);
    saveTalepler();
    renderTalepler();
    showFormAlert("Talep silindi", "danger");
  }
}

hizmetForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const adsoyad = document.getElementById("adsoyad").value.trim();
  const email = document.getElementById("email").value.trim();
  const hizmet = document.getElementById("hizmet").value;
  const tarih = document.getElementById("tarih").value;

  if (!adsoyad || !email || !hizmet || !tarih) {
    showFormAlert("Lütfen tüm alanları doldurun", "danger");
    return;
  }

  talepler.push({ adsoyad, email, hizmet, tarih });
  saveTalepler();
  renderTalepler();
  hizmetForm.reset();
  showFormAlert("Talep başarıyla eklendi");
});

// CSV'ye aktarma
document.getElementById("exportBtn").addEventListener("click", function () {
  if (talepler.length === 0) return showFormAlert("Aktarılacak kayıt yok", "warning");

  let csv = "Ad Soyad,Email,Hizmet,Tarih\n";
  talepler.forEach(t => {
    csv += `${t.adsoyad},${t.email},${t.hizmet},${t.tarih}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "hizmet_talepleri.csv";
  a.click();
});
renderTalepler();
