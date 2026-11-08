// Giỏ hàng lưu ở sessionStorage (mất khi đóng tab) - CRUD ngay trên trình duyệt,
// chưa đụng tới Firestore. Chỉ khi "Đặt hàng" ở cart.html mới ghi thành đơn hàng thật.

const CART_KEY = "cart";

function getCartItems() {
  return JSON.parse(sessionStorage.getItem(CART_KEY)) || [];
}

function saveCartItems(items) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(items));
}

// Create: thêm sản phẩm vào giỏ, nếu đã có thì cộng dồn số lượng
function addToCart(product) {
  const items = getCartItems();
  const existing = items.find((item) => item.productId === product.productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ ...product, quantity: 1 });
  }

  saveCartItems(items);
}

// Update: đổi số lượng 1 sản phẩm trong giỏ, số lượng <= 0 thì xoá luôn
function updateCartQuantity(productId, quantity) {
  const items = getCartItems()
    .map((item) => (item.productId === productId ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);

  saveCartItems(items);
}

// Delete: bỏ 1 sản phẩm khỏi giỏ
function removeFromCart(productId) {
  saveCartItems(getCartItems().filter((item) => item.productId !== productId));
}

// Xoá sạch giỏ hàng (dùng sau khi đặt hàng thành công)
function clearCart() {
  sessionStorage.removeItem(CART_KEY);
}

window.getCartItems = getCartItems;
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
