// Shared by every page: the cart, the login state and the navbar.

// ---------- Cart: kept in memory and saved in localStorage ----------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Total number of items in the cart, shown in the header
function updateCartCount() {
  const count = cart.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);

  document.getElementById("cartCount").textContent = count;
}

function addToCart(product, quantity) {
  const existing = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existing) {
    existing.quantity = existing.quantity + quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
    });
  }

  saveCart();
}

// 6450 becomes "Rs. 6,450.00"
function formatPrice(amount) {
  return "Rs. " + amount.toLocaleString("en-US", { minimumFractionDigits: 2 });
}

// ---------- Login: the token the server gives us is kept in localStorage ----------
function getToken() {
  return localStorage.getItem("token");
}

function getUserName() {
  return localStorage.getItem("userName");
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
}

// Navbar: "Login | Register" when logged out, "Hi, Name | Logout" when logged in
function updateAccountLinks() {
  const box = document.getElementById("accountLinks");
  box.innerHTML = "";

  if (getToken()) {
    const hello = document.createElement("span");
    hello.className = "nav-link";
    hello.textContent = "Hi, " + getUserName();

    const logoutLink = document.createElement("a");
    logoutLink.className = "nav-link";
    logoutLink.href = "#";
    logoutLink.textContent = "Logout";
    logoutLink.addEventListener("click", function (event) {
      event.preventDefault();
      logout();
      window.location.href = "index.html";
    });

    box.append(hello, logoutLink);
  } else {
    box.innerHTML =
      '<a class="nav-link" href="login.html">Login</a>' +
      '<a class="nav-link" href="register.html">Register</a>';
  }
}

updateCartCount();
updateAccountLinks();
