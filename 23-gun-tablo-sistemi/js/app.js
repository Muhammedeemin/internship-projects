let duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
let filtre = "";

function mesajGoster(metin, tur = "success") {
  document.getElementById("mesajKutu").innerHTML = `
    <div class="alert alert-${tur} alert-dismissible fade show" role="alert">
      ${metin}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;
}

function tabloyuGoster() {
  const tbody = document.getElementById("duyuruTablo");
  tbody.innerHTML = "";

  duyurular
    .filter(d => d.baslik.toLowerCase().includes(filtre.toLowerCase()))
    .forEach((d, i) => {
      tbody.innerHTML += `
        <tr>
          <td>${d.baslik}</td>
          <td>${d.tarih}</td>
          <td>${d.icerik}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" onclick="duzenle(${i})">Düzenle</button>
            <button class="btn btn-sm btn-danger" onclick="sil(${i})">Sil</button>
          </td>
        </tr>
      `;
    });
}

function ekle() {
  const baslik = document.getElementById("baslik").value.trim();
  const tarih = document.getElementById("tarih").value;
  const icerik = document.getElementById("icerik").value.trim();

  if (!baslik || !tarih || !icerik) {
    mesajGoster("Tüm alanları doldurun!", "warning");
    return;
  }

  duyurular.push({ baslik, tarih, icerik });
  localStorage.setItem("duyurular", JSON.stringify(duyurular));
  tabloyuGoster();
  mesajGoster("Yeni duyuru eklendi.");
  document.getElementById("baslik").value = "";
  document.getElementById("tarih").value = "";
  document.getElementById("icerik").value = "";
}

function sil(index) {
  const silinecek = duyurular[index].baslik;
  if (confirm(`"${silinecek}" duyurusunu silmek istiyor musunuz?`)) {
    duyurular.splice(index, 1);
    localStorage.setItem("duyurular", JSON.stringify(duyurular));
    tabloyuGoster();
    mesajGoster(`"${silinecek}" silindi.`, "danger");
  }
}

function duzenle(index) {
  const d = duyurular[index];
  document.getElementById("editIndex").value = index;
  document.getElementById("editBaslik").value = d.baslik;
  document.getElementById("editTarih").value = d.tarih;
  document.getElementById("editIcerik").value = d.icerik;

  const modal = new bootstrap.Modal(document.getElementById("duzenleModal"));
  modal.show();
}

function guncelle() {
  const index = document.getElementById("editIndex").value;
  const baslik = document.getElementById("editBaslik").value.trim();
  const tarih = document.getElementById("editTarih").value;
  const icerik = document.getElementById("editIcerik").value.trim();

  if (!baslik || !tarih || !icerik) {
    mesajGoster("Düzenleme sırasında tüm alanları doldurun!", "warning");
    return;
  }

  duyurular[index] = { baslik, tarih, icerik };
  localStorage.setItem("duyurular", JSON.stringify(duyurular));
  tabloyuGoster();
  mesajGoster("Duyuru güncellendi.", "success");

  const modal = bootstrap.Modal.getInstance(document.getElementById("duzenleModal"));
  modal.hide();
}

document.getElementById("arama").addEventListener("input", function () {
  filtre = this.value;
  tabloyuGoster();
});

tabloyuGoster();
