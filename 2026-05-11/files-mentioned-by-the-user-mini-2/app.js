const books = [
  {
    id: 1,
    title: "Harry Potter and the Chamber of Secrets",
    author: "J.K. Rowling",
    category: "Fantasy",
    price: 499,
    rating: 4.9,
    isbn: "9780439064873",
    description: "A magical school mystery filled with friendship, danger, and a hidden chamber."
  },
  {
    id: 2,
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    category: "Children",
    price: 249,
    rating: 4.7,
    isbn: "9780141321097",
    description: "A curious girl follows a rabbit into a strange, funny, and unforgettable world."
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Adventure",
    price: 399,
    rating: 4.8,
    isbn: "9780547928227",
    description: "Bilbo Baggins leaves home for a treasure hunt guarded by a fearsome dragon."
  },
  {
    id: 4,
    title: "The Lion, the Witch and the Wardrobe",
    author: "C.S. Lewis",
    category: "Fantasy",
    price: 329,
    rating: 4.8,
    isbn: "9780064471046",
    description: "Four children discover Narnia, a winter-bound land waiting for courage."
  },
  {
    id: 5,
    title: "Charlotte's Web",
    author: "E.B. White",
    category: "Children",
    price: 279,
    rating: 4.6,
    isbn: "9780061124952",
    description: "A gentle farm story about friendship, loyalty, and a very clever spider."
  },
  {
    id: 6,
    title: "Treasure Island",
    author: "Robert Louis Stevenson",
    category: "Adventure",
    price: 299,
    rating: 4.5,
    isbn: "9780141321004",
    description: "Pirates, maps, ships, and buried gold make this a classic adventure tale."
  },
  {
    id: 7,
    title: "The Secret Garden",
    author: "Frances Hodgson Burnett",
    category: "Classic",
    price: 299,
    rating: 4.6,
    isbn: "9780141321066",
    description: "A lonely child discovers a locked garden and a new way to heal."
  },
  {
    id: 8,
    title: "Matilda",
    author: "Roald Dahl",
    category: "Children",
    price: 349,
    rating: 4.8,
    isbn: "9780142410370",
    description: "A brilliant little reader uses courage and wit to change her world."
  },
  {
    id: 9,
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    category: "Mystery",
    price: 359,
    rating: 4.7,
    isbn: "9780141034355",
    description: "Sharp observation and famous detective work across classic mystery cases."
  },
  {
    id: 10,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Classic",
    price: 319,
    rating: 4.7,
    isbn: "9780141439518",
    description: "A witty story of manners, family, first impressions, and love."
  },
  {
    id: 11,
    title: "Charlie and the Chocolate Factory",
    author: "Roald Dahl",
    category: "Children",
    price: 349,
    rating: 4.7,
    isbn: "9780142410318",
    description: "A golden ticket opens the door to a wild and wonderful chocolate factory."
  },
  {
    id: 12,
    title: "The Wonderful Wizard of Oz",
    author: "L. Frank Baum",
    category: "Fantasy",
    price: 269,
    rating: 4.5,
    isbn: "9780141321028",
    description: "Dorothy travels the yellow brick road with friends searching for courage and home."
  }
];

