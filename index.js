
const registerBtn = document.getElementById("registerBtn");
const loginPopup = document.getElementById("loginPopup");
const loginBtn = document.getElementById("loginBtn");
const successBox = document.getElementById("successBox");
const homeSection = document.getElementById("home");

// OPEN LOGIN POPUP
registerBtn.onclick = () => {
    loginPopup.style.display = "flex";
};

// LOGIN SUCCESS
loginBtn.onclick = () => {
    loginPopup.style.display = "none";      // close popup
    successBox.style.display = "block";      // show success

    setTimeout(() => {
        successBox.style.display = "none";   // hide success
        window.location.href = "index1.html";
    }, 1000);
};
