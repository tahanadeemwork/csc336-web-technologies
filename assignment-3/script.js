// Shared by every page: the cart, kept in memory and saved in localStorage
// so it is still there when the visitor moves to another page.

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

updateCartCount();
