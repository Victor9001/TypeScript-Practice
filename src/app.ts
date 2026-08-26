/* =========================================================
   URBAN CRATE — a small e-commerce demo built with TypeScript
   =========================================================
   This file is intentionally commented for someone learning
   TypeScript. Read it top to bottom — it's organized in the
   order a beginner would want to meet these concepts:

   1. Types & interfaces  (shape of our data)
   2. Enums                (fixed sets of values)
   3. Sample data          (typed arrays)
   4. Generic helper       (a reusable Store<T>)
   5. The ShoppingCart class
   6. Rendering functions  (DOM work)
   7. Event wiring         (put it all together)
   ========================================================= */

// ---------- 1. Types & interfaces ----------

// An interface describes the *shape* an object must have.
interface Product {
  id: string;
  name: string;
  price: number; // stored in cents to avoid floating-point rounding bugs
  category: Category;
  image: string; // emoji used as a lightweight placeholder image
  description: string;
  stock: number;
}

// A cart item reuses a Product, plus how many the shopper wants.
interface CartItem {
  product: Product;
  quantity: number;
}

// A union type: a value that can only ever be one of these exact strings.
type SortOrder = "featured" | "price-asc" | "price-desc" | "name-asc";

// ---------- 2. Enums ----------
// An enum is a named set of related constants — nicer than raw strings
// scattered through the code, and the compiler checks you spelled it right.
enum Category {
  All = "All",
  Footwear = "Footwear",
  Outerwear = "Outerwear",
  Accessories = "Accessories",
  Headwear = "Headwear",
}

// ---------- 3. Sample data ----------
// Because every item is typed as Product, TypeScript will complain at
// compile time if a field is missing or the wrong type — try deleting
// a "price" below in your editor and see the red squiggle.
const PRODUCTS: Product[] = [
  { id: "p1", name: "Ridgeline Trail Sneaker", price: 8900, category: Category.Footwear, image: "👟", description: "Lightweight trail runner with a grippy lug sole.", stock: 12 },
  { id: "p2", name: "Aero Shell Jacket", price: 14500, category: Category.Outerwear, image: "🧥", description: "Packable windbreaker, seam-taped for rain.", stock: 7 },
  { id: "p3", name: "Canvas Tote Crate", price: 3200, category: Category.Accessories, image: "👜", description: "Heavyweight canvas tote, holds a full grocery run.", stock: 20 },
  { id: "p4", name: "Ridge Beanie", price: 1800, category: Category.Headwear, image: "🧢", description: "Ribbed knit beanie, one size.", stock: 25 },
  { id: "p5", name: "Court Classic Sneaker", price: 7400, category: Category.Footwear, image: "👟", description: "Clean low-top for everyday wear.", stock: 15 },
  { id: "p6", name: "Insulated Field Coat", price: 21000, category: Category.Outerwear, image: "🧥", description: "Warm shell for cold-weather commutes.", stock: 5 },
  { id: "p7", name: "Woven Belt", price: 2400, category: Category.Accessories, image: "🎒", description: "Adjustable woven belt, brass buckle.", stock: 18 },
  { id: "p8", name: "Structured Cap", price: 2600, category: Category.Headwear, image: "🧢", description: "6-panel cap with a stiff brim.", stock: 22 },
  { id: "p9", name: "Trail Mid Boot", price: 11200, category: Category.Footwear, image: "🥾", description: "Ankle-high boot for rougher terrain.", stock: 9 },
  { id: "p10", name: "Crossbody Sling", price: 4600, category: Category.Accessories, image: "🎒", description: "Compact sling bag, fits a tablet.", stock: 14 },
];

// ---------- 4. A generic helper ----------
// Generics let one class work with any type <T> while keeping full
// type safety — Store<Product> knows every item inside it is a Product.
class Store<T extends { id: string }> {
  private items: T[];

  constructor(items: T[]) {
    this.items = items;
  }

  getAll(): T[] {
    return this.items;
  }

  findById(id: string): T | undefined {
    return this.items.find((item) => item.id === id);
  }
}

const productStore = new Store<Product>(PRODUCTS);

// ---------- 5. The ShoppingCart class ----------
class ShoppingCart {
  private items: Map<string, CartItem> = new Map();
  private readonly storageKey = "urban-crate-cart";

  constructor() {
    this.load();
  }

  add(product: Product): void {
    const existing = this.items.get(product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.set(product.id, { product, quantity: 1 });
    }
    this.save();
  }

