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
    hideError(inpt, errImgEl, errMsgEl, true);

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
      hideError(inpt, errImgEl, errMsgEl, false);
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

function hideError(inpt, errImgEl, errMsgEl, isHidden) {
  if (isHidden) inpt.removeAttribute("aria-invalid");
  else inpt.setAttribute("aria-invalid", false);
  errImgEl.hidden = isHidden;
  errMsgEl.hidden = isHidden;
}
