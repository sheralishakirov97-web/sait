const carousel = document.getElementById("carousel");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");

function replay() {
  const hero = document.querySelector('.hero img');
  hero.style.animation = 'none';
  hero.offsetHeight;
  hero.style.animation = 'zoom 2s ease';
}

const style = document.createElement('style');
style.innerHTML = `
@keyframes zoom {
  from { transform: scale(1.1); }
  to { transform: scale(1); }
}`;
document.head.appendChild(style);

rightBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: 250, behavior: "smooth" });
});

leftBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: -250, behavior: "smooth" });
});