  remove(productId: string): void {
    this.items.delete(productId);
    this.save();
  }

  setQuantity(productId: string, quantity: number): void {
    const item = this.items.get(productId);
    if (!item) return;
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }
    item.quantity = quantity;
    this.save();
  }

  getItems(): CartItem[] {
    return Array.from(this.items.values());
  }

  getItemCount(): number {
    return this.getItems().reduce((total, item) => total + item.quantity, 0);
  }

  getSubtotalCents(): number {
    return this.getItems().reduce((total, item) => total + item.product.price * item.quantity, 0);
  }

  clear(): void {
    this.items.clear();
    this.save();
  }

  private save(): void {
    const serializable = this.getItems().map((item) => ({ id: item.product.id, quantity: item.quantity }));
    localStorage.setItem(this.storageKey, JSON.stringify(serializable));
  }

  private load(): void {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return;
    try {
      const parsed: { id: string; quantity: number }[] = JSON.parse(raw);
      parsed.forEach((entry) => {
        const product = productStore.findById(entry.id);
        if (product) {
          this.items.set(product.id, { product, quantity: entry.quantity });
        }
      });
    } catch {
      // Corrupt or old cart data — start fresh rather than crash.
      localStorage.removeItem(this.storageKey);
    }
  }
}

const cart = new ShoppingCart();

// ---------- 6. Rendering functions ----------
// Small helper: format cents as a currency string.
function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

// A generic-ish DOM lookup helper with a clear error if the id is wrong —
// this keeps every other function from having to null-check constantly.
function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id} in the page`);
  return el as T;
}

let activeCategory: Category = Category.All;
let activeSort: SortOrder = "featured";
let searchTerm = "";

function getVisibleProducts(): Product[] {
  let list = productStore.getAll();

  if (activeCategory !== Category.All) {
    list = list.filter((p) => p.category === activeCategory);
  }
  if (searchTerm.trim() !== "") {
    const term = searchTerm.trim().toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(term));
  }

  const sorted = [...list];
  switch (activeSort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "featured":
    default:
      break; // keep original order
  }
  return sorted;
}

function renderProducts(): void {
  const grid = byId<HTMLDivElement>("product-grid");
  const products = getVisibleProducts();

  if (products.length === 0) {
    grid.innerHTML = `<p class="empty-state">No products match that search.</p>`;
    return;
  }

  grid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card" data-id="${product.id}">
        <div class="product-image">${product.image}</div>
        <div class="product-body">
          <span class="product-category">${product.category}</span>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="add-btn" data-id="${product.id}">Add to cart</button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function renderCart(): void {
  const cartItemsEl = byId<HTMLDivElement>("cart-items");
  const items = cart.getItems();

  if (items.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-state">Your cart is empty.</p>`;
  } else {
    cartItemsEl.innerHTML = items
      .map(
        (item) => `
        <div class="cart-item" data-id="${item.product.id}">
          <div class="cart-item-image">${item.product.image}</div>
          <div class="cart-item-info">
            <p class="cart-item-name">${item.product.name}</p>
            <p class="cart-item-price">${formatPrice(item.product.price)}</p>
            <div class="qty-controls">
              <button class="qty-btn" data-action="decrease" data-id="${item.product.id}">−</button>
              <span class="qty-value">${item.quantity}</span>
              <button class="qty-btn" data-action="increase" data-id="${item.product.id}">+</button>
            </div>
          </div>
          <button class="remove-btn" data-id="${item.product.id}" aria-label="Remove item">✕</button>
        </div>`
      )
      .join("");
  }

  byId<HTMLSpanElement>("cart-count").textContent = String(cart.getItemCount());
  byId<HTMLSpanElement>("cart-subtotal").textContent = formatPrice(cart.getSubtotalCents());

  const checkoutBtn = byId<HTMLButtonElement>("checkout-btn");
  checkoutBtn.disabled = items.length === 0;
}

// ---------- 7. Event wiring ----------

function setupCategoryFilters(): void {
  const container = byId<HTMLDivElement>("category-filters");
  container.innerHTML = Object.values(Category)
    .map((cat) => `<button class="filter-chip${cat === activeCategory ? " active" : ""}" data-category="${cat}">${cat}</button>`)
    .join("");

  container.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    const category = target.dataset.category as Category | undefined;
    if (!category) return;

    activeCategory = category;
    container.querySelectorAll<HTMLButtonElement>(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.category === category);
    });
    renderProducts();
  });
}

