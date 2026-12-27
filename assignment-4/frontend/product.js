// Product page: ask the server for one product (GET /api/products/3),
// where 3 comes from the address, e.g. product.html?id=3

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id")) || 1;

async function loadProduct() {
  try {
    const response = await fetch("/api/products/" + id);

    if (!response.ok) {
      showError(); // 404: no such product, 400: bad id
      return;
    }

    const product = await response.json();

    document.title = product.name + " - NOIR";
    document.getElementById("productImage").src = product.image;
    document.getElementById("productImage").alt = product.name;
    document.getElementById("productName").textContent = product.name.toUpperCase();
    document.getElementById("productPrice").textContent = formatPrice(product.price);
    document.getElementById("productDescription").textContent = product.description;

    document.getElementById("addButton").addEventListener("click", function () {
      let quantity = Number(document.getElementById("quantity").value);
      if (!Number.isInteger(quantity) || quantity < 1) {
        quantity = 1;
      }

      addToCart(product, quantity);
      document.getElementById("addedMessage").classList.remove("d-none");
    });
  } catch (error) {
    showError();
  }
}

function showError() {
  document.getElementById("productView").classList.add("d-none");
  document.getElementById("productError").classList.remove("d-none");
}

loadProduct();
