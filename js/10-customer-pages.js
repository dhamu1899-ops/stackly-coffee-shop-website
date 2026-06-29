// Customer dashboard sub-pages: orders, favorites, delivery, rewards, profile, support.

function customerMenu(active) {
  const items = [
    ["customer-dashboard", "Overview", "fa-solid fa-border-all"],
    ["customer-orders", "My Orders", "fa-solid fa-bag-shopping"],
    ["customer-favorites", "Favorites", "fa-regular fa-heart"],
    ["customer-delivery", "Delivery Tracking", "fa-solid fa-truck"],
    ["customer-rewards", "Loyalty Points", "fa-solid fa-award"],
    ["customer-profile", "Profile", "fa-regular fa-user"],
    ["customer-support", "Support", "fa-solid fa-headset"],
  ];
  return items.map(([route, label, icon]) => `<a class="${active === route ? "active" : ""}" href="#${route}"><i class="${icon}"></i>${label}</a>`).join("") + `<a href="#home"><i class="fa-solid fa-arrow-right-from-bracket"></i>Logout</a>`;
}

function customerShell(active, title, content) {
  const user = currentUser("customer");
  return `
    <section class="stackly-dash customer-match">
      <aside class="stack-sidebar customer-sidebar">
        <a class="stack-brand" href="#home"><img src="assets/stackly-logo.svg" alt="Stackly logo"><span>Stackly<small>online store</small></span></a>
        <button class="stack-menu-toggle" type="button" aria-label="Open dashboard menu"><i class="fa-solid fa-bars"></i></button>
        <nav class="stack-menu">${customerMenu(active)}</nav>
        <img class="sidebar-cup" src="assets/trust-cup.webp" alt="Coffee cup">
      </aside>
      <main class="stack-main">
        <header class="stack-top">
          <h1>${title}</h1>
          <div class="stack-user">
            <button class="bell" aria-label="Notifications"><i class="fa-regular fa-bell"></i><span>3</span></button>
            <img src="assets/blog-1.webp" alt="${user.name}">
            <div><b>${user.name}</b><small>${user.email}</small></div>
            <i class="fa-solid fa-chevron-down"></i>
          </div>
        </header>
        ${content}
      </main>
    </section>`;
}

function customerOrders() {
  return customerShell("customer-orders", "My Orders", `
    <div class="dash-detail-grid">
      <section class="dash-card detail-wide"><div class="card-title"><h3>All Orders</h3><button>Filter <i class="fa-solid fa-sliders"></i></button></div><table class="detail-table"><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Action</th></tr><tr><td>#STKLY12568</td><td>May 28, 2025</td><td><img src="assets/prod-bag.webp"><img src="assets/prod-mug.webp"> Ethiopian Aroma Bundle</td><td>$28.50</td><td>Card</td><td><span class="match-status orange">Out for Delivery</span></td><td><a href="#customer-delivery">Track</a></td></tr><tr><td>#STKLY12475</td><td>May 25, 2025</td><td><img src="assets/prod-cup.webp"> Americano Black Coffee</td><td>$35.20</td><td>UPI</td><td><span class="match-status green">Delivered</span></td><td><a href="#shop">Buy again</a></td></tr><tr><td>#STKLY12390</td><td>May 22, 2025</td><td><img src="assets/prod-mug.webp"> Stackly Mug</td><td>$19.99</td><td>Wallet</td><td><span class="match-status green">Delivered</span></td><td><a href="#shop">Buy again</a></td></tr><tr><td>#STKLY12210</td><td>May 18, 2025</td><td><img src="assets/prod-green.webp"> Green Africana</td><td>$42.00</td><td>Card</td><td><span class="match-status red">Cancelled</span></td><td><a href="#customer-support">Help</a></td></tr></table></section>
      <section class="dash-card order-detail-card"><h3>Order Details</h3><img src="assets/prod-bag-cup.webp" alt="Order bundle"><b>#STKLY12568</b><p>Delivery to Five Roads, Salem. Driver assigned and package is moving.</p><a class="dash-gold-btn" href="#customer-delivery">Open Tracking</a></section>
    </div>`);
}

