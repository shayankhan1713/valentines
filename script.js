const loadingText = document.getElementById("loadingText");
const loader = document.getElementById("loader");
const proposal = document.getElementById("proposal");
const success = document.getElementById("success");
const noBtn = document.getElementById("noBtn");

const messages = [
  "Preparing something special for Namira ❤️",
  "Adding love & smiles 😊",
  "Almost ready 💕"
];

let i = 0;

const interval = setInterval(() => {
  loadingText.textContent = messages[i];
  i++;

  if (i === messages.length) {
    clearInterval(interval);
    loader.style.display = "none";
    loadingText.style.display = "none";
    proposal.classList.remove("hidden");
  }
}, 1200);

document.getElementById("yesBtn").onclick = () => {
  proposal.classList.add("hidden");
  success.classList.remove("hidden");
};

noBtn.onmouseover = () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "%";
  noBtn.style.top = Math.random() * 80 + "%";
};
