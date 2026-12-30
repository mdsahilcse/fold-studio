const form = document.querySelector("form");
if (form) {
  const message = form.querySelector("textarea");
  message.oninput = () =>
    message.setCustomValidity(
      message.value.trim() ? "" : "Enter your project details.",
    );
  form.oninput = () =>
    (form.querySelector("output").textContent =
      "Demo form. Your details stay on this page.");
  form.onsubmit = (e) => {
    e.preventDefault();
    form.querySelector("output").textContent =
      "Your brief is complete. This demo does not send messages.";
  };
}
