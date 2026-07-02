// Routes, interactions, cart behavior, sliders, and app boot.

const routes = { home, about, shop, blog, gallery: galleryPage, contacts, login, checkout: checkoutPage, "customer-dashboard": customerDashboard, "customer-orders": customerOrders, "customer-favorites": customerFavorites, "customer-delivery": customerDelivery, "customer-rewards": customerRewards, "customer-profile": customerProfile, "customer-support": customerSupport, "admin-dashboard": adminDashboard, "admin-orders": adminOrders, "admin-products": adminProducts, "admin-inventory": adminInventory, "admin-customers": adminCustomers, "admin-coupons": adminCoupons, "admin-reports": adminReports, "admin-settings": adminSettings, "404": notFound, "not-found": notFound };

function render() {
  const route = location.hash.replace("#", "") || "home";
  clearInterval(heroTimer);
  clearInterval(testimonialTimer);
  document.body.classList.toggle("auth-mode", route === "login" || route === "checkout" || route === "404" || route === "not-found" || route.startsWith("customer-") || route.startsWith("admin-") || !routes[route]);
  app.innerHTML = (routes[route] || notFound)().replaceAll("â–²", "+");
  document.querySelectorAll(".main-nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${route}`));
  document.querySelector(".header-start").classList.toggle("active", route === "login");
  nav.classList.remove("open");
  document.body.classList.remove("menu-lock");
  document.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");
  document.querySelector(".nav-toggle i").className = "fa-solid fa-bars";
  updateTopButton();
  bindPage();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function bindPage() {
  document.querySelectorAll(".add-cart").forEach(btn => btn.addEventListener("click", () => addCart(btn.dataset.name, Number(btn.dataset.price), btn.dataset.image)));
  document.querySelectorAll("[data-form]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    if (form.dataset.form === "auth") {
      const emailInput = form.querySelector('input[type="email"]');
      if (emailInput?.value) currentUserEmail = emailInput.value.trim();
      if (form.id === "signupForm") {
        currentUserRole = form.querySelector('input[type="radio"]:checked')?.value || "customer";
        form.reset();
        location.hash = "home";
        return;
      }
      const role = form.querySelector('input[type="radio"]:checked')?.value || "customer";
      currentUserRole = role;
      form.reset();
      location.hash = role === "admin" ? "admin-dashboard" : "customer-dashboard";
      return;
    }
    if (["profile", "support", "settings"].includes(form.dataset.form)) {
      const button = form.querySelector("button");
      if (button) {
        const oldText = button.textContent;
        button.textContent = "Saved";
        setTimeout(() => button.textContent = oldText, 1400);
      }
      return;
    }
    if (form.dataset.form === "checkout") {
      location.hash = "404";
      return;
    }
    form.reset();
    location.hash = "404";
  }));
  document.querySelectorAll("[data-auth-tab]").forEach(btn => btn.addEventListener("click", () => switchAuth(btn.dataset.authTab)));
  document.querySelectorAll("[data-go-back]").forEach(btn => btn.addEventListener("click", () => history.length > 1 ? history.back() : location.hash = "home"));
  initHeroSlider();
  initTestimonials();
  document.querySelectorAll(".gallery-open").forEach(btn => btn.addEventListener("click", () => {
    document.querySelector(".lightbox img").src = btn.dataset.img;
    document.querySelector(".lightbox").classList.add("open");
  }));
  const sort = document.querySelector("#sortProducts");
  if (sort) sort.addEventListener("change", sortProducts);
  const range = document.querySelector("#priceRange");
  if (range) range.addEventListener("input", () => document.querySelector("#rangeValue").textContent = range.value);
  const filter = document.querySelector("#priceFilter");
  if (filter) filter.addEventListener("click", filterPrice);
  document.querySelectorAll("[data-tabs] button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll("[data-tabs] button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".product-card").forEach(card => card.style.display = btn.dataset.filter === "all" || card.dataset.category === btn.dataset.filter ? "" : "none");
  }));
  document.querySelectorAll(".stack-menu-toggle").forEach(btn => btn.addEventListener("click", () => {
    const sidebar = btn.closest(".stack-sidebar");
    sidebar.classList.toggle("menu-open");
    document.body.classList.toggle("menu-lock", sidebar.classList.contains("menu-open"));
    btn.querySelector("i").className = sidebar.classList.contains("menu-open") ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }));
  document.querySelectorAll(".stackly-dash button:not(.stack-menu-toggle), .stackly-dash .dash-gold-btn, .stackly-dash .dash-black-btn, .stackly-dash .product-actions a, .stackly-dash .detail-table a, .stackly-dash .reward-list a, .stackly-dash .low-alerts a, .stackly-dash .view-link, .stackly-dash .favorite-detail-card > button").forEach(action => {
    if (action.closest(".stack-menu")) return;
    action.addEventListener("click", event => {
      event.preventDefault();
      location.hash = "404";
    });
  });
  document.querySelectorAll(".play").forEach(btn => btn.addEventListener("click", () => location.hash = "404"));
  reveal();
  startCounters();
}

