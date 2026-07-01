const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = form.querySelector(".form-message");
    if (message) {
      message.textContent = "Hvala vam. Obrazac je spreman za povezivanje s email/newsletter alatom.";
    }
    form.reset();
  });
});

const cookieBanner = document.querySelector("[data-cookie-banner]");
const cookieChoice = localStorage.getItem("coaching_template_cookie_choice");

if (cookieBanner && !cookieChoice) {
  cookieBanner.classList.add("is-visible");
}

document.querySelectorAll("[data-cookie-accept], [data-cookie-decline]").forEach((button) => {
  button.addEventListener("click", () => {
    localStorage.setItem("coaching_template_cookie_choice", button.hasAttribute("data-cookie-accept") ? "accepted" : "declined");
    cookieBanner?.classList.remove("is-visible");
  });
});
