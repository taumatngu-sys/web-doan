// hiệu ứng ảnh băng trường trang indext  



const SLIDE_INTERVAL = 2500;
const TRANSITION = 400;

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=600&fit=crop",
    title: "Bộ Sưu Tập Mùa Hè 2026",
    description: "Giảm giá lên đến 50% cho tất cả sản phẩm",
    btnText: "Mua Ngay",
  },
  {
    image: "imge/190.jpg",
    title: "Xu Hướng Thời Trang Mới",
    description: "Khám phá phong cách độc đáo của bạn",
    btnText: "Khám Phá",
  },
  {
    image: "imge/0.jpg",
    title: "Phụ Kiện Cao Cấp",
    description: "Hoàn thiện phong cách với phụ kiện đẳng cấp",
    btnText: "Xem Ngay",
  },
];

let current = 0;
let timer;

const heroImage = document.querySelector(".hero-image");
const heroTitle = document.querySelector(".hero-content h1");
const heroDesc = document.querySelector(".hero-content p");
const heroBtn = document.querySelector(".btn-primary");

const dots = document.querySelectorAll(".slider-dots .dot");
const prevBtn = document.querySelector(".arrow-left");
const nextBtn = document.querySelector(".arrow-right");

function animateOut() {
  heroImage.classList.add("fade-out");
  heroTitle.classList.add("text-out");
  heroDesc.classList.add("text-out");
}

function animateIn() {
  heroImage.classList.remove("fade-out");
  heroTitle.classList.remove("text-out");
  heroDesc.classList.remove("text-out");
}

function renderSlide(index) {
  animateOut();

  setTimeout(() => {
    const s = slides[index];

    heroImage.src = s.image;
    heroTitle.textContent = s.title;
    heroDesc.textContent = s.description;
    heroBtn.textContent = s.btnText;

    dots.forEach((d, i) => d.classList.toggle("active", i === index));

    animateIn();
  }, TRANSITION);
}

function nextSlide() {
  current = (current + 1) % slides.length;
  renderSlide(current);
  resetAuto();
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  renderSlide(current);
  resetAuto();
}

function startAuto() {
  timer = setInterval(nextSlide, SLIDE_INTERVAL);
}

function resetAuto() {
  clearInterval(timer);
  startAuto();
}

// ===== EVENTS =====
nextBtn?.addEventListener("click", nextSlide);
prevBtn?.addEventListener("click", prevSlide);

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    current = index;
    renderSlide(current);
    resetAuto();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  renderSlide(current);
  startAuto();
});






















// New folder/
// │
// ├── index.html              # Trang chủ
// ├── Sanpham.html           # Trang danh sách sản phẩm
// ├── ProShop.html          # Trang chi tiết sản phẩm
// ├── Giohang.html              # Trang giỏ hàng
// │
// ├── css/
// │   └── styles.css         # CSS chính (responsive)
// │
// ├── js/
// │   ├── cart.js           # Quản lý giỏ hàng
// │   └─ product.js         # Xử lý sản phâm
// │   └── product.js        # Hiệu ứng ảnh chạy
// │
// ├── images/               # Thư mục chứa hình ảnh
            