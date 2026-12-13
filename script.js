
const apiUrl = "https://fakestoreapi.com/products";

const productsContainer = document.getElementById("products-container");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Load saved cart from Local Storage
let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
let products = [];

// Save cart to Local Storage
function saveCart() {
  localStorage.setItem("shoppingCart", JSON.stringify(cart));
}

// Display products
function displayProducts(items) {
  productsContainer.innerHTML = "";

  items.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;

    const title = document.createElement("h3");
    title.className = "title";
    title.textContent = product.title;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `$${product.price.toFixed(2)}`;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.addEventListener("click", () => {
      addToCart(product.id);
    });

    card.append(image, title, price, button);
    productsContainer.appendChild(card);
  });
}

// Fetch products
async function fetchProducts() {
  productsContainer.textContent = "Loading products...";

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Unable to load products.");
    }

    products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error(error);
    productsContainer.textContent =
      "Failed to load products. Please try again later.";
  }
}

// Add product to cart
function addToCart(id) {
  const product = products.find((item) => item.id === id);

  if (!product) return;

  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart();

  alert(`${product.title} added to cart!`);
}

// Display cart
function displayCart() {
  cartItemsList.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "Your cart is empty.";
    cartItemsList.appendChild(emptyMessage);
  }

  cart.forEach((item) => {
    const li = document.createElement("li");

    const details = document.createElement("span");
    details.textContent =
      `${item.title} (x${item.quantity}) - $${(
        item.price * item.quantity
      ).toFixed(2)}`;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.style.backgroundColor = "#dc3545";

    removeButton.addEventListener("click", () => {
      removeFromCart(item.id);
    });

    li.append(details, removeButton);
    cartItemsList.appendChild(li);

    total += item.price * item.quantity;
  });

  cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Remove product
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  saveCart();
  displayCart();
}

// Open cart
cartBtn.addEventListener("click", () => {
  displayCart();
  cartModal.style.display = "flex";
});

// Close cart
closeCartBtn.addEventListener("click", () => {
  cartModal.style.display = "none";
});

// Close when clicking outside
cartModal.addEventListener("click", (event) => {
  if (event.target === cartModal) {
    cartModal.style.display = "none";
  }
});

// Initialize website
fetchProducts();
