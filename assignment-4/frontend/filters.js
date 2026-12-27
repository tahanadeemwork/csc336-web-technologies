// Store tools from the mid term: live search and price sort.
// (The category filter is done in CSS, so it needs no code here.)
// setupStoreTools() is called by products.js after the cards exist.

function setupStoreTools() {
  const searchBox = document.getElementById("searchBox");
  const sortButton = document.getElementById("sortButton");
  const grid = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");
  const radios = document.querySelectorAll('input[name="category"]');

  // Search + category: a card shows only if it matches both
  function updateGrid() {
    const text = searchBox.value.toLowerCase().trim();
    const cards = grid.querySelectorAll(".col");

    cards.forEach(function (card) {
      const name = card.querySelector(".product-name").textContent.toLowerCase();
      if (name.includes(text)) {
        card.classList.remove("d-none"); // matches the search
      } else {
        card.classList.add("d-none"); // does not match the search
      }
    });

    // Count the cards that are really visible (the category filter in CSS
    // may have hidden some of them too)
    let visible = 0;
    cards.forEach(function (card) {
      if (getComputedStyle(card).display !== "none") {
        visible++;
      }
    });

    if (visible === 0) {
      grid.classList.add("d-none");
      noResults.classList.remove("d-none");
    } else {
      grid.classList.remove("d-none");
      noResults.classList.add("d-none");
    }
  }

  searchBox.addEventListener("input", updateGrid);
  radios.forEach(function (radio) {
    radio.addEventListener("change", updateGrid);
  });

  // Sort by price: first click low to high, next click high to low, ...
  // Each card carries its price in data-price, taken from products.json
  let ascending = true;

  sortButton.addEventListener("click", function () {
    const list = Array.from(grid.children);

    list.sort(function (a, b) {
      if (ascending) {
        return Number(a.dataset.price) - Number(b.dataset.price);
      }
      return Number(b.dataset.price) - Number(a.dataset.price);
    });

    // appendChild moves the existing card to the end, so after the loop
    // the cards are in the new order
    list.forEach(function (card) {
      grid.appendChild(card);
    });

    sortButton.textContent = ascending ? "Price: low to high" : "Price: high to low";
    ascending = !ascending;
  });
}
