// Home page: ask the server for the products (GET /api/products) and build the grid

const grid = document.getElementById("productGrid");
let products = [];

// A product is "Premium" if it costs more than N x 100 = 9 x 100 = 900
const PREMIUM_LIMIT = 900;

// One product object becomes one card.
// The category becomes a class (tops, bottoms, accessories) so the CSS filter works,
// and the price goes into data-price so the sort button can read it.
function makeCard(product) {
  let priceHtml = `<p class="price">${formatPrice(product.price)}</p>`;

  if (product.oldPrice) {
    const percent = Math.round((1 - product.price / product.oldPrice) * 100);
    priceHtml = `
      <p class="price">
        <span class="badge text-bg-dark">${percent}% OFF</span>
        <s>${formatPrice(product.oldPrice)}</s> ${formatPrice(product.price)}
      </p>`;
  }

  let premiumHtml = "";
  if (product.price > PREMIUM_LIMIT) {
    premiumHtml = '<span class="premium-label">Premium</span>';
  }

  return `
    <div class="col ${product.category}" data-price="${product.price}">
      <div class="card border-0">
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" class="card-img-top" alt="${product.name}" />
        </a>
        <div class="card-body text-center px-0">
          ${premiumHtml}
          <h3 class="product-name">
            <a href="product.html?id=${product.id}">${product.name}</a>
          </h3>
          ${priceHtml}
          <button type="button" class="btn btn-outline-dark btn-sm w-100 add-btn" data-id="${product.id}">
            ADD TO CART
          </button>
        </div>
      </div>
    </div>`;
}

async function loadProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("The server answered " + response.status);
    }

    products = await response.json();
    grid.innerHTML = products.map(makeCard).join("");
    setupStoreTools(); // search and sort need the cards to exist first
  } catch (error) {
    grid.innerHTML = "<p>Sorry, the products could not be loaded.</p>";
  }
}

// One listener on the grid handles every Add to Cart button
grid.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-btn")) {
    const id = Number(event.target.dataset.id);
    const product = products.find(function (item) {
      return item.id === id;
    });

    addToCart(product, 1);
  }
});

loadProducts();
