// StudyVerse Authentication Tabs

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

// Show Login Form
loginTab.addEventListener("click", function () {
    loginForm.hidden = false;
    signupForm.hidden = true;

    loginTab.classList.add("active");
    signupTab.classList.remove("active");
});

// Show Sign Up Form
signupTab.addEventListener("click", function () {
    signupForm.hidden = false;
    loginForm.hidden = true;

    signupTab.classList.add("active");
    loginTab.classList.remove("active");
});

// =====================================
// STUDYVERSE - LOGIN AND SIGNUP
// =====================================

// LOGIN FORM
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (email && password) {

        window.location.href = "dashboard.html";

    }

});


// SIGNUP FORM
signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    if (name && email && password) {

        window.location.href = "dashboard.html";

    }

});