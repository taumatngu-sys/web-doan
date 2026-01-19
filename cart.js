// quản lý giỏ hàng



class ShoppingCart {
  constructor() {
    this.cart = this.loadCart();
    this.discount = 0;
    this.discountPercent = 0;
    this.shippingFee = 0;
  }

  // Tải giỏ hàng từ localStorage
  loadCart() {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  }

  // Lưu giỏ hàng vào localStorage
  saveCart() {
    localStorage.setItem("cartItems", JSON.stringify(this.cart));
    this.saveCartSummary();
  }

  // Lưu tổng kết giỏ hàng
  saveCartSummary() {
    const subtotal = this.calculateSubtotal();
    const total = this.calculateTotal();

    const cartSummary = {
      subtotal: subtotal,
      discountPercent: this.discountPercent,
      discountAmount: this.discount,
      shipping: this.shippingFee,
      total: total,
      itemCount: this.cart.length,
      timestamp: new Date().getTime(),
    };

    localStorage.setItem("cartSummary", JSON.stringify(cartSummary));
    localStorage.setItem("discountPercent", this.discountPercent);
  }

  // Thêm sản phẩm vào giỏ
  addItem(product) {
    const existingItem = this.cart.find((item) => item.id == product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    this.saveCart();
    this.updateCartCount();
    return true;
  }

  // Xóa sản phẩm khỏi giỏ
  removeItem(id) {
    this.cart = this.cart.filter((item) => item.id != id);
    this.saveCart();
    this.updateCartCount();
    this.renderCart();
  }

  // Cập nhật số lượng
  updateQuantity(id, quantity) {
    const item = this.cart.find((item) => item.id == id);
    if (item && quantity > 0) {
      item.quantity = parseInt(quantity);
      this.saveCart();
      this.renderCart();
    } else if (quantity <= 0) {
      this.removeItem(id);
    }
  }

  // Tính tổng phụ
  calculateSubtotal() {
    return this.cart.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }

  // Tính tổng cuối
  calculateTotal() {
    return this.calculateSubtotal() + this.shippingFee - this.discount;
  }

  // Áp dụng mã giảm giá
  applyCoupon(code) {
    const coupons = {
      GIAM10: 10,
      GIAM20: 20,
      GIAM50: 50,
      FREESHIP: 5,
    };

    const upperCode = code.toUpperCase().trim();
    if (coupons[upperCode]) {
      const subtotal = this.calculateSubtotal();
      this.discountPercent = coupons[upperCode];
      this.discount = subtotal * (this.discountPercent / 100);

      this.saveCart();
      this.renderCart();

      alert(
        `✓ Áp dụng mã "${code}" thành công!\nGiảm ${this.discountPercent}% (${this.formatPrice(this.discount)})`,
      );
      return true;
    } else {
      alert("✗ Mã giảm giá không hợp lệ!");
      this.discount = 0;
      this.discountPercent = 0;
      this.saveCart();
      return false;
    }
  }

  // Format giá tiền
  formatPrice(price) {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  }

  // Cập nhật số lượng giỏ hàng trên header
  updateCartCount() {
    const count = this.cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll(
      ".icon-count, .cart-count",
    );

    cartCountElements.forEach((el) => {
      el.textContent = count;
      el.setAttribute("data-count", count);

      if (count === 0) {
        el.style.display = "none";
      } else {
        el.style.display = "flex";
      }

      el.style.animation = "none";
      setTimeout(() => {
        el.style.animation = "pulse 0.3s ease";
      }, 10);
    });

    if (count > 0) {
      document.title = `(${count}) Giỏ Hàng - Fashion Store`;
    } else {
      document.title = "Fashion Store - Luxury Store";
    }
  }

  // Render giỏ hàng
  renderCart() {
    const tbody = document.querySelector("#cart tbody");
    const subtotalElement = document.querySelector("#subtotal-amount");
    const shippingElement = document.querySelector("#shipping-amount");
    const discountRow = document.querySelector("#discount-row");
    const discountElement = document.querySelector("#discount-amount");
    const totalElement = document.querySelector("#total-amount");

    if (!tbody) return;

    if (this.cart.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 60px 20px; color: #999;">
            <i class="fa-solid fa-cart-shopping" style="font-size: 60px; margin-bottom: 20px; opacity: 0.3;"></i>
            <h3 style="color: #666;">Giỏ hàng trống</h3>
            <p style="margin-top: 10px;">Hãy thêm sản phẩm vào giỏ hàng!</p>
            <a href="./Sanpham.html" style="display: inline-block; margin-top: 20px; padding: 12px 30px; background: #088178; color: #fff; text-decoration: none; border-radius: 4px;">
              Mua sắm ngay
            </a>
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = this.cart
        .map(
          (item) => `
        <tr>
          <td>
            <a href="#" onclick="cart.removeItem(${item.id}); return false;" style="color: #dc3545; font-size: 18px;">
              <i class="fa-solid fa-trash-can"></i>
            </a>
          </td>
          <td><img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 4px;"></td>
          <td style="text-align: left; padding-left: 20px;">${item.name}</td>
          <td>${this.formatPrice(item.price)}</td>
          <td>
            <input type="number" value="${item.quantity}" min="1" 
              onchange="cart.updateQuantity(${item.id}, this.value)"
              style="width: 70px; padding: 8px; border: 1px solid #e1e1e1; border-radius: 4px; text-align: center;">
          </td>
          <td style="font-weight: 600; color: #088178;">${this.formatPrice(item.price * item.quantity)}</td>
        </tr>
      `,
        )
        .join("");
    }

    const subtotal = this.calculateSubtotal();
    const total = this.calculateTotal();

    if (subtotalElement) {
      subtotalElement.textContent = this.formatPrice(subtotal);
    }

    if (shippingElement) {
      shippingElement.textContent =
        this.shippingFee === 0
          ? "Miễn Phí"
          : this.formatPrice(this.shippingFee);
    }

    if (discountRow && discountElement) {
      if (this.discount > 0) {
        discountRow.style.display = "table-row";
        discountElement.textContent = "-" + this.formatPrice(this.discount);
      } else {
        discountRow.style.display = "none";
      }
    }

    if (totalElement) {
      totalElement.textContent = this.formatPrice(total);
    }

    this.updateCartCount();
  }
}

// ========================================
// FONCTION GLOBALE POUR AJOUTER AU PANIER
// ========================================

function addToCart(productId, productName, productPrice, productImage) {
  if (typeof cart === "undefined") {
    console.error("Cart chưa được khởi tạo!");
    showNotification("Có lỗi xảy ra, vui lòng thử lại!", "error");
    return;
  }

  const product = {
    id: productId,
    name: productName,
    price: productPrice,
    image: productImage,
  };

  const success = cart.addItem(product);

  if (success) {
    const totalItems = cart.cart.reduce((sum, item) => sum + item.quantity, 0);
    showNotification(
      `✓ Đã thêm "${productName}" vào giỏ hàng! (${totalItems} sản phẩm)`,
    );
    cart.updateCartCount();
  }
}

// ========================================
// NOTIFICATION
// ========================================

function showNotification(message, type = "success") {
  const oldNotification = document.querySelector(".cart-notification");
  if (oldNotification) {
    oldNotification.remove();
  }

  const notification = document.createElement("div");
  notification.className = "cart-notification";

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

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}



const cart = new ShoppingCart();

document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector("#cart")) {
    cart.renderCart();
  }

  cart.updateCartCount();

  const couponBtn = document.querySelector("#apply-coupon-btn");
  if (couponBtn) {
    couponBtn.addEventListener("click", function () {
      const couponInput = document.querySelector("#coupon-input");
      if (couponInput && couponInput.value.trim()) {
        cart.applyCoupon(couponInput.value);
        couponInput.value = "";
      } else {
        alert("Vui lòng nhập mã giảm giá!");
      }
    });
  }

  const checkoutBtn = document.querySelector("#checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function (e) {
      if (cart.cart.length === 0) {
        e.preventDefault();
        alert(
          "⚠️ Giỏ hàng trống! Vui lòng thêm sản phẩm trước khi thanh toán.",
        );
        return false;
      }
      cart.saveCartSummary();
    });
  }
});