const state = {
  category: "All",
  search: "",
  cart: JSON.parse(localStorage.getItem("storyShelfCart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("storyShelfWishlist") || "[]"),
  user: JSON.parse(localStorage.getItem("storyShelfUser") || "null"),
  orders: JSON.parse(localStorage.getItem("storyShelfOrders") || "[]"),
  authMode: "login",
  activeBookId: null
};

const productGrid = document.querySelector("#productGrid");
const categoryFilters = document.querySelector("#categoryFilters");
const searchInput = document.querySelector("#searchInput");
const cartCount = document.querySelector("#cartCount");
const wishlistCount = document.querySelector("#wishlistCount");
const cartItems = document.querySelector("#cartItems");
const cartSummary = document.querySelector("#cartSummary");
const ordersList = document.querySelector("#ordersList");
const couponInput = document.querySelector("#couponInput");
const addressInput = document.querySelector("#addressInput");
const loginOpenButton = document.querySelector("#loginOpenButton");
const profileButton = document.querySelector("#profileButton");
const authForm = document.querySelector("#authForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const passwordInput = document.querySelector("#passwordInput");
const authSubmit = document.querySelector("#authSubmit");
const authTitle = document.querySelector("#authTitle");
const authNote = document.querySelector("#authNote");
const toast = document.querySelector("#toast");

function coverUrl(isbn) {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
}

function formatPrice(value) {
  return `Rs. ${value.toLocaleString("en-IN")}`;
}

function saveState() {
  localStorage.setItem("storyShelfCart", JSON.stringify(state.cart));
  localStorage.setItem("storyShelfWishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("storyShelfOrders", JSON.stringify(state.orders));
  if (state.user) {
    localStorage.setItem("storyShelfUser", JSON.stringify(state.user));
  } else {
    localStorage.removeItem("storyShelfUser");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.add("hidden"), 2200);
}

function openOverlay(id) {
  document.querySelector(`#${id}`).classList.remove("hidden");
}

function closeOverlay(id) {
  document.querySelector(`#${id}`).classList.add("hidden");
}

function getFilteredBooks() {
  const query = state.search.trim().toLowerCase();
  return books.filter((book) => {
    const matchesCategory = state.category === "All" || book.category === state.category;
    const matchesQuery = !query || [book.title, book.author, book.category].join(" ").toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
}

function renderCategories() {
  const categories = ["All", ...new Set(books.map((book) => book.category))];
  categoryFilters.innerHTML = categories.map((category) => `
    <button class="${state.category === category ? "active" : ""}" data-category="${category}">${category}</button>
  `).join("");
}

function renderProducts() {
  const filteredBooks = getFilteredBooks();
  productGrid.innerHTML = filteredBooks.length ? filteredBooks.map((book) => {
    const wished = state.wishlist.includes(book.id);
    return `
      <article class="book-card">
        <div class="book-cover-wrap">
          <img src="${coverUrl(book.isbn)}" alt="${book.title} book cover" loading="lazy">
          <button class="wish-toggle" data-wish="${book.id}" aria-label="Add ${book.title} to wishlist">${wished ? "♥" : "♡"}</button>
        </div>
        <div class="book-info">
          <span class="eyebrow">${book.category}</span>
          <h3>${book.title}</h3>
          <span class="muted">${book.author}</span>
          <div class="rating-row">★ ${book.rating}</div>
          <div class="price-row">
            <strong>${formatPrice(book.price)}</strong>
          </div>
          <div class="card-actions">
            <button class="small-button" data-view="${book.id}">Details</button>
            <button class="primary-action" data-add="${book.id}">Add</button>
          </div>
        </div>
      </article>
    `;
  }).join("") : `<div class="empty-state">No books found. Try another search or category.</div>`;
}

function renderCart() {
  const count = state.cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = count;
  wishlistCount.textContent = state.wishlist.length;

  if (!state.cart.length) {
    cartItems.innerHTML = `<div class="empty-state">Your cart is empty. Add story books from the shop.</div>`;
  } else {
    cartItems.innerHTML = state.cart.map((item) => {
      const book = books.find((entry) => entry.id === item.id);
      return `
        <div class="cart-item">
          <img src="${coverUrl(book.isbn)}" alt="${book.title} cover">
          <div>
            <h4>${book.title}</h4>
            <span class="muted">${formatPrice(book.price)}</span>
            <div class="quantity-row">
              <button type="button" data-dec="${book.id}" aria-label="Decrease quantity">−</button>
              <strong>${item.quantity}</strong>
              <button type="button" data-inc="${book.id}" aria-label="Increase quantity">+</button>
              <button type="button" class="small-button" data-remove="${book.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  const summary = calculateCart();
  cartSummary.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><strong>${formatPrice(summary.subtotal)}</strong></div>
    <div class="summary-row"><span>Discount</span><strong>${formatPrice(summary.discount)}</strong></div>
    <div class="summary-row"><span>Delivery</span><strong>${summary.delivery ? formatPrice(summary.delivery) : "Free"}</strong></div>
    <div class="summary-row total"><span>Total</span><strong>${formatPrice(summary.total)}</strong></div>
  `;
}

function calculateCart() {
  const subtotal = state.cart.reduce((sum, item) => {
    const book = books.find((entry) => entry.id === item.id);
    return sum + book.price * item.quantity;
  }, 0);
  const couponApplied = couponInput.value.trim().toUpperCase() === "STORY10" && state.cart.length >= 3;
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal >= 799 || subtotal === 0 ? 0 : 49;
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}

function renderOrders() {
  if (!state.orders.length) {
    ordersList.innerHTML = `<div class="empty-state">No orders yet. Your placed orders will appear here.</div>`;
    return;
  }

  ordersList.innerHTML = state.orders.map((order) => `
    <div class="book-card">
      <div class="book-info">
        <div class="order-row"><strong>Order #${order.id}</strong><span>${order.date}</span></div>
        <span class="muted">${order.items} book${order.items > 1 ? "s" : ""} • ${order.payment}</span>
        <div class="order-row"><span>Total paid</span><strong>${formatPrice(order.total)}</strong></div>
      </div>
    </div>
  `).join("");
}

function updateUserUi() {
  if (state.user) {
    loginOpenButton.classList.add("hidden");
    profileButton.classList.remove("hidden");
    profileButton.textContent = state.user.name.slice(0, 1).toUpperCase();
    profileButton.title = `${state.user.name} - click to logout`;
  } else {
    profileButton.classList.add("hidden");
    loginOpenButton.classList.remove("hidden");
  }
}

function addToCart(id) {
  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id, quantity: 1 });
  }
  saveState();
  renderCart();
  showToast("Book added to cart");
}

function changeQuantity(id, delta) {
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
  }
  saveState();
  renderCart();
}

function toggleWishlist(id) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter((entry) => entry !== id);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(id);
    showToast("Added to wishlist");
  }
  saveState();
  renderProducts();
  renderCart();
}

function openBookDetails(id) {
  const book = books.find((entry) => entry.id === id);
  state.activeBookId = id;
  document.querySelector("#bookImage").src = coverUrl(book.isbn);
  document.querySelector("#bookImage").alt = `${book.title} cover`;
  document.querySelector("#bookCategory").textContent = book.category;
  document.querySelector("#bookTitle").textContent = book.title;
  document.querySelector("#bookAuthor").textContent = `By ${book.author}`;
  document.querySelector("#bookDescription").textContent = book.description;
  document.querySelector("#bookRating").textContent = `★ ${book.rating} reader rating`;
  document.querySelector("#bookPrice").textContent = formatPrice(book.price);
  openOverlay("bookModal");
}

function setAuthMode(mode) {
  state.authMode = mode;
  document.querySelectorAll("[data-auth-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.authTab === mode);
  });
  nameInput.parentElement.classList.toggle("hidden", mode === "login");
  authSubmit.textContent = mode === "login" ? "Login" : "Create account";
  authTitle.textContent = mode === "login" ? "Login to StoryShelf" : "Create your account";
  authNote.textContent = mode === "login"
    ? "Demo login accepts any email and password with 6 or more characters."
    : "Your account is stored in this browser for the mini project demo.";
}

function renderAll() {
  renderCategories();
  renderProducts();
  renderCart();
  renderOrders();
  updateUserUi();
}

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderCategories();
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const viewButton = event.target.closest("[data-view]");
  const wishButton = event.target.closest("[data-wish]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (viewButton) openBookDetails(Number(viewButton.dataset.view));
  if (wishButton) toggleWishlist(Number(wishButton.dataset.wish));
});

cartItems.addEventListener("click", (event) => {
  const inc = event.target.closest("[data-inc]");
  const dec = event.target.closest("[data-dec]");
  const remove = event.target.closest("[data-remove]");
  if (inc) changeQuantity(Number(inc.dataset.inc), 1);
  if (dec) changeQuantity(Number(dec.dataset.dec), -1);
  if (remove) {
    state.cart = state.cart.filter((item) => item.id !== Number(remove.dataset.remove));
    saveState();
    renderCart();
  }
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

couponInput.addEventListener("input", renderCart);

document.querySelector("#cartButton").addEventListener("click", () => openOverlay("cartDrawer"));
document.querySelector("#wishlistButton").addEventListener("click", () => {
  state.category = "All";
  state.search = "";
  searchInput.value = "";
  renderAll();
  const wishedTitles = state.wishlist
    .map((id) => books.find((book) => book.id === id)?.title)
    .filter(Boolean)
    .join(", ");
  showToast(wishedTitles || "Wishlist is empty");
});

document.querySelector("#loginOpenButton").addEventListener("click", () => openOverlay("authModal"));
profileButton.addEventListener("click", () => {
  state.user = null;
  saveState();
  updateUserUi();
  showToast("Logged out");
});

document.querySelector("#menuToggle").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.querySelector("#dealJumpButton").addEventListener("click", () => {
  document.querySelector("#deals").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#applyDealButton").addEventListener("click", () => {
  couponInput.value = "STORY10";
  renderCart();
  openOverlay("cartDrawer");
  showToast("Coupon STORY10 applied");
});

document.querySelector("#modalAddButton").addEventListener("click", () => {
  if (state.activeBookId) {
    addToCart(state.activeBookId);
    closeOverlay("bookModal");
  }
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => closeOverlay(button.dataset.close));
});

document.querySelectorAll(".overlay").forEach((overlay) => {
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.classList.add("hidden");
  });
});

