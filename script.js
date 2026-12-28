
// HIDORA - Initial JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // Login form
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("HIDORA login will be activated when we connect our database.");
    });
  }

  // Registration form
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("HIDORA registration will be activated when we connect our database.");
    });
  }

});

