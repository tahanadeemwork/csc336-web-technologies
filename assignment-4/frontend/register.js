// Register page: check the form, then send it to POST /api/auth/register

const form = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");
const errorMessage = document.getElementById("errorMessage");

const rules = [
  { id: "name", pattern: /^[A-Za-z ]{3,}$/ },
  { id: "email", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  { id: "password", pattern: /^.{6,}$/ },
];

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  successMessage.classList.add("d-none");
  errorMessage.classList.add("d-none");

  let allValid = true;

  rules.forEach(function (rule) {
    const input = document.getElementById(rule.id);
    const valid = rule.pattern.test(input.value.trim());
    input.classList.toggle("is-invalid", !valid);

    if (!valid) {
      allValid = false;
    }
  });

  if (!allValid) {
    return;
  }

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
      }),
    });

    const data = await response.json();

    if (response.status === 201) {
      successMessage.classList.remove("d-none");
      form.reset();
    } else {
      errorMessage.textContent = data.error; // for example: email already registered
      errorMessage.classList.remove("d-none");
    }
  } catch (error) {
    errorMessage.textContent = "Could not reach the server. Is it running?";
    errorMessage.classList.remove("d-none");
  }
});

rules.forEach(function (rule) {
  document.getElementById(rule.id).addEventListener("input", function (event) {
    event.target.classList.remove("is-invalid");
  });
});
