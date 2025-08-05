document.getElementById("iletisimForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const ad = document.getElementById("ad").value.trim();
  const email = document.getElementById("email").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();

  if (ad && email.includes("@") && mesaj.length > 10) {
    document.getElementById("formSonuc").textContent = "Mesaj başarıyla gönderildi.";
    this.reset();
  } else {
    document.getElementById("formSonuc").textContent = "Lütfen tüm alanları geçerli şekilde doldurun.";
  }
});
