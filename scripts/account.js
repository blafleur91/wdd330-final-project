import utils from "./utils.mjs";
import { validateEmail } from "./userValidation.mjs";

const utilities = new utils();
utilities.init();

const accountForm = document.getElementById("account-form");
const emailInput = document.getElementById("uEmail");
const emailMessage = document.getElementById("email-message");
const username = document.getElementById("uName");
const password = document.getElementById("password");
const submitButton = document.getElementById("form-button");

accountForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const result = await validateEmail(emailInput.value);

    // console.log(result);
    if (result === null) {
        emailMessage.textContent = "Email Validation Attempt failed. Please try again later.";
    } else if (result.format_valid === false) {
        emailMessage.textContent = "Please enter a valid email address.";
    } else if (result.disposable === true) {
        emailMessage.textContent = "Temporary email addresses are not considered valid.";
    } else {
        emailMessage.textContent = "Your email is valid. Your account has been created. You may now select sets to show you have collected them"
        const account = {username: username.value, email: emailInput.value, password: password.value};
        localStorage.setItem("account", JSON.stringify(account));
        submitButton.disabled;
    }
});

