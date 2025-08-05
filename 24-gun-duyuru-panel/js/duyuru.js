let seciliIndex = null;

document.addEventListener("DOMContentLoaded", () => {
  listele();

  const form = document.getElementById("duyuruForm");
  const ekleBtn = document.getElementById("ekleBtn");
  const guncelleBtn = document.getElementById("guncelleBtn");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const baslik = document.getElementById("baslik").value.trim();
    const icerik = document.getElementById("icerik").value.trim();

    if (seciliIndex === null) {
      ekleDuyuru(baslik, icerik);
    } else {
      guncelleDuyuru(baslik, icerik);
    }

    form.reset();
    ekleBtn.classList.remove("d-none");
    guncelleBtn.classList.add("d-none");
  });
});

function ekleDuyuru(baslik, icerik) {
  const duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
  duyurular.push({ baslik, icerik });
  localStorage.setItem("duyurular", JSON.stringify(duyurular));
  listele();
}

function listele() {
  const duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
  const container = document.getElementById("duyuruListesi");
  container.innerHTML = "";

  duyurular.forEach((duyuru, index) => {
    const card = document.createElement("div");
    card.className = "card mb-3";
    card.innerHTML = `
      <div class="card-body">
        <h5 class="card-title">${duyuru.baslik}</h5>
        <p class="card-text">${duyuru.icerik}</p>
        <button class="btn btn-warning btn-sm me-2" onclick="duzenle(${index})">Düzenle</button>
        <button class="btn btn-danger btn-sm" onclick="sil(${index})">Sil</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function sil(index) {
  const duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
  if (confirm("Bu duyuruyu silmek istediğinize emin misiniz?")) {
    duyurular.splice(index, 1);
    localStorage.setItem("duyurular", JSON.stringify(duyurular));
    listele();
  }
}

function duzenle(index) {
  const duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
  const duyuru = duyurular[index];
  document.getElementById("baslik").value = duyuru.baslik;
  document.getElementById("icerik").value = duyuru.icerik;
  seciliIndex = index;

  document.getElementById("ekleBtn").classList.add("d-none");
  document.getElementById("guncelleBtn").classList.remove("d-none");
}

function guncelleDuyuru(baslik, icerik) {
  const duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
  duyurular[seciliIndex] = { baslik, icerik };
  localStorage.setItem("duyurular", JSON.stringify(duyurular));
  seciliIndex = null;
  listele();
}
