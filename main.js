const tombolTema = document.querySelector(".theme-toggle");

tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
