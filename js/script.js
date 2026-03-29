// show password
document.querySelectorAll(".password-field span").forEach(icon => {
  icon.addEventListener("click", () => {
    const input = icon.previousElementSibling;
    input.type = input.type === "password" ? "text" : "password";
  });
});

// fake login
function login() {
  alert("Login berhasil!");
  window.location.href = "index.html";
}