// ========================================
// FONCTIONS POUR PAGE CHECKOUT
// ========================================

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}

function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
  const cartSummary = JSON.parse(localStorage.getItem("cartSummary")) || {
    subtotal: 0,
    discountPercent: 0,
    discountAmount: 0,
    shipping: 0,
    total: 0,
  };

  const orderItemsDiv = document.getElementById("orderItems");

  if (!orderItemsDiv) return;

  if (cart.length === 0) {
    orderItemsDiv.innerHTML =
      '<p style="text-align: center; color: #7f8c8d; padding: 20px;">Giỏ hàng trống</p>';
    document.getElementById("subtotal").textContent = "0 ₫";
    document.getElementById("totalPrice").textContent = "0 ₫";
    return;
  }

  orderItemsDiv.innerHTML = cart
    .map((item) => {
      const itemTotal = item.price * item.quantity;
      return `
            <div class="order-item">
                <img src="${item.image || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect fill='%23333' width='80' height='80'/%3E%3Ctext x='50%25' y='50%25' fill='%23fff' font-size='14' text-anchor='middle' dy='.3em'%3ESản phẩm%3C/text%3E%3C/svg%3E"}" alt="${item.name}">
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-quantity">Số lượng: ${item.quantity}</div>
                    <div class="item-price">${formatPrice(itemTotal)}</div>
                </div>
            </div>
        `;
    })
    .join("");

  document.getElementById("subtotal").textContent = formatPrice(
    cartSummary.subtotal,
  );
  document.getElementById("totalPrice").textContent = formatPrice(
    cartSummary.total,
  );

  const discountRows = document.querySelectorAll(".summary-row");
  const discountRow = discountRows[2];

  if (discountRow) {
    if (cartSummary.discountPercent > 0) {
      discountRow.querySelector("span:first-child").textContent =
        `Giảm giá (${cartSummary.discountPercent}%):`;
      discountRow.querySelector("span:last-child").textContent =
        "-" + formatPrice(cartSummary.discountAmount);
      discountRow.querySelector("span:last-child").style.color = "#e74c3c";
    } else {
      discountRow.querySelector("span:last-child").textContent = "-0 ₫";
    }
  }
}

