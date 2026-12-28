
// HIDORA - Website functionality

document.addEventListener("DOMContentLoaded", function () {

  // 1. English and Somali language switch
  const languageSelect = document.getElementById("language");

  function changeLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-en]").forEach(function (element) {
      element.textContent =
        language === "so"
          ? element.dataset.so
          : element.dataset.en;
    });

    localStorage.setItem("hidoraLanguage", language);
  }

  if (languageSelect) {
    const savedLanguage = localStorage.getItem("hidoraLanguage") || "en";
    languageSelect.value = savedLanguage;
    changeLanguage(savedLanguage);

    languageSelect.addEventListener("change", function () {
      changeLanguage(this.value);
    });
  }

  // 2. Email login - authentication will be connected later
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("HIDORA login will be activated after secure authentication is connected.");
    });
  }

  // 3. Account registration - database will be connected later
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("HIDORA registration will be activated after database setup.");
    });
  }

  // 4. Google sign-in placeholders
  function googleNotice() {
    alert("Google sign-in will be activated after we configure Supabase and Google OAuth.");
  }

  const googleLogin = document.getElementById("googleLogin");
  const googleRegister = document.getElementById("googleRegister");

  if (googleLogin) {
    googleLogin.addEventListener("click", googleNotice);
  }

  if (googleRegister) {
    googleRegister.addEventListener("click", googleNotice);
  }

});

function openQRSection() {
  alert("QR Cards section is opening soon!");
}

