const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const loveMusic = document.getElementById("loveMusic");

// ✅ audio unlock (IMPORTANT)
document.body.addEventListener("click", () => {
  loveMusic.play().then(() => {
    loveMusic.pause();
    loveMusic.currentTime = 0;
  }).catch(()=>{});
}, { once: true });

// 😂 NO button bhaage
noBtn.addEventListener("mouseover", () => {
  let x = Math.random() * (window.innerWidth - 100);
  let y = Math.random() * (window.innerHeight - 50);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// ❤️ YES click
yesBtn.addEventListener("click", () => {

  // 🎵 play music
  loveMusic.currentTime = 0;
  loveMusic.play().catch(()=>{});

  // ❌ purana screen hide karo
  document.querySelector(".container").style.display = "none";

  // ✅ new screen create karo
  const result = document.createElement("div");
  result.innerHTML = `
    <div style="height:100vh; display:flex; justify-content:center; align-items:center; flex-direction:column; background:linear-gradient(to right, #ff758c, #ff7eb3); text-align:center;">
      
      <h1 style="color:white; font-size:50px;">😍 I KNEW IT!!! 😍</h1>

<p style="color:white; font-size:24px;">
I knew you would say yes 💕<br><br>
I love you sooo much Subhana ❤️<br>
You just made me the happiest person alive 🥺💖
</p>

<h2 style="color:white;">
✨ This is just the beginning of our beautiful story ✨
</h2>

      <button id="backBtn" style="margin-top:20px; padding:10px 20px; border:none; border-radius:10px; cursor:pointer;">
        ⬅ Back
      </button>

    </div>
  `;

  document.body.appendChild(result);

  // ⬅ back button working
  document.getElementById("backBtn").addEventListener("click", () => {
    result.remove();
    document.querySelector(".container").style.display = "block";
    loveMusic.pause();
  });
});

// 💖 hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.classList.add("heart");

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 10) + "px";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);