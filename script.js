// زر الفهرس على الموبايل
const nav = document.querySelector("nav");
const btn = document.querySelector(".menu-btn");
btn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
