const adsContainer = document.getElementById("allAdsContainer");

// Load all ads
async function loadAds() {
  try {
    const res = await fetch("http://localhost:5000/ads");
    const ads = await res.json();

    adsContainer.innerHTML = "";

    if (ads.length === 0) {
      adsContainer.innerHTML = "<p>No ads found!</p>";
      return;
    }

    ads.forEach((ad) => {
      const card = document.createElement("div");
      card.classList.add("ad-card");

      card.innerHTML = `
        <h3>${ad.title}</h3>
        <p>${ad.description}</p>
        <p><strong>Price:</strong> Rs ${ad.price}</p>
        ${ad.image ? `<img src="${ad.image}" alt="Ad Image" class="ad-img">` : ""}
        <button class="contact-btn">📲 Contact Seller</button>
      `;

      // Contact Seller button
      const contactBtn = card.querySelector(".contact-btn");
      contactBtn.addEventListener("click", () => {
        if (ad.seller) {
          window.open(`https://wa.me/${ad.seller}`, "_blank");
        } else {
          alert("Seller number not available");
        }
      });

      adsContainer.appendChild(card);
    });
  } catch (err) {
    console.error("Error loading ads:", err);
  }
}

// Logout button
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
}

// Page load pe ads fetch karo
loadAds();





// main tittle All Ads

// Typing Effect
function typeEffect(element, text, speed) {
  let i = 0;
  element.textContent = "";
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

window.addEventListener("load", () => {
  const nameEl = document.querySelector(".name");
  const taglineEl = document.querySelector(".tagline");

  nameEl.textContent = "";
  taglineEl.textContent = "";

  typeEffect(nameEl, "ALL ADS", 100);

  setTimeout(() => {
    typeEffect(taglineEl, "One mart, endless choices for your needs!", 60);
  }, 2000);
});

