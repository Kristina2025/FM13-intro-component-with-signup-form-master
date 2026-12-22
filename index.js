const signUpForm = document.getElementById("signup-form");
const allInputEls = document.querySelectorAll("input");

const valid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

signUpForm.addEventListener("submit", function (e) {
  e.preventDefault();
  for (let inpt of allInputEls) {
    if (!inpt.value.trim()) {
      const errImg = inpt.nextElementSibling;
      const errMsg = inpt.parentElement.nextElementSibling;
      errImg.hidden = false;
      errMsg.hidden = false;
    } else if (inpt.id === "email" && !valid(inpt.value.trim())) {
      const errImg = inpt.nextElementSibling;
      const errMsg = inpt.parentElement.nextElementSibling.nextElementSibling;
      errImg.hidden = false;
      errMsg.hidden = false;
    }
  }
});