function customerFavorites() {
  return customerShell("customer-favorites", "Favorites", `
    <div class="dash-detail-grid product-detail-grid">
      ${[["prod-bag.webp","Ethiopian Aroma","$9.00"],["prod-cup.webp","Americano Black Coffee","$14.00"],["prod-mug.webp","Stackly Coffee Mug","$12.00"],["prod-green.webp","Green Africana","$9.00"],["prod-candy.webp","Coffee Candy","$7.56"],["prod-grinder.webp","Vintage Grinder","$35.00"]].map(p=>`<article class="dash-card favorite-detail-card"><button aria-label="Remove favorite"><i class="fa-solid fa-heart"></i></button><img src="assets/${p[0]}" alt="${p[1]}"><h3>${p[1]}</h3><p>Saved coffee pick ready for fast reorder.</p><strong>${p[2]}</strong><a class="dash-gold-btn" href="#shop">Add to Cart</a></article>`).join("")}
    </div>`);
}

function customerDelivery() {
  return customerShell("customer-delivery", "Delivery Tracking", `
    <div class="dash-detail-grid">
      <section class="dash-card detail-wide delivery-map-card"><div><h3>Live Delivery Route</h3><p>Package is travelling from Stackly Salem store to Five Roads pickup address.</p><div class="route-line"><span class="done"></span><span class="done"></span><span class="active"></span><span></span></div><a class="dash-gold-btn" href="#404">Track on Map</a></div><img src="assets/contact-map.webp" alt="Delivery map"></section>
      <section class="dash-card timeline-card"><h3>Tracking Timeline</h3><div class="delivery-steps"><div class="delivery-step done"><i class="fa-solid fa-box"></i><b>Order Confirmed</b><span>10:15 AM</span></div><div class="delivery-step done"><i class="fa-solid fa-cube"></i><b>Packed</b><span>11:45 AM</span></div><div class="delivery-step active"><i class="fa-solid fa-truck"></i><b>Out for Delivery</b><span>01:20 PM</span></div><div class="delivery-step"><i class="fa-solid fa-check"></i><b>Delivered</b><span>Expected 03:30 PM</span></div></div></section>
    </div>`);
}

function customerRewards() {
  return customerShell("customer-rewards", "Loyalty Points", `
    <div class="dash-detail-grid">
      <section class="dash-card rewards-hero"><i class="fa-solid fa-award"></i><h2>780</h2><p>Available Stackly points</p><div class="match-progress"><span style="width:78%"></span></div><b>220 points needed for the next reward</b></section>
      <section class="dash-card reward-list"><h3>Rewards Store</h3><p><b>Free Salem delivery</b><span>300 pts</span><a href="#customer-rewards">Redeem</a></p><p><b>Birthday coffee cup</b><span>500 pts</span><a href="#customer-rewards">Redeem</a></p><p><b>20% bundle coupon</b><span>700 pts</span><a href="#customer-rewards">Redeem</a></p><p><b>Premium roast sample</b><span>1000 pts</span><a href="#customer-rewards">Locked</a></p></section>
    </div>`);
}

function customerProfile() {
  const user = currentUser("customer");
  return customerShell("customer-profile", "Profile", `
    <div class="dash-detail-grid">
      <section class="dash-card profile-detail"><img src="assets/blog-1.webp" alt="${user.name}"><h2>${user.name}</h2><p>Customer since 2025</p><div class="profile-row"><span>Email</span><b>${user.email}</b></div><div class="profile-row"><span>Phone</span><b>+91 98765 43210</b></div><div class="profile-row"><span>Address</span><b>Five Roads, Salem</b></div></section>
      <section class="dash-card settings-form"><h3>Edit Profile</h3><form data-form="profile"><label>Full Name</label><input value="${user.name}"><label>Email</label><input value="${user.email}"><label>Default Address</label><textarea>Five Roads, Salem, Tamil Nadu 636004</textarea><button class="dash-gold-btn" type="submit">Save Changes</button></form></section>
    </div>`);
}

function customerSupport() {
  return customerShell("customer-support", "Support", `
    <div class="dash-detail-grid">
      <section class="dash-card support-ticket"><h3>Create Support Ticket</h3><form data-form="support"><label>Issue Type</label><select><option>Delivery help</option><option>Payment issue</option><option>Product question</option></select><label>Message</label><textarea placeholder="Tell Stackly support what happened"></textarea><button class="dash-gold-btn" type="submit">Send Ticket</button></form></section>
      <section class="dash-card faq-card"><h3>Help Center</h3><p><b>Delivery timing</b><span>Most Salem deliveries arrive in 2-4 hours.</span></p><p><b>Returns</b><span>Damaged packs are replaced within 24 hours.</span></p><p><b>Contact</b><span>hello@stacklysalem.com</span></p></section>
    </div>`);
}
