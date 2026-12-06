// Cart page: list the cart, change quantity, remove items, show the total,
// and validate the checkout form

const cartBody = document.getElementById("cartBody");
const cartSection = document.getElementById("cartSection");
const emptyMessage = document.getElementById("emptyMessage");
const orderMessage = document.getElementById("orderMessage");

// Draw the whole cart again from the cart array
function renderCart() {
  if (cart.length === 0) {
    cartSection.classList.add("d-none");
    if (orderMessage.classList.contains("d-none")) {
      emptyMessage.classList.remove("d-none");
    }
    return;
  }

  cartSection.classList.remove("d-none");
  emptyMessage.classList.add("d-none");

  cartBody.innerHTML = cart
    .map(function (item) {
      return `
        <tr>
          <td>${item.name}</td>
          <td>${formatPrice(item.price)}</td>
          <td>
            <input type="number" min="1" value="${item.quantity}"
              class="form-control form-control-sm qty-input" data-id="${item.id}" />
          </td>
          <td>${formatPrice(item.price * item.quantity)}</td>
          <td>
            <button type="button" class="btn btn-outline-dark btn-sm remove-btn" data-id="${item.id}">
              Remove
            </button>
          </td>
        </tr>`;
    })
    .join("");

  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);

  document.getElementById("cartTotal").textContent = formatPrice(total);
}

// Change quantity
cartBody.addEventListener("change", function (event) {
  if (event.target.classList.contains("qty-input")) {
    const id = Number(event.target.dataset.id);
    let quantity = Number(event.target.value);
    if (!Number.isInteger(quantity) || quantity < 1) {
      quantity = 1;
    }

    const item = cart.find(function (item) {
      return item.id === id;
    });
    item.quantity = quantity;

    saveCart();
    renderCart();
  }
});

// Remove an item
cartBody.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove-btn")) {
    const id = Number(event.target.dataset.id);

    cart = cart.filter(function (item) {
      return item.id !== id;
    });

    saveCart();
    renderCart();
  }
});

// Checkout form: each field has a regular expression
const form = document.getElementById("checkoutForm");

const rules = [
  { id: "name", pattern: /^[A-Za-z ]{3,}$/ },
  { id: "email", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  { id: "phone", pattern: /^(\+92|0)3[0-9]{9}$/ },
  { id: "address", pattern: /^.{10,}$/ },
];

form.addEventListener("submit", function (event) {
  event.preventDefault(); // never let the browser submit the form itself

  let allValid = true;

  rules.forEach(function (rule) {
    const input = document.getElementById(rule.id);
    const valid = rule.pattern.test(input.value.trim());

    // is-invalid turns the border red and shows the error text under the field
    input.classList.toggle("is-invalid", !valid);

    if (!valid) {
      allValid = false;
    }
  });

  if (!allValid || cart.length === 0) {
    return; // invalid form: stop here, no order is placed
  }

  orderMessage.textContent =
    "Thank you, " +
    document.getElementById("name").value.trim() +
    "! Your order has been placed.";
  orderMessage.classList.remove("d-none");

  cart = [];
  saveCart();
  form.reset();
  renderCart();
});

// Remove the red mark as soon as the visitor starts typing again
rules.forEach(function (rule) {
  document.getElementById(rule.id).addEventListener("input", function (event) {
    event.target.classList.remove("is-invalid");
  });
});

renderCart();