function placeOrder() {
  const requiredFields = document.querySelectorAll(
    "input[required], select[required]",
  );
  let isValid = true;
  let firstInvalidField = null;

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      isValid = false;
      field.style.borderColor = "#e74c3c";
      field.style.background = "#ffebee";

      if (!firstInvalidField) {
        firstInvalidField = field;
      }
    } else {
      field.style.borderColor = "#e0e0e0";
      field.style.background = "#fafafa";
    }
  });

  if (!isValid) {
    alert("⚠️ Vui lòng điền đầy đủ thông tin bắt buộc!");
    if (firstInvalidField) {
      firstInvalidField.focus();
    }
    return;
  }

  const orderInfo = {
    fullname: document.getElementById("fullname").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").options[
      document.getElementById("city").selectedIndex
    ].text,
    district:
      document.getElementById("district").options[
        document.getElementById("district").selectedIndex
      ].text,
    note: document.getElementById("note").value,
    payment: document.querySelector('input[name="payment"]:checked').value,
    cart: JSON.parse(localStorage.getItem("cartItems")),
    summary: JSON.parse(localStorage.getItem("cartSummary")),
    orderDate: new Date().toISOString(),
  };

  const orderCode = "DH" + Date.now().toString().slice(-8);
  document.getElementById("orderCode").textContent = orderCode;

  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push({
    code: orderCode,
    ...orderInfo,
  });
  localStorage.setItem("orders", JSON.stringify(orders));

  const modal = document.getElementById("successModal");
  modal.classList.add("show");

  let countdown = 3;
  const countdownElement = document.getElementById("countdown");

  const countdownInterval = setInterval(() => {
    countdown--;
    countdownElement.textContent = countdown;

    if (countdown <= 0) {
      clearInterval(countdownInterval);

      localStorage.removeItem("cartItems");
      localStorage.removeItem("cartSummary");
      localStorage.removeItem("discountPercent");

      window.location.href = "./Giohang.html";
    }
  }, 1000);
}

if (typeof window !== "undefined") {
  window.addEventListener("load", loadCart);
}
