
const track = document.querySelector(".slider-track");
const cards = document.querySelectorAll(".cert-card");

let index = 0;
const cardWidth = 300;
const visibleCards = 3;

document.querySelector(".next").onclick = () => {
  if (index < cards.length - visibleCards) {
    index++;
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }
};

document.querySelector(".prev").onclick = () => {
  if (index > 0) {
    index--;
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }
};

