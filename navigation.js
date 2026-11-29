const navigation = document.querySelector(".navigation");
const navToggle = navigation.querySelector(".nav-toggle");
const navLinks = document.getElementById(navToggle.getAttribute("aria-controls"));

function setNavigationExpanded(expanded) {
  navToggle.setAttribute("aria-expanded", String(expanded));
}

navToggle.addEventListener("click", () => {
  setNavigationExpanded(navToggle.getAttribute("aria-expanded") === "false");
});

navLinks.addEventListener("click", (event) => {
  if (!event.target.closest("a") || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  setNavigationExpanded(false);
});

navigation.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || navToggle.getAttribute("aria-expanded") !== "true" || !navToggle.offsetWidth) return;
  setNavigationExpanded(false);
  navToggle.focus();
});

navigation.classList.add("navigation-ready");
