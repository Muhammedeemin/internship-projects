let talepler = JSON.parse(localStorage.getItem("talepler")) || [];

function tabloyuYenile() {
  const tbody = document.getElementById("talepTablo");
  tbody.innerHTML = "";

  if (talepler.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Talep bulunamadı.</td></tr>';
    return;
  }

  talepler.forEach((talep, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${talep.adSoyad}</td>
      <td>${talep.email}</td>
      <td>${talep.birim}</td>
      <td>${talep.talep}</td>
      <td>${talep.tarih}</td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="sil(${index})">Sil</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function sil(index) {
  if (confirm("Bu talebi silmek istiyor musunuz?")) {
    talepler.splice(index, 1);
    localStorage.setItem("talepler", JSON.stringify(talepler));
    tabloyuYenile();
  }
}

// Sayfa yüklendiğinde tabloyu hazırla
tabloyuYenile();
