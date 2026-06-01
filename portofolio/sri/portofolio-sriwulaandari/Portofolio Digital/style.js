let slides = document.querySelectorAll("section");
let current = 0;

function showSlide(index) {
  slides[current].classList.remove("active");
  current = index;
  slides[current].classList.add("active");
}

// Modal Sertifikat
function openModal(img) {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("modalImg").src = img.src;
}

function closeModal() {
  document.getElementById("myModal").style.display = "none";
}
