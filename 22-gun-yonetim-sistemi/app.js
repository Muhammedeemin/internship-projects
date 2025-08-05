let duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
let duzenlenenIndex = null;

function listele() {
  const liste = document.getElementById("duyuruListesi");
  liste.innerHTML = "";

  duyurular.forEach((duyuru, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `
      <strong>${duyuru.baslik}</strong> - <em>${duyuru.tarih}</em><br>
      <small>${duyuru.icerik}</small><br>
      <button class="btn btn-danger btn-sm mt-2" onclick="sil(${index})">Sil</button>
      <button class="btn btn-warning btn-sm mt-2 ms-2" onclick="duzenle(${index})">Düzenle</button>
    `;
    liste.appendChild(li);
  });
}

function sil(index) {
  if (confirm("Bu duyuruyu silmek istiyor musunuz?")) {
    duyurular.splice(index, 1);
    localStorage.setItem("duyurular", JSON.stringify(duyurular));
    listele();
  }
}

function duzenle(index) {
  const d = duyurular[index];
  document.getElementById("baslik").value = d.baslik;
  document.getElementById("icerik").value = d.icerik;
  document.getElementById("tarih").value = d.tarih;
  duzenlenenIndex = index;
}

document.getElementById("duyuruForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const yeniDuyuru = {
    baslik: document.getElementById("baslik").value.trim(),
    icerik: document.getElementById("icerik").value.trim(),
    tarih: document.getElementById("tarih").value
  };

  if (!yeniDuyuru.baslik || !yeniDuyuru.icerik || !yeniDuyuru.tarih) {
    alert("Tüm alanları doldurun.");
    return;
  }

  if (duzenlenenIndex !== null) {
    duyurular[duzenlenenIndex] = yeniDuyuru;
    duzenlenenIndex = null;
  } else {
    duyurular.push(yeniDuyuru);
  }

  localStorage.setItem("duyurular", JSON.stringify(duyurular));
  this.reset();
  listele();
});

listele();
