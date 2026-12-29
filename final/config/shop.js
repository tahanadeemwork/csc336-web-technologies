const N = 9;

module.exports = {
  N: N,
  PRODUCT_COUNT: (N % 5) + 8,
  MAX_PRODUCT_QUANTITY: (N % 5) + 3,
  FREE_SHIPPING_THRESHOLD: N * 100,
};
