const navItems = document.querySelectorAll("nav li");
const sections = document.querySelectorAll("section");
const buttons = document.querySelectorAll("button[data-target]");

function showSection(id) {
  sections.forEach(sec => {
    sec.classList.remove("active");
    if (sec.id === id) sec.classList.add("active");
  });
  navItems.forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-target") === id);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navItems.forEach(item => {
  item.addEventListener("click", () => showSection(item.dataset.target));
});

buttons.forEach(btn => {
  btn.addEventListener("click", () => showSection(btn.dataset.target));
});