document.querySelectorAll("[data-auth-tab]").forEach((button) => {
  button.addEventListener("click", () => setAuthMode(button.dataset.authTab));
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const name = nameInput.value.trim() || email.split("@")[0] || "Reader";
  if (password.length < 6) {
    showToast("Password must be at least 6 characters");
    return;
  }
  state.user = { name, email };
  saveState();
  updateUserUi();
  closeOverlay("authModal");
  authForm.reset();
  showToast(state.authMode === "login" ? "Logged in successfully" : "Account created");
});

document.querySelector("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!state.user) {
    closeOverlay("cartDrawer");
    openOverlay("authModal");
    showToast("Please login before checkout");
    return;
  }
  if (!state.cart.length) {
    showToast("Cart is empty");
    return;
  }
  if (!addressInput.value.trim()) {
    showToast("Enter delivery address");
    return;
  }
  const summary = calculateCart();
  const payment = new FormData(event.currentTarget).get("payment");
  const order = {
    id: Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    items: state.cart.reduce((sum, item) => sum + item.quantity, 0),
    total: summary.total,
    payment
  };
  state.orders.unshift(order);
  state.cart = [];
  addressInput.value = "";
  couponInput.value = "";
  saveState();
  renderAll();
  closeOverlay("cartDrawer");
  showToast("Order placed successfully");
});

setAuthMode("login");
renderAll();
