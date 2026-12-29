
// MAANSOOR - Website functionality

document.addEventListener("DOMContentLoaded", function () {

  const languageSelect = document.getElementById("language");

  function changeLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-en]").forEach(function (element) {
      element.textContent =
        language === "so"
          ? element.dataset.so
          : element.dataset.en;
    });

    localStorage.setItem("maansoorLanguage", language);
  }

  if (languageSelect) {
    const savedLanguage =
      localStorage.getItem("maansoorLanguage") || "en";

    languageSelect.value = savedLanguage;
    changeLanguage(savedLanguage);

    languageSelect.addEventListener("change", function () {
      changeLanguage(this.value);
    });
  }

  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("MAANSOOR login will be activated after secure authentication is connected.");
    });
  }

  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("MAANSOOR registration will be activated after database setup.");
    });
  }

  function googleNotice() {
    alert("Google sign-in will be activated after Supabase and Google OAuth setup.");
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
  alert("MAANSOOR QR Cards section is opening soon!");
}
