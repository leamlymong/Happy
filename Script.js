/* ===== CHANGE THESE ===== */
const SECRET   = "1234";              // the 4-digit code
const SONG     = { title: "Your Song Title", artist: "Artist Name" };  // put song.mp3 in the same folder
const LETTER   = `You make my life feel more beautiful and meaningful, and I feel so lucky to have you.
I love you wholeheartedly, and I can't wait to continue loving you for the rest of my life.

Thank you for being you and for filling my heart with so much love.

Always, forever ♥`;
/* ======================== */

const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* floating hearts */
function floatHeart(emoji = "💗") {
  const h = document.createElement("span");
  h.textContent = emoji;
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 22 + "px";
  h.style.animationDuration = 6 + Math.random() * 5 + "s";
  $("#hearts").appendChild(h);
  setTimeout(() => h.remove(), 11000);
}
setInterval(() => floatHeart(["💗", "💖", "🌸", "♥"][Math.floor(Math.random() * 4)]), 900);

/* screen navigation */
let typer;
function go(id) {
  $$(".screen").forEach(s => s.classList.remove("active"));
  $("#" + id).classList.add("active");
  if (id !== "music") stopSong();
  if (id === "letter") typeLetter();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if (b) go(b.dataset.go);
});

/* 1. photos in the heart frames */
$$(".heart input").forEach(input => {
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const p = input.parentElement.querySelector(".photo");
      p.style.backgroundImage = `url(${reader.result})`;
      p.textContent = "";
    };
    reader.readAsDataURL(file);
  });
});

/* 1. keypad */
let entry = "";
const pad = $("#pad");
["1","2","3","4","5","6","7","8","9","⌫","0","♥"].forEach(k => {
  const b = document.createElement("button");
  b.textContent = k;
  if (k === "♥") { b.className = "ok"; b.disabled = true; }
  b.onclick = () => press(k);
  pad.appendChild(b);
});
function press(k) {
  if (k === "⌫") entry = entry.slice(0, -1);
  else if (k === "♥") return submit();
  else if (entry.length < 4) entry += k;
  $$(".dot").forEach((d, i) => d.classList.toggle("on", i < entry.length));
  $(".ok").disabled = entry.length < 4;
}
function submit() {
  if (entry === SECRET) {
    $("#msg").textContent = "Unlocked ♡";
    $("#toGifts").hidden = false;
    for (let i = 0; i < 25; i++) setTimeout(() => floatHeart("💖"), i * 60);
  } else {
    $("#msg").textContent = "Wrong code, try again 💔";
    pad.classList.add("shake");
    setTimeout(() => pad.classList.remove("shake"), 400);
    entry = "";
    $$(".dot").forEach(d => d.classList.remove("on"));
    $(".ok").disabled = true;
  }
}

/* 2. gift boxes */
const GIFT = `<svg viewBox="0 0 100 100">
  <polygon points="10,40 50,55 50,95 10,80" fill="#a9d3f0" stroke="#4f7ea8" stroke-width="2"/>
  <polygon points="50,55 90,40 90,80 50,95" fill="#8fc0e6" stroke="#4f7ea8" stroke-width="2"/>
  <polygon points="10,40 50,25 90,40 50,55" fill="#c9e6f9" stroke="#4f7ea8" stroke-width="2"/>
  <polygon points="25,46 35,50 35,89 25,85" fill="#f6a5b5"/>
  <polygon points="65,50 75,46 75,85 65,89" fill="#f6a5b5"/>
  <ellipse cx="38" cy="20" rx="13" ry="8" transform="rotate(-20 38 20)" fill="#f9b8c6" stroke="#d9788f" stroke-width="2"/>
  <ellipse cx="62" cy="20" rx="13" ry="8" transform="rotate(20 62 20)" fill="#f9b8c6" stroke="#d9788f" stroke-width="2"/>
  <circle cx="50" cy="26" r="6" fill="#f6a5b5" stroke="#d9788f" stroke-width="2"/>
</svg>`;
const opened = new Set();
$$(".gift").forEach(g => {
  g.innerHTML = GIFT;
  g.onclick = () => {
    g.classList.add("shake");
    setTimeout(() => {
      g.classList.remove("shake");
      g.classList.add("opened");
      opened.add(g.dataset.target);
      if (opened.size === 3) $("#end").hidden = false;
      go(g.dataset.target);
    }, 600);
  };
});

/* 3. music */
$("#title").textContent = SONG.title;
$("#artist").textContent = SONG.artist;
const audio = $("#audio"), vinyl = $("#vinyl"), playBtn = $("#play");
playBtn.onclick = () => {
  if (vinyl.classList.contains("spin")) return stopSong();
  vinyl.classList.add("spin");
  playBtn.textContent = "❚❚";
  audio.play().catch(() => {});   // no song.mp3? the vinyl still spins
};
function stopSong() {
  audio.pause();
  vinyl.classList.remove("spin");
  playBtn.textContent = "▶";
}
audio.addEventListener("timeupdate", () => {
  if (audio.duration) $("#progress").style.width = (audio.currentTime / audio.duration) * 100 + "%";
});

/* 4. letter (typewriter) */
function typeLetter() {
  clearInterval(typer);
  const el = $("#letterText");
  el.textContent = "";
  let i = 0;
  typer = setInterval(() => {
    el.textContent += LETTER[i++];
    if (i >= LETTER.length) clearInterval(typer);
  }, 35);
}
