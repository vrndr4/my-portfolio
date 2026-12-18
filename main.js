// tombolTema = button toggle theme, namanya tombolTema
const tombolTema = document.querySelector(".theme-toggle");

function perbaruiIkon() {
  if (document.body.classList.contains("dark")) {
    tombolTema.textContent = "☀️";
  } else {
    tombolTema.textContent = "🌙";
  }
}

const temaTersimpan = localStorage.getItem("tema");

if (temaTersimpan === "dark") {
  document.body.classList.add("dark");
}

perbaruiIkon();

tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("tema", "dark");
  } else {
    localStorage.setItem("tema", "light");
  }

  perbaruiIkon();
});

// hamburger
const tombolMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

function perbaruiMenu() {
  if (menu.classList.contains("open")) {
    tombolMenu.textContent = "✕";
  } else {
    tombolMenu.textContent = "☰";
  }
}

tombolMenu.addEventListener("click", () => {
  menu.classList.toggle("open");
  perbaruiMenu();
});
