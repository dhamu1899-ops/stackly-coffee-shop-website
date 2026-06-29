// Admin dashboard sub-pages: orders, products, inventory, customers, coupons, reports, settings.

function adminMenu(active) {
  const items = [
    ["admin-dashboard", "Dashboard", "fa-solid fa-house"],
    ["admin-orders", "Orders", "fa-solid fa-cart-shopping"],
    ["admin-products", "Products", "fa-solid fa-bag-shopping"],
    ["admin-inventory", "Inventory", "fa-solid fa-box-archive"],
    ["admin-customers", "Customers", "fa-solid fa-users"],
    ["admin-coupons", "Coupons", "fa-solid fa-tag"],
    ["admin-reports", "Reports", "fa-solid fa-chart-pie"],
    ["admin-settings", "Settings", "fa-solid fa-gear"],
  ];
  return items.map(([route, label, icon]) => `<a class="${active === route ? "active" : ""}" href="#${route}"><i class="${icon}"></i>${label}</a>`).join("") + `<a href="#home"><i class="fa-solid fa-power-off"></i>Logout</a>`;
}

function adminShell(active, title, content) {
  const user = currentUser("admin");
  return `
    <section class="stackly-dash admin-match">
      <aside class="stack-sidebar admin-sidebar">
        <a class="stack-brand" href="#home"><img src="assets/stackly-logo.svg" alt="Stackly logo"><span>Stackly<small>online store</small></span></a>
        <button class="stack-menu-toggle" type="button" aria-label="Open dashboard menu"><i class="fa-solid fa-bars"></i></button>
        <nav class="stack-menu">${adminMenu(active)}</nav>
        <div class="admin-side-card"><h3>Keep Your Store Running Smoothly</h3><p>Monitor sales, manage products and delight more customers.</p><a href="#admin-reports">View Reports</a><img src="assets/prod-cup.webp" alt="Coffee report"></div>
      </aside>
      <main class="stack-main admin-main">
        <header class="stack-top admin-top"><h1>${title}</h1><div class="admin-top-actions"><button class="date-filter"><i class="fa-regular fa-calendar"></i>Jun 22, 2026 - Jun 29, 2026<i class="fa-solid fa-chevron-down"></i></button><button class="bell" aria-label="Notifications"><i class="fa-solid fa-bell"></i><span>8</span></button><div class="stack-user"><img src="assets/blog-1.webp" alt="${user.name}"><div><b>${user.name}</b><small>${user.email}</small></div><i class="fa-solid fa-chevron-down"></i></div></div></header>
        ${content}
      </main>
    </section>`;
}

function adminOrders() {
  return adminShell("admin-orders", "Orders", `<div class="admin-board detail-admin-board"><section class="dash-card detail-wide"><div class="card-title"><h3>Order Management</h3><button>Export CSV</button></div><table class="detail-table"><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Amount</th><th>Status</th><th>Date</th><th>Action</th></tr><tr><td>#STK12648</td><td>Arun Kumar</td><td>Americano Coffee</td><td>$24.50</td><td><span class="match-status green">Delivered</span></td><td>Jun 29, 2026</td><td><a href="#admin-orders">Invoice</a></td></tr><tr><td>#STK12647</td><td>Priya Sharma</td><td>Ethiopian Aroma</td><td>$18.90</td><td><span class="match-status orange">Processing</span></td><td>Jun 29, 2026</td><td><a href="#admin-orders">Pack</a></td></tr><tr><td>#STK12646</td><td>Vikram Reddy</td><td>Stackly Mug</td><td>$32.00</td><td><span class="match-status blue">Shipped</span></td><td>Jun 28, 2026</td><td><a href="#admin-orders">Track</a></td></tr><tr><td>#STK12645</td><td>Sneha Iyer</td><td>Green Africana</td><td>$15.40</td><td><span class="match-status green">Delivered</span></td><td>Jun 28, 2026</td><td><a href="#admin-orders">Invoice</a></td></tr></table></section><section class="dash-card metric-stack"><h3>Order Status</h3><p><b>899</b>Delivered</p><p><b>187</b>Processing</p><p><b>100</b>Shipped</p><p><b>62</b>Cancelled</p></section></div>`);
}

function adminProducts() {
  return adminShell("admin-products", "Products", `<div class="dash-detail-grid product-detail-grid">${products.map(p=>`<article class="dash-card favorite-detail-card"><img src="assets/${p[1]}" alt="${p[0]}"><h3>${p[0]}</h3><p>${p[3]} category product with Stackly catalog controls.</p><strong>${p[5] || money(p[2])}</strong><div class="product-actions"><a href="#admin-products">Edit</a><a href="#admin-inventory">Stock</a></div></article>`).join("")}</div>`);
}

