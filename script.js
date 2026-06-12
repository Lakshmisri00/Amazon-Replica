// INR formatter (₹, en-IN grouping)
const fINR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});

// Sample Products (prices in INR)
const products = [
  { id: 1, name: "Smartphone", price: 29999, img: "https://m.media-amazon.com/images/I/71geVdy6-OS._AC_UY218_.jpg" },
  { id: 2, name: "Headphones", price: 2499,  img: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UY218_.jpg" },
  { id: 3, name: "Laptop",     price: 74999, img: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_UY218_.jpg" },
  { id: 4, name: "Smartwatch", price: 5999,  img: "https://m.media-amazon.com/images/I/71hIjJkMqUL._AC_UY218_.jpg" }
];

let cart = [];

// Render products
function loadProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = products.map(p => `
    <div class="product">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${fINR.format(p.price)}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}
loadProducts();

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  document.getElementById("cart-count").innerText = cart.length;
  updateCart();
}

// Remove from cart (by index)
function removeFromCart(index) {
  cart.splice(index, 1);
  document.getElementById("cart-count").innerText = cart.length;
  updateCart();
}

// Update cart UI
function updateCart() {
  const items = document.getElementById("cart-items");
  const total = document.getElementById("cart-total");

  let sum = 0;
  items.innerHTML = cart.map((item, idx) => {
    sum += item.price;
    return `
      <li>
        <span>${item.name} — ${fINR.format(item.price)}</span>
        <button class="remove-btn" onclick="removeFromCart(${idx})">Remove</button>
      </li>
    `;
  }).join("");

  total.innerText = fINR.format(sum);
}

// Toggle cart visibility
function showCart() {
  document.getElementById("cart-box").classList.toggle("active");
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for shopping with Amazon Clone (IN)!");
  cart = [];
  document.getElementById("cart-count").innerText = 0;
  updateCart();
  showCart();
}
