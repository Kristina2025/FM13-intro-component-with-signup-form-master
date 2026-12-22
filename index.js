const signUpForm = document.getElementById("signup-form");
const allInputEls = document.querySelectorAll("input");
const valid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

signUpForm.addEventListener("submit", function (e) {
  e.preventDefault();
  let firstIvalidInput = null;
  for (let inpt of allInputEls) {
    inpt.setAttribute("aria-ivalid", false);
    const errImgEl = inpt.nextElementSibling;
    const errMsgEl = inpt.parentElement.nextElementSibling;
    errImgEl.hidden = true;
    errMsgEl.hidden = true;
    if (!inpt.value.trim()) {
      if (!firstIvalidInput) {
        firstIvalidInput = inpt;
      }
      inpt.setAttribute("aria-ivalid", true);
      const errMsg =
        inpt.name
          .split("-")
          .map((el) => el[0].toUpperCase() + el.slice(1))
          .join(" ") + " cannot be empty";
      errImgEl.hidden = false;
      errMsgEl.innerText = errMsg;
      errMsgEl.hidden = false;
    } else if (inpt.id === "email" && !valid(inpt.value)) {
      if (!firstIvalidInput) {
        firstIvalidInput = inpt;
      }
      inpt.setAttribute("aria-ivalid", true);
      const errMsg = "Looks like this is not an email";
      errImgEl.hidden = false;
      errMsgEl.innerText = errMsg;
      errMsgEl.hidden = false;
    }
  }
  firstIvalidInput.focus();
});

// TODO: try to simplify this function. There's too much repetition
