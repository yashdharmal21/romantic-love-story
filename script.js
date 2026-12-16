// AOS INIT
if (window.AOS) AOS.init({duration: 850, once: true}); else document.documentElement.classList.add("no-aos");

// WEBSITE OPEN

const enterBtn = document.getElementById("enter-btn");
const loader = document.querySelector(".loader-screen");
const site = document.getElementById("main-site");

enterBtn.addEventListener("click", () => {
  loader.style.display = "none";
  site.style.display = "block";
  window.scrollTo(0,0);
  if (window.AOS) requestAnimationFrame(() => AOS.refreshHard());
  if (window.gsap) gsap.from(".hero-content", {y: 24, opacity: 0, duration: 0.8});
});

// CUSTOM CURSOR

const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

});

// LOVE LETTER

const letterBtn = document.querySelector(".letter-btn");
const letterPopup = document.querySelector(".love-letter");
const closeLetter = document.querySelector(".close-letter");

letterBtn.addEventListener("click", () => {
  letterPopup.classList.remove("hidden");
});

closeLetter.addEventListener("click", () => {
  letterPopup.classList.add("hidden");
});

// RELATIONSHIP TIMER

const timer = document.getElementById("relationship-timer");

// CHANGE THIS DATE
const startDate = new Date("2026-05-28T00:00:00+05:30");

function updateTimer() {

  const now = new Date();

  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  timer.innerHTML = `
    ${days} Days<br>
    ${hours} Hours<br>
    ${minutes} Minutes<br>\n    ${Math.floor(diff / 1000) % 60} Seconds
  `;

}

setInterval(updateTimer, 1000);

updateTimer();

// HERO TYPING EFFECT

const typingElement = document.querySelector('.typing');

const text = "For the girl who became peace after chaos.";

let index = 0;

function typeText() {

  if(index < text.length) {

    typingElement.innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 70);
  }

}

typingElement.innerHTML = "";

setTimeout(typeText, 2000);

// EASTER EGGS

const nicknames = [
  "Motuu ❤️",
  "Maniii 🌙",
  "Dr 💉",
  "Panda 🐼",
  "Couch Potato 🛋️"
];

setInterval(() => {

  const bubble = document.createElement("div");

  bubble.classList.add("nickname-popup");

  bubble.innerText = nicknames[Math.floor(Math.random() * nicknames.length)];

  bubble.style.left = Math.random() * window.innerWidth + "px";

  document.body.appendChild(bubble);

  setTimeout(() => {
    bubble.remove();
  }, 4000);

}, 6000);

// STYLE FOR EASTER EGGS

const style = document.createElement('style');

style.innerHTML = `
.nickname-popup {
  position: fixed;
  bottom: -50px;
  color: white;
  font-size: 14px;
  opacity: 0.7;
  animation: floatUp 4s linear forwards;
  z-index: 999;
}

@keyframes floatUp {
  to {
    transform: translateY(-500px);
    opacity: 0;
  }
}
`;

document.head.appendChild(style);
 document.addEventListener("click", e => { const b=e.target.closest("[data-reveal]"); if(b){const p=document.getElementById(b.dataset.reveal); if(p){p.hidden=!p.hidden;b.setAttribute("aria-expanded",String(!p.hidden));}} });
