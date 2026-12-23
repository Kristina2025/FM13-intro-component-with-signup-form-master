const signUpForm = document.getElementById("signup-form");
const allInputEls = document.querySelectorAll("input");
const valid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

signUpForm.addEventListener("submit", function (e) {
  e.preventDefault();
  let firstIvalidInput = null;
  let allValid = true;

  for (let inpt of allInputEls) {
    const errImgEl = inpt.nextElementSibling;
    const errMsgEl = inpt.parentElement.nextElementSibling;
    showError(inpt, errImgEl, errMsgEl, false);

    const isInputFilled = inpt.value.trim();
    const isEmailValid = valid(inpt.value);
    if (!isInputFilled || (inpt.id === "email" && !isEmailValid)) {
      allValid = false;
      errMsgEl.innerText =
        inpt.id == "email" && isInputFilled
          ? getErrorMsg(inpt, "ivalid-email")
          : getErrorMsg(inpt, "empty-input");
      if (!firstIvalidInput) {
        firstIvalidInput = inpt;
      }
      showError(inpt, errImgEl, errMsgEl, true);
    }
  }
  if (allValid) signUpForm.reset();
  if (firstIvalidInput) firstIvalidInput.focus();
});

// TODO: try to simplify this function. There's too much repetition
function getErrorMsg(inpt, errType) {
  let errMsg;
  if (errType === "empty-input") {
    errMsg =
      inpt.name
        .split("-")
        .map((el) => el[0].toUpperCase() + el.slice(1))
        .join(" ") + " cannot be empty";
  } else if (errType === "ivalid-email") {
    errMsg = "Looks like this is not an email";
  }
  console.log(errMsg);
  return errMsg;
}

function showError(inpt, errImgEl, errMsgEl, show) {
  if (!show) inpt.removeAttribute("aria-invalid");
  else inpt.setAttribute("aria-invalid", true);
  errImgEl.hidden = !show;
  errMsgEl.hidden = !show;
}
