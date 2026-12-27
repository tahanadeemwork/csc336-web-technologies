// Cart page: list the cart, change quantity, remove items, show the total,
// validate the checkout form and send the order to the server (POST /api/orders)

const cartBody = document.getElementById("cartBody");
const cartSection = document.getElementById("cartSection");
const emptyMessage = document.getElementById("emptyMessage");
const orderMessage = document.getElementById("orderMessage");
const loginMessage = document.getElementById("loginMessage");
const orderError = document.getElementById("orderError");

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

  // Ask the visitor to log in if they have not
  loginMessage.classList.toggle("d-none", Boolean(getToken()));

  cartBody.innerHTML = cart
    .map(function (item) {
      return `
        <tr>
          <td>${item.name}</td>
          <td>${formatPrice(item.price)}</td>
          <td>
            <input type="number" min="1" value="${item.quantity}" name="quantity"
              aria-label="Quantity for ${item.name}"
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

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // never let the browser submit the form itself
  orderError.classList.add("d-none");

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
    return; // invalid form: stop here, no order is sent
  }

  if (!getToken()) {
    loginMessage.classList.remove("d-none");
    return; // only a logged-in user can place an order
  }

  // The cart (only ids and quantities) and the shipping details go to the server
  const order = {
    items: cart.map(function (item) {
      return { id: item.id, quantity: item.quantity };
    }),
    shipping: {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      address: document.getElementById("address").value.trim(),
    },
  };

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify(order),
    });

    const data = await response.json();

    if (response.status === 201) {
      orderMessage.textContent =
        "Thank you, " + order.shipping.name + "! Your order has been placed. " +
        "Order number: " + data.orderId + ". Total: " + formatPrice(data.total);
      orderMessage.classList.remove("d-none");

      cart = [];
      saveCart();
      form.reset();
      renderCart();
    } else if (response.status === 401) {
      logout(); // the token is missing, wrong or expired
      updateAccountLinks();
      loginMessage.classList.remove("d-none");
    } else {
      orderError.textContent = data.error;
      orderError.classList.remove("d-none");
    }
  } catch (error) {
    orderError.textContent = "Could not reach the server. Is it running?";
    orderError.classList.remove("d-none");
  }
});

// Remove the red mark as soon as the visitor starts typing again
rules.forEach(function (rule) {
  document.getElementById(rule.id).addEventListener("input", function (event) {
    event.target.classList.remove("is-invalid");
  });
});

renderCart();
