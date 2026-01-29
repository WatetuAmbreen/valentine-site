const noBtn = document.getElementById('noBtn');
// Floating hearts
const heartsContainer = document.querySelector(".hearts-container");

if (heartsContainer) {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
  }, 400);
}

// Kiss button
const kissBtn = document.getElementById("kissBtn");
const kissMsg = document.getElementById("kissMsg");

if (kissBtn) {
  kissBtn.addEventListener("click", () => {
    kissMsg.innerHTML = "Mwahhh 😘💖 Kiss received, baby.";
  });
}

noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.position = 'fixed'; // Fixed so it can move anywhere on screen
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});