function addCart(name, price, image) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }
  updateCart();
  drawer.classList.add("open");
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = count;
  const cartTrigger = document.querySelector(".cart-trigger");
  if (cartTrigger) {
    cartTrigger.setAttribute("aria-label", `Open cart, ${count} item${count === 1 ? "" : "s"}`);
    cartTrigger.title = `Open cart (${count} item${count === 1 ? "" : "s"})`;
  }
  cartItems.innerHTML = cart.length ? cart.map((item, i) => `
    <li class="cart-item">
      <img src="assets/${item.image}" alt="${item.name}">
      <div class="cart-item-main">
        <div class="cart-item-top">
          <span>${item.name}</span>
          <strong>${money(item.price * item.qty)}</strong>
        </div>
        <div class="cart-item-actions">
          <button type="button" data-remove="${i}">Remove</button>
          <div class="qty-control" aria-label="${item.name} quantity">
            <button type="button" data-decrease="${i}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" data-increase="${i}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>
    </li>`).join("") : "";
  cartTotal.textContent = money(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
  const mini = document.querySelector("#miniCart");
  if (mini) mini.textContent = cart.length ? `${cart.reduce((sum, item) => sum + item.qty, 0)} product(s) in the cart.` : "No products in the cart.";
  cartItems.querySelectorAll("[data-remove]").forEach(btn => btn.addEventListener("click", () => {
    cart.splice(Number(btn.dataset.remove), 1);
    updateCart();
  }));
  cartItems.querySelectorAll("[data-increase]").forEach(btn => btn.addEventListener("click", () => {
    cart[Number(btn.dataset.increase)].qty += 1;
    updateCart();
  }));
  cartItems.querySelectorAll("[data-decrease]").forEach(btn => btn.addEventListener("click", () => {
    const item = cart[Number(btn.dataset.decrease)];
    item.qty -= 1;
    if (item.qty <= 0) cart.splice(Number(btn.dataset.decrease), 1);
    updateCart();
  }));
}

function sortProducts() {
  const value = document.querySelector("#sortProducts").value;
  const sorted = [...products];
  if (value === "price-low") sorted.sort((a,b) => a[2] - b[2]);
  if (value === "price-high") sorted.sort((a,b) => b[2] - a[2]);
  document.querySelector("#shopGrid").innerHTML = sorted.map(productCard).join("");
  bindPage();
}

function filterPrice() {
  const max = Number(document.querySelector("#priceRange").value);
  document.querySelectorAll("#shopGrid .product-card").forEach(card => card.style.display = Number(card.dataset.price) <= max ? "" : "none");
}

function initHeroSlider() {
  if (!document.querySelector("#heroTitle")) return;
  heroIndex = 0;
  document.querySelectorAll("[data-hero-dot]").forEach(btn => btn.addEventListener("click", () => {
    updateHeroSlide(Number(btn.dataset.heroDot));
    restartHeroTimer();
  }));
  restartHeroTimer();
}

function restartHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => updateHeroSlide(heroIndex + 1), 3600);
}

