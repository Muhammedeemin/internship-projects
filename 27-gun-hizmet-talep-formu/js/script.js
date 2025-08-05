document.getElementById("talepForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const yeniTalep = {
    adSoyad: document.getElementById("adSoyad").value,
    email: document.getElementById("email").value,
    birim: document.getElementById("birim").value,
    talep: document.getElementById("talep").value,
    tarih: new Date().toLocaleString("tr-TR")
  };

  let talepler = JSON.parse(localStorage.getItem("talepler")) || [];
  talepler.push(yeniTalep);
  localStorage.setItem("talepler", JSON.stringify(talepler));

  document.getElementById("mesaj").textContent = "✅ Talebiniz başarıyla alındı. Teşekkür ederiz!";
  this.reset();
});
