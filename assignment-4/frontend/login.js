// Login page: send the email and password to POST /api/auth/login.
// On success the server returns a token, which we keep in localStorage.

const form = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

const rules = [
  { id: "email", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  { id: "password", pattern: /^.+$/ },
];

form.addEventListener("submit", async function (event) {
  event.preventDefault();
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
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
      }),
    });

    const data = await response.json();

    if (response.status === 200) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.name);
      window.location.href = "index.html"; // logged in: go to the shop
    } else {
      errorMessage.textContent = data.error; // for example: wrong email or password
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