function setupSearch(): void {
  const input = byId<HTMLInputElement>("search-input");
  input.addEventListener("input", () => {
    searchTerm = input.value;
    renderProducts();
  });
}

function setupSort(): void {
  const select = byId<HTMLSelectElement>("sort-select");
  select.addEventListener("change", () => {
    activeSort = select.value as SortOrder;
    renderProducts();
  });
}

function setupProductGridClicks(): void {
  const grid = byId<HTMLDivElement>("product-grid");
  grid.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    if (!target.classList.contains("add-btn")) return;

    const id = target.dataset.id;
    if (!id) return;
    const product = productStore.findById(id);
    if (!product) return;

    cart.add(product);
    renderCart();
    openCart();
    flashButton(target as HTMLButtonElement);
  });
}

function flashButton(button: HTMLButtonElement): void {
  const original = button.textContent;
  button.textContent = "Added ✓";
  button.disabled = true;
  window.setTimeout(() => {
    button.textContent = original;
    button.disabled = false;
  }, 700);
}

function setupCartInteractions(): void {
  const cartItemsEl = byId<HTMLDivElement>("cart-items");
  cartItemsEl.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    const id = target.dataset.id;
    if (!id) return;

    if (target.classList.contains("remove-btn")) {
      cart.remove(id);
      renderCart();
      return;
    }

    if (target.classList.contains("qty-btn")) {
      const action = target.dataset.action;
      const current = cart.getItems().find((item) => item.product.id === id);
      if (!current) return;
      const next = action === "increase" ? current.quantity + 1 : current.quantity - 1;
      cart.setQuantity(id, next);
      renderCart();
    }
  });
}

function openCart(): void {
  byId<HTMLDivElement>("cart-panel").classList.add("open");
  byId<HTMLDivElement>("cart-overlay").classList.add("visible");
}

function closeCart(): void {
  byId<HTMLDivElement>("cart-panel").classList.remove("open");
  byId<HTMLDivElement>("cart-overlay").classList.remove("visible");
}

function setupCartToggle(): void {
  byId<HTMLButtonElement>("cart-toggle").addEventListener("click", openCart);
  byId<HTMLButtonElement>("cart-close").addEventListener("click", closeCart);
  byId<HTMLDivElement>("cart-overlay").addEventListener("click", closeCart);
}

function setupCheckout(): void {
  const form = byId<HTMLFormElement>("checkout-form");
  const checkoutBtn = byId<HTMLButtonElement>("checkout-btn");
  const modal = byId<HTMLDivElement>("checkout-modal");
  const confirmation = byId<HTMLDivElement>("order-confirmation");

  checkoutBtn.addEventListener("click", () => {
    modal.classList.add("visible");
  });

  byId<HTMLButtonElement>("checkout-cancel").addEventListener("click", () => {
    modal.classList.remove("visible");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = byId<HTMLInputElement>("checkout-name").value.trim();
    const email = byId<HTMLInputElement>("checkout-email").value.trim();
    const address = byId<HTMLInputElement>("checkout-address").value.trim();

    const errors: string[] = [];
    if (name.length < 2) errors.push("Enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email.");
    if (address.length < 5) errors.push("Enter a delivery address.");

    const errorBox = byId<HTMLDivElement>("checkout-errors");
    if (errors.length > 0) {
      errorBox.innerHTML = errors.map((e) => `<p>${e}</p>`).join("");
      errorBox.hidden = false;
      return;
    }
    errorBox.hidden = true;

    const orderTotal = formatPrice(cart.getSubtotalCents());
    const itemCount = cart.getItemCount();

    modal.classList.remove("visible");
    form.reset();
    cart.clear();
    renderCart();
    closeCart();

    confirmation.innerHTML = `
      <p class="confirmation-title">Order placed ✓</p>
      <p>Thanks, ${name} — ${itemCount} item${itemCount === 1 ? "" : "s"} totalling ${orderTotal} will ship to:</p>
      <p class="confirmation-address">${address}</p>
    `;
    confirmation.classList.add("visible");
    window.setTimeout(() => confirmation.classList.remove("visible"), 5000);
  });
}

function init(): void {
  setupCategoryFilters();
  setupSearch();
  setupSort();
  setupProductGridClicks();
  setupCartInteractions();
  setupCartToggle();
  setupCheckout();
  renderProducts();
  renderCart();
}

document.addEventListener("DOMContentLoaded", init);



