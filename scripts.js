/*
  Mind Mela: Registration form link
  -----------------------------
  To attach your own form, update the value below to your registration form URL.
  For example: "https://forms.gle/your-google-form-id"
*/

const registrationFormUrl = "https://example.com/your-form-link";

function setRegistrationLink() {
  const registerButton = document.getElementById("registerButton");
  const formLinkOutput = document.getElementById("formLink");

  if (!registerButton || !formLinkOutput) return;

  registerButton.href = registrationFormUrl;
  formLinkOutput.textContent = registrationFormUrl;
}

window.addEventListener("DOMContentLoaded", setRegistrationLink);
