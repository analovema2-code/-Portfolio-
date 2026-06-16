    // Password Toggle

    const togglePassword =
    document.getElementById("togglePassword");

    const password =
    document.getElementById("password");

    togglePassword.addEventListener("click", () => {

      const type =
      password.getAttribute("type") === "password"
      ? "text"
      : "password";

      password.setAttribute("type", type);

      togglePassword.classList.toggle("fa-eye");
      togglePassword.classList.toggle("fa-eye-slash");

    });

    // Login Button Animation

    const loginBtn =
    document.getElementById("loginBtn");

    loginBtn.addEventListener("click", () => {

      loginBtn.innerHTML =
      `<i class="fa-solid fa-spinner fa-spin"></i> Authenticating...`;

      setTimeout(() => {

        loginBtn.innerHTML =
        `<i class="fa-solid fa-check"></i> Access Granted`;

        loginBtn.style.background =
        "linear-gradient(135deg,#10b981,#06b6d4)";

      }, 2500);

    });