// زر الفهرس على الموبايل
const nav = document.querySelector("nav");
const btn = document.querySelector(".menu-btn");
btn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});

// زر إظهار الإجابة وإخفائها
document.querySelectorAll(".qa button").forEach((b) => {
  const answer = b.nextElementSibling;
  b.addEventListener("click", () => {
    answer.hidden = !answer.hidden;
    b.setAttribute("aria-expanded", !answer.hidden);
    b.textContent = answer.hidden ? "أظهر الإجابة" : "أخفِ الإجابة";
  });
});

// إغلاق الفهرس بعد اختيار جزء على الموبايل
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    nav.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
  }
});