function updateHeroSlide(index) {
  const slide = heroSlides[index % heroSlides.length];
  heroIndex = index % heroSlides.length;
  const copy = document.querySelector(".hero-copy");
  const image = document.querySelector("#heroImage");
  if (!copy || !image) return;
  copy.classList.add("changing");
  image.classList.add("changing");
  setTimeout(() => {
    document.querySelector("#heroEyebrow").textContent = slide.eyebrow;
    document.querySelector("#heroTitle").innerHTML = `${slide.title} <span>${slide.accent}</span>`;
    document.querySelector("#heroText").textContent = slide.text;
    image.src = `assets/${slide.image}`;
    document.querySelectorAll("[data-hero-dot]").forEach((dot, i) => dot.classList.toggle("active", i === heroIndex));
    copy.classList.remove("changing");
    image.classList.remove("changing");
  }, 220);
}

function initTestimonials() {
  if (!document.querySelector("#testimonialPerson")) return;
  testimonialIndex = 0;
  const prev = document.querySelector("[data-testimonial-prev]");
  const next = document.querySelector("[data-testimonial-next]");
  prev.addEventListener("click", () => {
    updateTestimonial(testimonialIndex - 1);
    restartTestimonialTimer();
  });
  next.addEventListener("click", () => {
    updateTestimonial(testimonialIndex + 1);
    restartTestimonialTimer();
  });
  restartTestimonialTimer();
}

function restartTestimonialTimer() {
  clearInterval(testimonialTimer);
  testimonialTimer = setInterval(() => updateTestimonial(testimonialIndex + 1), 4200);
}

function updateTestimonial(index) {
  const total = testimonials.length;
  testimonialIndex = (index + total) % total;
  const box = document.querySelector(".testimonial-box");
  if (!box) return;
  box.classList.add("changing");
  setTimeout(() => {
    const [name, role, text] = testimonials[testimonialIndex];
    document.querySelector("#testimonialPerson").innerHTML = `${name}<br>${role}`;
    document.querySelector("#testimonialText").textContent = text;
    box.classList.remove("changing");
  }, 220);
}

function reveal() {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function startCounters() {
  document.querySelectorAll("[data-count]").forEach(el => {
    const end = Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.floor(end / 38));
    const timer = setInterval(() => {
      current += step;
      if (current >= end) { current = end; clearInterval(timer); }
      el.textContent = current;
    }, 28);
  });
}

document.querySelector(".nav-toggle").addEventListener("click", event => {
  nav.classList.toggle("open");
  document.body.classList.toggle("menu-lock", nav.classList.contains("open"));
  event.currentTarget.setAttribute("aria-expanded", String(nav.classList.contains("open")));
  event.currentTarget.querySelector("i").className = nav.classList.contains("open") ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});
document.querySelector(".cart-trigger").addEventListener("click", () => drawer.classList.add("open"));
document.querySelector(".checkout").addEventListener("click", () => {
  drawer.classList.remove("open");
  location.hash = cart.length ? "checkout" : "shop";
});
document.querySelectorAll(".drawer-close").forEach(btn => btn.addEventListener("click", () => {
  drawer.classList.remove("open");
  document.querySelector(".lightbox").classList.remove("open");
}));

function switchAuth(tab) {
  document.querySelectorAll("[data-auth-tab]").forEach(btn => btn.classList.toggle("active", btn.dataset.authTab === tab));
  document.querySelector("#loginForm").classList.toggle("active", tab === "login");
  document.querySelector("#signupForm").classList.toggle("active", tab === "signup");
}

function updateTopButton() {
  const shouldShow = scrollY > 500;
  toTop.classList.toggle("show", shouldShow);
  toTop.setAttribute("aria-hidden", String(!shouldShow));
}

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", updateTopButton);
window.addEventListener("hashchange", render);
window.addEventListener("popstate", render);

function hashRoute(hash) {
  return (hash || "").replace("#", "") || "home";
}

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  if (hashRoute(link.getAttribute("href")) === hashRoute(location.hash)) render();
});

render();
