const personelListesi = [
  { ad: "Dr. Haluk Şen", unvan: "Web Geliştirici", email: "haluk@uni.edu.tr" },
  { ad: "Merve Kaya", unvan: "UI/UX Tasarımcısı", email: "merve@uni.edu.tr" }
];

const row = document.getElementById("personelRow");
personelListesi.forEach(p => {
  row.innerHTML += `
    <div class="col-md-6 mb-3">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${p.ad}</h5>
          <h6 class="card-subtitle mb-2 text-muted">${p.unvan}</h6>
          <p class="card-text"><a href="mailto:${p.email}">${p.email}</a></p>
        </div>
      </div>
    </div>
  `;
});
