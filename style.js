const authWrapper = document.getElementById("authWrapper");
const registerBtn = document.querySelector(".register-trigger");
const loginBtn = document.querySelector(".login-trigger");

// Toggle to QR registration
registerBtn.addEventListener("click", (e) => {
    e.preventDefault();
    authWrapper.classList.add("toggled");
});

// Toggle back to login
loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    authWrapper.classList.remove("toggled");
});

// Generate QR Code
new QRCode(document.getElementById("qrCode"), {
    text: "https://your-university-lms.com/mobile-register",
    width: 180,
    height: 180
});
