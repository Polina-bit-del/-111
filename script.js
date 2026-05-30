// LOADER

window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1200);

});

// TYPING EFFECT

const typingElement = document.querySelector(".typing");

const words = [
  "Frontend Developer",
  "AI Enthusiast",
  "Creative Coder",
  "Future Tech Creator"
];

let wordIndex = 0;
let charIndex = 0;

function typeText() {

  if (charIndex < words[wordIndex].length) {

    typingElement.textContent += words[wordIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeText, 100);

  } else {

    setTimeout(deleteText, 1500);

  }

}

function deleteText() {

  if (typingElement.textContent.length > 0) {

    typingElement.textContent =
      typingElement.textContent.slice(0, -1);

    setTimeout(deleteText, 50);

  } else {

    wordIndex++;

    if (wordIndex >= words.length) {
      wordIndex = 0;
    }

    charIndex = 0;

    setTimeout(typeText, 400);

  }

}

typeText();

// REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }

  });

}, {
  threshold: 0.2
});

revealElements.forEach((el) => {
  observer.observe(el);
});

// CUSTOM CURSOR

const cursor = document.querySelector(".cursor");
const blur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove", (e) => {

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  blur.style.left = e.clientX + "px";
  blur.style.top = e.clientY + "px";

});

// PARALLAX

document.addEventListener("mousemove", (e) => {

  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  const glow1 = document.querySelector(".glow1");
  const glow2 = document.querySelector(".glow2");

  glow1.style.transform =
    `translate(${x * 40}px, ${y * 40}px)`;

  glow2.style.transform =
    `translate(-${x * 40}px, -${y * 40}px)`;

});

// INTERACTIVE CARDS

const cards = document.querySelectorAll(
  ".skill-card, .contact-card"
);

cards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(
        circle at ${x}px ${y}px,
        rgba(0,229,255,0.15),
        rgba(201, 40, 40, 0.96)
      )
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.background = "rgba(255,255,255,0.05)";

  });

});