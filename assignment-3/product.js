// Product page: show the product whose id is in the address, e.g. product.html?id=3

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id")) || 1;

async function loadProduct() {
  try {
    const response = await fetch("products.json");
    const products = await response.json();

    const product = products.find(function (item) {
      return item.id === id;
    });

    if (!product) {
      showError();
      return;
    }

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
