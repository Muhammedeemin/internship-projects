document.getElementById("duyuruForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];

  const yeniDuyuru = {
    baslik: document.getElementById("baslik").value,
    icerik: document.getElementById("icerik").value,
    tarih: document.getElementById("tarih").value
  };

  duyurular.unshift(yeniDuyuru);
  localStorage.setItem("duyurular", JSON.stringify(duyurular));
  document.getElementById("mesaj").textContent = "Duyuru başarıyla kaydedildi.";
  this.reset();
});
