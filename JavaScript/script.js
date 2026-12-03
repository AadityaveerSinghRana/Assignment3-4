const themeBtn = document.getElementById("themeBtn");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const playNowBtn = document.getElementById("playNowBtn");
const playBotsBtn = document.getElementById("playBotsBtn");
const ctaSignupBtn = document.getElementById("ctaSignupBtn");
const ctaGuestBtn = document.getElementById("ctaGuestBtn");
const popupBox = document.getElementById("popupBox");
const popupTitle = document.getElementById("popupTitle");
const popupDesc = document.getElementById("popupDesc");
const userInput = document.getElementById("userInput");
const confirmBtn = document.getElementById("confirmBtn");
const closeBtn = document.getElementById("closeBtn");
let currentAction = "";

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  themeBtn.textContent = document.body.classList.contains("dark-mode")
    ? "Light Mode"
    : "Dark Mode";
});

function openPopup(title, description, action) {
  popupTitle.textContent = title;
  popupDesc.textContent = description;
  currentAction = action;
  userInput.value = "";
  popupBox.classList.add("is-open");
  popupBox.setAttribute("aria-hidden", "false");
  userInput.focus();
}

function closePopup() {
  popupBox.classList.remove("is-open");
  popupBox.setAttribute("aria-hidden", "true");
}

loginBtn.addEventListener("click", function () {
  openPopup("Log In to Chess.com", "Enter your username to log in:", "Log In");
});

signupBtn.addEventListener("click", function () {
  openPopup("Create Free Account", "Choose a username to sign up:", "Sign Up");
});

ctaSignupBtn.addEventListener("click", function () {
  openPopup("Create Free Account", "Choose a username to sign up:", "Sign Up");
});

playNowBtn.addEventListener("click", function () {
  openPopup("Play Chess Online", "Enter a player name to start a match:", "Play Online");
});

playBotsBtn.addEventListener("click", function () {
  openPopup("Play Against Bots", "Enter your name to challenge a chess bot:", "Play Bots");
});

ctaGuestBtn.addEventListener("click", function () {
  alert("Starting a quick guest match! Good luck on the board.");
});

document.querySelectorAll(".btn-card").forEach(function (button) {
  button.addEventListener("click", function () {
    alert("Opening section: " + button.dataset.feature);
  });
});

confirmBtn.addEventListener("click", function () {
  const name = userInput.value.trim();

  if (name === "") {
    alert("Please enter a username first!");
    userInput.focus();
    return;
  }

  closePopup();
  alert("Welcome, " + name + "! You selected: " + currentAction);
});

closeBtn.addEventListener("click", closePopup);

popupBox.addEventListener("click", function (event) {
  if (event.target === popupBox) {
    closePopup();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && popupBox.classList.contains("is-open")) {
    closePopup();
  }
});
