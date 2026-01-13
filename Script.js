function showMood(mood) {
  const reactionText = {
    lazy: "Oh beauty, you feeling lazy today? Same. Let’s go soft and chill 💆‍♀️✨",
    fancy: "YASSS QUEEN 👑 it’s glow-up o’clock 💖💎",
    sad: "Aww baby 💔 you deserve all the softness today. Let’s pamper that pretty face 💕🌧"
  };

  const iconMap = {
    lazy: "images/lazy.png",
    fancy: "images/fancy.png",
    sad: "images/sad.png"
  };

  const moodReaction = document.getElementById("moodReaction");
  const moodIcon = document.getElementById("moodIcon");
  const dingSound = document.getElementById("dingSound");

  moodReaction.textContent = reactionText[mood];
  moodIcon.src = iconMap[mood];
  moodIcon.classList.remove("show");
  void moodIcon.offsetWidth;
  moodIcon.classList.add("show");

  if (dingSound) {
    dingSound.currentTime = 0;
    dingSound.play();
  }
}

function generateRecommendations() {
  const skinType = document.getElementById('skinType').value;
  const budget = document.getElementById('budget').value;

  let cleanser, serum, moisturizer, spf, extras;

  if (skinType === 'dry') {
    cleanser = 'Hydrating Aloe Vera Gel Cleanser 🧼 (Gentle, moisture-preserving)';
    serum = 'Hyaluronic Acid Serum 💧 (Boosts hydration)';
    moisturizer = 'Ceramide Enriched Moisturizer 🧴 (Lock in moisture)';
  } else if (skinType === 'oily') {
    cleanser = 'Salicylic Acid Cleanser 🧼 (Deep pore cleansing)';
    serum = 'Niacinamide Serum 💧 (Balances sebum production)';
    moisturizer = 'Oil-Free Mattifying Moisturizer 🧴 (Hydrates without greasiness)';
  } else if (skinType === 'acne-prone') {
    cleanser = 'Tea Tree Oil Face Wash 🧼 (Fights acne, calms skin)';
    serum = 'Niacinamide or Retinol Serum 💧 (Controls breakouts)';
    moisturizer = 'Non-comedogenic Gel Moisturizer 🧴 (Hydrates without clogging pores)';
  } else if (skinType === 'sensitive') {
    cleanser = 'Fragrance-Free Gentle Cleanser 🧼';
    serum = 'Calming Vitamin C Serum 💧 (Brightens & reduces irritation)';
    moisturizer = 'Soothing Barrier Cream 🧴';
  } else {
    cleanser = 'Gentle Daily Cleanser 🧼';
    serum = 'Hydrating Glow Serum 💧';
    moisturizer = 'Daily Moisturizer 🧴';
  }

  spf = 'Broad Spectrum SPF 50 ☀️ (UV protection, non-greasy)';
  extras = 'Hydrating Face Mask 💖 | Spot Treatment Gel ✨';

  const recommendationsDiv = document.getElementById('recommendations');
  recommendationsDiv.innerHTML = `
    <div class="recommendation-card">
      <h3>🧼 Cleanser</h3>
      <p>${cleanser}</p>
    </div>
    <div class="recommendation-card">
      <h3>💧 Serum</h3>
      <p>${serum}</p>
    </div>
    <div class="recommendation-card">
      <h3>🧴 Moisturizer</h3>
      <p>${moisturizer}</p>
    </div>
    <div class="recommendation-card">
      <h3>☀️ SPF</h3>
      <p>${spf}</p>
    </div>
    <div class="recommendation-card">
      <h3>Optional Extras</h3>
      <p>${extras}</p>
    </div>
  `;
}