function adminInventory() {
  return adminShell("admin-inventory", "Inventory", `<div class="admin-board detail-admin-board"><section class="dash-card detail-wide"><h3>Inventory Control</h3><table class="detail-table"><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Sold</th><th>Reorder</th><th>Status</th></tr><tr><td><img src="assets/prod-cup.webp">Americano Coffee</td><td>STK-CUP-001</td><td class="stock-good">156</td><td>320</td><td>40</td><td><span class="match-status green">In Stock</span></td></tr><tr><td><img src="assets/prod-bag.webp">Ethiopian Aroma</td><td>STK-BAG-114</td><td class="stock-low">28</td><td>142</td><td>50</td><td><span class="match-status orange">Low Stock</span></td></tr><tr><td><img src="assets/prod-green.webp">Green Africana</td><td>STK-GRN-090</td><td class="stock-low">12</td><td>98</td><td>45</td><td><span class="match-status orange">Low Stock</span></td></tr><tr><td><img src="assets/prod-grinder.webp">Vintage Grinder</td><td>STK-GRD-035</td><td class="stock-low">7</td><td>64</td><td>20</td><td><span class="match-status red">Out of Stock</span></td></tr></table></section><section class="dash-card low-alerts inventory-alerts"><h3>Restock Alerts</h3><p><i class="fa-solid fa-triangle-exclamation"></i><b>Green Africana</b><span>Only 12 left</span><a href="#admin-inventory">Order</a></p><p><i class="fa-solid fa-triangle-exclamation"></i><b>Vintage Grinder</b><span>Only 7 left</span><a href="#admin-inventory">Order</a></p></section></div>`);
}

function adminCustomers() {
  return adminShell("admin-customers", "Customers", `<div class="admin-board detail-admin-board"><section class="dash-card detail-wide"><h3>Customer List</h3><table class="detail-table"><tr><th>Name</th><th>Email</th><th>Orders</th><th>Spent</th><th>Tier</th><th>Status</th></tr><tr><td>Arun Kumar</td><td>arun@stacklysalem.com</td><td>18</td><td>$428.50</td><td>Gold</td><td><span class="match-status green">Active</span></td></tr><tr><td>Priya Sharma</td><td>priya@stacklysalem.com</td><td>12</td><td>$318.90</td><td>Silver</td><td><span class="match-status green">Active</span></td></tr><tr><td>Vikram Reddy</td><td>vikram@stacklysalem.com</td><td>7</td><td>$142.00</td><td>Bronze</td><td><span class="match-status orange">New</span></td></tr></table></section><section class="dash-card metric-stack"><h3>Segments</h3><p><b>842</b>Total Customers</p><p><b>156</b>New this week</p><p><b>64%</b>Repeat buyers</p></section></div>`);
}

function adminCoupons() {
  return adminShell("admin-coupons", "Coupons", `<div class="dash-detail-grid product-detail-grid">${[["STACKLY20","20% off bundles","76 uses","Active"],["FREESHIP","Free delivery Salem","132 uses","Active"],["MORNING10","10% morning cup","44 uses","Paused"],["LOYAL500","Reward member deal","21 uses","Active"]].map(c=>`<article class="dash-card coupon-detail"><h2>${c[0]}</h2><p>${c[1]}</p><b>${c[2]}</b><span class="match-status ${c[3] === "Paused" ? "orange" : "green"}">${c[3]}</span><a class="dash-gold-btn" href="#admin-coupons">Edit Coupon</a></article>`).join("")}</div>`);
}

function adminReports() {
  return adminShell("admin-reports", "Reports", `<div class="admin-board detail-admin-board"><section class="dash-card revenue-card detail-wide"><div class="card-title"><h3>Sales Report</h3><button>Download PDF</button></div><div class="chart-legend"><span class="gold-line">Revenue ($)</span><span class="red-line">Orders</span></div><div class="revenue-chart"><span>$8K</span><span>$6K</span><span>$4K</span><span>$2K</span><span>$0</span><div class="bars">${[44,56,66,78,88,70,74,92].map((h,i)=>`<i style="height:${h}%"></i><b style="left:${12+i*11.5}%"></b>`).join("")}</div></div></section><section class="dash-card metric-stack"><h3>Report Summary</h3><p><b>$24,860</b>Revenue</p><p><b>1,248</b>Orders</p><p><b>3,652</b>Products sold</p><p><b>842</b>Customers</p></section></div>`);
}

function adminSettings() {
  return adminShell("admin-settings", "Settings", `<div class="dash-detail-grid"><section class="dash-card settings-form"><h3>Store Settings</h3><form data-form="settings"><label>Store Name</label><input value="Stackly Online Store"><label>Support Email</label><input value="hello@stacklysalem.com"><label>Default Delivery Area</label><input value="Salem, Tamil Nadu"><button class="dash-gold-btn" type="submit">Save Settings</button></form></section><section class="dash-card settings-form"><h3>Admin Preferences</h3><form data-form="settings"><label>Currency</label><select><option>USD</option><option>INR</option></select><label>Notifications</label><select><option>Email and dashboard</option><option>Dashboard only</option></select><button class="dash-gold-btn" type="submit">Update Preferences</button></form></section></div>`);
}
