const adForm = document.getElementById("adForm");

// ===== User check =====
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser) {
  alert("Please login first");
  window.location.href = "index.html";
}

// ===== Form submit =====
adForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Image ko Base64 me convert karo
  const fileInput = document.getElementById("adImage");
  let base64Image = "";

  if (fileInput && fileInput.files.length > 0) {
    const file = fileInput.files[0];
    base64Image = await toBase64(file);
  }

  // Ad object
  const ad = {
    id: Date.now(), // unique ID
    title: document.getElementById("adTitle").value.trim(),
    description: document.getElementById("adDescription").value.trim(),
    price: document.getElementById("adPrice").value.trim(),
    image: base64Image,
    seller: currentUser.email, // jo user login hai uska email
  };

  try {
    const res = await fetch("http://localhost:5000/ads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ad),
    });

    if (!res.ok) {
      throw new Error("Failed to post ad");
    }

    const data = await res.json();
    console.log("Ad saved:", data);

    alert("Ad posted successfully!");
    adForm.reset();
  } catch (err) {
    console.error("Error posting ad:", err);
    alert("Error while posting ad!");
  }
});

// ===== Convert File → Base64 =====
function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

// ===== Logout button =====
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
}






// MAin title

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

  typeEffect(nameEl, "POST YOUR ADS", 100);

  setTimeout(() => {
    typeEffect(taglineEl, "Postin Your Premium Ads!", 60);
  }, 2000);
});


