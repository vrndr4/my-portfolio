const tombolTema = document.querySelector(".theme-toggle");

const temaTersimpan = localStorage.getItem("tema");

if (temaTersimpan === "dark") {
  document.body.classList.add("dark");
}

tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("tema", "dark");
  } else {
    localStorage.setItem("tema", "light");
  }
});
