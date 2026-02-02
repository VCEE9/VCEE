const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const messages = [
  "Are you sure? 🥺",
  "Please don’t do this to me 😭",
  "Babe think about us 💔",
  "I’ll buy you food 😭🍕",
  "You’re breaking my heart 💔",
  "Pls bae say yes 🥺👉👈",
  "Last chance… don’t be wicked 😭",
  "Okay okay you win… just click yes 💖"
];

let index = 0;

noBtn.addEventListener("click", () => {
  noBtn.innerText = messages[index];

  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 80);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  index = (index + 1) % messages.length;
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="text-align:center;">
      <h1 style="color:#ff4d6d;">Yayyyy 😍💖</h1>
      <p>You just made me the happiest person alive 🥺✨</p>
    </div>
  `;
});