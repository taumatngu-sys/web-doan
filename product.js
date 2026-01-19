//  Xử lý thêm sản phẩm



function addToCart(productId, productName, productPrice, productImage) {
  // Đảm bảo cart đã được khởi tạo
  if (typeof cart === "undefined") {
    console.error("Cart chưa được khởi tạo!");
    showNotification("Có lỗi xảy ra, vui lòng thử lại!", "error");
    return;
  } // Ajouter un produit au panier
  function addToCart(id, name, price, image) {
    const cart = getCart();

    // Vérifier si le produit existe déjà
    const existingItem = cart.find((item) => item.id == id); // Utilise == au lieu de ===

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: id,
        name: name,
        price: price,
        image: image,
        quantity: 1,
      });
    }

    saveCart(cart);
    showNotification(`✓ ${name} đã thêm vào giỏ hàng!`);

    return false;
  }

  const product = {
    id: productId,
    name: productName,
    price: productPrice,
    image: productImage,
  };

  const success = cart.addItem(product);

  if (success) {
    // Lấy số lượng hiện tại trong giỏ
    const totalItems = cart.cart.reduce((sum, item) => sum + item.quantity, 0);

    // Hiển thị thông báo
    showNotification(
      `✓ Đã thêm "${productName}" vào giỏ hàng! (${totalItems} sản phẩm)`,
    );

    // Cập nhật số đếm ngay lập tức
    cart.updateCartCount();
  }
}

// Hiển thị thông báo
function showNotification(message, type = "success") {
  // Xóa thông báo cũ nếu có
  const oldNotification = document.querySelector(".cart-notification");
  if (oldNotification) {
    oldNotification.remove();
  }

  // Tạo element thông báo
  const notification = document.createElement("div");
  notification.className = "cart-notification";

  // Icon cho thông báo
  const icon =
    type === "success"
      ? '<i class="fa-solid fa-circle-check"></i>'
      : '<i class="fa-solid fa-circle-exclamation"></i>';

  notification.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;

  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background-color: ${type === "success" ? "#088178" : "#dc3545"};
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    font-weight: 500;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(notification);

  // Xóa sau 3 giây
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}


// ========================================
// AJOUTER CE CODE À LA FIN DE TON product.js
// ========================================

// === AJOUTER AU PANIER DEPUIS LA PAGE PRODUIT ===
const addToCartBtn = document.getElementById("add-to-cart-btn");
const quantityInput = document.getElementById("quantity-input");

if (addToCartBtn && typeof product !== 'undefined' && typeof id !== 'undefined') {
  addToCartBtn.onclick = function() {
    // Récupérer la quantité
    const quantity = parseInt(quantityInput ? quantityInput.value : 1) || 1;
    
    // Convertir le prix en nombre (enlever "đ" et convertir)
    const priceNumber = parseInt(product.price.replace(/[^\d]/g, ''));
    
    // Appeler la fonction addToCart (définie dans cart.js)
    for (let i = 0; i < quantity; i++) {
      addToCart(id, product.name, priceNumber, product.img);
    }
    
    // Réinitialiser la quantité à 1
    if (quantityInput) quantityInput.value = 1;
    
    return false;
  };
}