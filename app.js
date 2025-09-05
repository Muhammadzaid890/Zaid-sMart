// Step handling
const locationStep = document.getElementById("locationStep");
const authStep = document.getElementById("authStep");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

// Buttons
document.getElementById("allowLocation").addEventListener("click", () => {
  locationStep.classList.add("hidden");
  authStep.classList.remove("hidden");
});

document.getElementById("manualLocation").addEventListener("click", () => {
  locationStep.classList.add("hidden");
  authStep.classList.remove("hidden");
});

document.getElementById("loginBtn").addEventListener("click", () => {
  authStep.classList.add("hidden");
  loginForm.classList.remove("hidden");
});

document.getElementById("signupBtn").addEventListener("click", () => {
  authStep.classList.add("hidden");
  signupForm.classList.remove("hidden");
});

document.getElementById("toSignup").addEventListener("click", () => {
  loginForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
});

document.getElementById("toLogin").addEventListener("click", () => {
  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
});

// Fake accounts storage
let users = JSON.parse(localStorage.getItem("users")) || [
  { email: "admin@zaid.com", password: "12345", role: "admin" },
  { email: "user@test.com", password: "12345", role: "user" }
];

// Signup
function createAccount() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  // Check duplicate
  if (users.find(u => u.email === email)) {
    alert("Email already registered!");
    return;
  }

  users.push({ email, password, role: "user" });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created successfully! Please login.");

  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
}

// Login
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  // Save current user in localStorage
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert(`Welcome ${user.role === "admin" ? "Admin" : "User"}!`);

  // Redirect based on role
  if (user.role === "admin") {
    window.location.href = "post.html"; // Admin: My Ads + Post + All Ads
  } else {
    window.location.href = "allads.html"; // Normal user: Only All Ads
  }
}




