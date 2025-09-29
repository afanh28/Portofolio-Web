// Animasi scroll
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});

// Efek typing di Hero
const text = "Saya seorang Mahasiswa Desain Grafis, 3D modeling/Texturing, dan juga Animator.";
let i = 0;

function typingEffect() {
  if (i < text.length) {
    document.getElementById("typing-text").innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 40); // semakin kecil semakin cepat
  }
}

typingEffect();

// Animasi navbar links satu per satu
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach((link, index) => {
  link.style.opacity = 0;
  link.style.transform = "translateY(-20px)";
  link.style.transition = `all 0.6s ease ${0.5 + index * 0.2}s`;

  setTimeout(() => {
    link.style.opacity = 1;
    link.style.transform = "translateY(0)";
  }, 100);
});

document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    // kasih animasi langsung
    link.classList.add("active-click");

    // langsung scroll ke tujuan (tanpa delay nunggu animasi selesai)
    document.querySelector(link.getAttribute("href")).scrollIntoView({ 
      behavior: "smooth" 
    });

    // animasi balik normal
    setTimeout(() => {
      link.classList.remove("active-click");
    }, 300); 
  });
});