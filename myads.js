const myAdsContainer = document.getElementById("myAdsContainer");
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
  myAdsContainer.innerHTML = "<p>Please login to see your ads.</p>";
} else {
  async function loadMyAds() {
    try {
      const res = await fetch("http://localhost:5000/ads");
      const ads = await res.json();

      myAdsContainer.innerHTML = "";

      // Sirf current user ke ads filter karo
      const userAds = ads.filter((ad) => ad.seller === currentUser.email);

      if (userAds.length === 0) {
        myAdsContainer.innerHTML = "<p>No ads posted yet!</p>";
        return;
      }

      userAds.forEach((ad) => {
        const card = document.createElement("div");
        card.classList.add("ad-card");

        card.innerHTML = `
          <h3>${ad.title}</h3>
          <p>${ad.description}</p>
          <p><strong>Price:</strong> Rs ${ad.price}</p>
          ${ad.image ? `<img src="${ad.image}" alt="Ad Image" class="ad-img">` : ""}
          <button class="delete-btn">🗑 Delete</button>
        `;

        // Delete button
        card.querySelector(".delete-btn").addEventListener("click", async () => {
          try {
            const res = await fetch(`http://localhost:5000/ads/${ad.id}`, {
              method: "DELETE",
            });

            if (res.ok) {
              alert("Ad deleted successfully!");
              loadMyAds();
            } else {
              alert("Failed to delete ad!");
            }
          } catch (err) {
            console.error("Error deleting ad:", err);
          }
        });

        myAdsContainer.appendChild(card);
      });
    } catch (err) {
      console.error("Error loading my ads:", err);
    }
  }

  loadMyAds();
}

// Logout button
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
}


// ===== Logout =====
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
}

// ===== Typing Effect =====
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

  if (nameEl && taglineEl) {
    nameEl.textContent = "";
    taglineEl.textContent = "";

    typeEffect(nameEl, "MY ADS", 100);

    setTimeout(() => {
      typeEffect(taglineEl, "One mart, endless choices for your needs!", 60);
    }, 2000);
  }
});
