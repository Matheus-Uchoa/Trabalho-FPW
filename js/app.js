// Interacoes principais: menu responsivo, alternancia de tema e validacao do formulario.

const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Menu responsivo em telas menores.
menuToggle.addEventListener("click", () => {
  const isOpen = body.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    body.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Tema claro/escuro com persistencia simples.
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "dark") {
  body.classList.add("theme-dark");
  themeToggle.setAttribute("aria-pressed", "true");
  themeToggle.textContent = "Tema claro";
}

themeToggle.addEventListener("click", () => {
  const isDark = body.classList.toggle("theme-dark");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "Tema claro" : "Tema escuro";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Validacao do formulario e simulacao de envio.
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    showStatus("Por favor, preencha todos os campos.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showStatus("Informe um e-mail valido, exemplo: usuario@dominio.com.", "error");
    return;
  }

  form.reset();
  showStatus("Mensagem enviada com sucesso!", "success");
});

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
}
