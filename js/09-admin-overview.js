// Admin dashboard overview template.

function adminDashboard() {
  const user = currentUser("admin");
  return `
    <section class="stackly-dash admin-match">
      <aside class="stack-sidebar admin-sidebar">
        <a class="stack-brand" href="#home"><img src="assets/stackly-logo.svg" alt="Stackly logo"><span>Stackly<small>online store</small></span></a>
        <button class="stack-menu-toggle" type="button" aria-label="Open dashboard menu"><i class="fa-solid fa-bars"></i></button>
        <nav class="stack-menu">
          <a class="active" href="#admin-dashboard"><i class="fa-solid fa-house"></i>Dashboard</a>
          <a href="#admin-orders"><i class="fa-solid fa-cart-shopping"></i>Orders</a>
          <a href="#admin-products"><i class="fa-solid fa-bag-shopping"></i>Products</a>
          <a href="#admin-inventory"><i class="fa-solid fa-box-archive"></i>Inventory</a>
          <a href="#admin-customers"><i class="fa-solid fa-users"></i>Customers</a>
          <a href="#admin-coupons"><i class="fa-solid fa-tag"></i>Coupons</a>
          <a href="#admin-reports"><i class="fa-solid fa-chart-pie"></i>Reports</a>
          <a href="#admin-settings"><i class="fa-solid fa-gear"></i>Settings</a>
          <a href="#home"><i class="fa-solid fa-power-off"></i>Logout</a>
        </nav>
        <div class="admin-side-card"><h3>Keep Your Store Running Smoothly</h3><p>Monitor sales, manage products and delight more customers.</p><a href="#admin-reports">View Reports</a><img src="assets/prod-cup.webp" alt="Coffee report"></div>
      </aside>
      <main class="stack-main admin-main">
        <header class="stack-top admin-top">
          <h1>Admin Dashboard</h1>
          <div class="admin-top-actions">
            <button class="date-filter"><i class="fa-regular fa-calendar"></i>Jun 22, 2026 - Jun 29, 2026<i class="fa-solid fa-chevron-down"></i></button>
            <button class="bell" aria-label="Notifications"><i class="fa-solid fa-bell"></i><span>8</span></button>
            <div class="stack-user"><img src="assets/blog-1.webp" alt="${user.name}"><div><b>${user.name}</b><small>${user.email}</small></div><i class="fa-solid fa-chevron-down"></i></div>
          </div>
        </header>
        <div class="admin-board">
          <article class="admin-kpi dash-card"><span><i class="fa-solid fa-briefcase"></i></span><div><p>Total Revenue</p><strong>$24,860.50</strong><small><b>▲ 18.6%</b> vs last 7 days</small></div></article>
          <article class="admin-kpi dash-card orange"><span><i class="fa-solid fa-cart-shopping"></i></span><div><p>Total Orders</p><strong>1,248</strong><small><b>▲ 12.4%</b> vs last 7 days</small></div></article>
          <article class="admin-kpi dash-card dark"><span><i class="fa-solid fa-users"></i></span><div><p>Total Customers</p><strong>842</strong><small><b>▲ 10.3%</b> vs last 7 days</small></div></article>
          <article class="admin-kpi dash-card"><span><i class="fa-solid fa-cube"></i></span><div><p>Products Sold</p><strong>3,652</strong><small><b>▲ 15.7%</b> vs last 7 days</small></div></article>
          <article class="admin-kpi dash-card orange"><span><i class="fa-solid fa-tag"></i></span><div><p>Avg. Order Value</p><strong>$19.92</strong><small><b>▲ 5.8%</b> vs last 7 days</small></div></article>
          <section class="dash-card revenue-card">
            <div class="card-title"><h3>Revenue Overview</h3><button>This Week <i class="fa-solid fa-chevron-down"></i></button></div>
            <div class="chart-legend"><span class="gold-line">Revenue ($)</span><span class="red-line">Orders</span></div>
            <div class="revenue-chart"><span>$8K</span><span>$6K</span><span>$4K</span><span>$2K</span><span>$0</span><div class="bars">${[42,54,64,72,90,68,66,80].map((h,i)=>`<i style="height:${h}%"></i><b style="left:${12+i*11.5}%"></b>`).join("")}</div></div>
            <div class="chart-dates"><span>Jun 22</span><span>Jun 23</span><span>Jun 24</span><span>Jun 25</span><span>Jun 25</span><span>Jun 27</span><span>Jun 28</span><span>Jun 29</span></div>
          </section>
          <section class="dash-card orders-analytics">
            <div class="card-title"><h3>Orders Analytics</h3><button>This Week <i class="fa-solid fa-chevron-down"></i></button></div>
            <div class="donut-wrap"><div class="donut"><b>1,248</b><span>Orders</span></div><ul><li><i></i>Delivered <b>72%</b> (899)</li><li><i></i>Processing <b>15%</b> (187)</li><li><i></i>Shipped <b>8%</b> (100)</li><li><i></i>Cancelled <b>5%</b> (62)</li></ul></div>
          </section>
          <section class="dash-card growth-card">
            <div class="card-title"><h3>Customer Growth</h3><button>This Week <i class="fa-solid fa-chevron-down"></i></button></div>
            <div class="growth-chart"><span>1,000</span><span>800</span><span>600</span><span>400</span><span>200</span><i></i></div>
            <div class="chart-dates"><span>Jun 22</span><span>Jun 24</span><span>Jun 26</span><span>Jun 28</span><span>Jun 29</span></div>
          </section>
          <section class="dash-card inventory-card">
            <h3>Product Inventory</h3>
            <table>
              <tr><th>Product</th><th>Category</th><th>Stock</th><th>Sold</th><th>Price</th><th>Status</th></tr>
              <tr><td><img src="assets/prod-cup.webp">Americano Coffee</td><td>Coffee</td><td class="stock-good">156</td><td>320</td><td>$14.00</td><td><span class="match-status green">In Stock</span></td></tr>
              <tr><td><img src="assets/prod-bag.webp">Ethiopian Aroma</td><td>Roasted Coffee</td><td class="stock-low">28</td><td>142</td><td>$9.00</td><td><span class="match-status orange">Low Stock</span></td></tr>
              <tr><td><img src="assets/prod-green.webp">Green Africana</td><td>Green Coffee</td><td class="stock-low">12</td><td>98</td><td>$9.00</td><td><span class="match-status orange">Low Stock</span></td></tr>
              <tr><td><img src="assets/prod-mug.webp">Stackly Mug</td><td>Accessories</td><td class="stock-good">89</td><td>210</td><td>$19.00</td><td><span class="match-status green">In Stock</span></td></tr>
              <tr><td><img src="assets/prod-grinder.webp">Vintage Grinder</td><td>Accessories</td><td class="stock-low">7</td><td>64</td><td>$35.00</td><td><span class="match-status red">Out of Stock</span></td></tr>
            </table>
            <a class="dash-gold-btn" href="#admin-products">View All Products</a>
          </section>
          <section class="dash-card recent-admin-orders">
            <h3>Recent Orders</h3>
            <table><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr><tr><td>#STK12648</td><td>Arun Kumar</td><td>$24.50</td><td><span class="match-status green">Delivered</span></td><td>Jun 29, 2026</td></tr><tr><td>#STK12647</td><td>Priya Sharma</td><td>$18.90</td><td><span class="match-status orange">Processing</span></td><td>Jun 29, 2026</td></tr><tr><td>#STK12646</td><td>Vikram Reddy</td><td>$32.00</td><td><span class="match-status blue">Shipped</span></td><td>Jun 28, 2026</td></tr><tr><td>#STK12645</td><td>Sneha Iyer</td><td>$15.40</td><td><span class="match-status green">Delivered</span></td><td>Jun 28, 2026</td></tr><tr><td>#STK12644</td><td>Manoj Nair</td><td>$21.30</td><td><span class="match-status orange">Processing</span></td><td>Jun 28, 2026</td></tr></table>
            <a class="dash-gold-btn" href="#admin-orders">View All Orders</a>
          </section>
          <section class="dash-card top-selling">
            <h3>Top Selling Products</h3>
            <div class="selling-row"><b>1</b><img src="assets/prod-cup.webp"><p>Americano Coffee<small>320 units</small></p><strong>$4,480.00</strong></div>
            <div class="selling-row"><b>2</b><img src="assets/prod-bag.webp"><p>Ethiopian Aroma<small>142 units</small></p><strong>$1,278.00</strong></div>
            <div class="selling-row"><b>3</b><img src="assets/prod-mug.webp"><p>MyStackly Cup<small>118 units</small></p><strong>$1,062.00</strong></div>
            <div class="selling-row"><b>4</b><img src="assets/prod-grinder.webp"><p>Vintage Grinder<small>64 units</small></p><strong>$2,240.00</strong></div>
          </section>
          <section class="dash-card low-alerts">
            <h3>Low Stock Alerts</h3>
            <p><i class="fa-solid fa-triangle-exclamation"></i><b>Green Africana</b><span>Only 12 left in stock</span><a href="#admin-dashboard">View</a></p>
            <p><i class="fa-solid fa-triangle-exclamation"></i><b>Vintage Grinder</b><span>Only 7 left in stock</span><a href="#admin-dashboard">View</a></p>
            <p><i class="fa-solid fa-triangle-exclamation"></i><b>Stackly Mug</b><span>Only 15 left in stock</span><a href="#admin-dashboard">View</a></p>
          </section>
          <section class="dash-card admin-activity">
            <h3>Admin Activity</h3>
            ${[["fa-box-open","New product<br>Colombian Supremo added","2 mins ago"],["fa-cart-shopping","Order #STK12648 marked as Delivered","10 mins ago"],["fa-ticket","Coupon STACKLY20 updated","25 mins ago"],["fa-clipboard-check","Inventory updated for Americano Coffee","45 mins ago"],["fa-user","New customer Rahul G registered","1 hour ago"],["fa-download","Bulk export of sales report","2 hours ago"]].map(item=>`<article><i class="fa-solid ${item[0]}"></i><b>${item[1]}</b><span>${item[2]}</span></article>`).join("")}
          </section>
        </div>
      </main>
    </section>`;
}
