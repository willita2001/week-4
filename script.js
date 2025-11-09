// Dark/Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});
window.onload = () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }
};
// Toggle dropdown menu
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});


// Clock
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString();
  document.getElementById("clock").textContent = time;
}
setInterval(updateClock, 1000);
updateClock();

// Form Validation
document.getElementById("userForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const emailMsg = document.getElementById("emailMsg");
  const passwordMsg = document.getElementById("passwordMsg");

  emailMsg.textContent = /\S+@\S+\.\S+/.test(email) ? "Valid Email" : "Invalid Email";
  passwordMsg.textContent = password.length >= 6 ? "Strong Password" : "Weak Password";
});

// Search Filter
document.getElementById("searchInput").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const items = document.querySelectorAll("#itemsList li");
  items.forEach((item) => {
    item.style.display = item.textContent.toLowerCase().includes(value) ? "block" : "none";
  });
});
