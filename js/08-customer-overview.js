// Customer dashboard overview template.

function customerDashboard() {
  const user = currentUser("customer");
  return `
    <section class="stackly-dash customer-match">
      <aside class="stack-sidebar customer-sidebar">
        <a class="stack-brand" href="#home"><img src="assets/stackly-logo.svg" alt="Stackly logo"><span>Stackly<small>online store</small></span></a>
        <button class="stack-menu-toggle" type="button" aria-label="Open dashboard menu"><i class="fa-solid fa-bars"></i></button>
        <nav class="stack-menu">
          <a class="active" href="#customer-dashboard"><i class="fa-solid fa-border-all"></i>Overview</a>
          <a href="#customer-orders"><i class="fa-solid fa-bag-shopping"></i>My Orders</a>
          <a href="#customer-favorites"><i class="fa-regular fa-heart"></i>Favorites</a>
          <a href="#customer-delivery"><i class="fa-solid fa-truck"></i>Delivery Tracking</a>
          <a href="#customer-rewards"><i class="fa-solid fa-award"></i>Loyalty Points</a>
          <a href="#customer-profile"><i class="fa-regular fa-user"></i>Profile</a>
          <a href="#customer-support"><i class="fa-solid fa-headset"></i>Support</a>
          <a href="#home"><i class="fa-solid fa-arrow-right-from-bracket"></i>Logout</a>
        </nav>
        <img class="sidebar-cup" src="assets/trust-cup.webp" alt="Coffee cup">
      </aside>
      <main class="stack-main">
        <header class="stack-top">
          <h1>Customer Dashboard</h1>
          <div class="stack-user">
            <button class="bell" aria-label="Notifications"><i class="fa-regular fa-bell"></i><span>3</span></button>
            <img src="assets/blog-1.webp" alt="${user.name}">
            <div><b>${user.name}</b><small>${user.email}</small></div>
            <i class="fa-solid fa-chevron-down"></i>
          </div>
        </header>
        <div class="customer-board">
          <section class="customer-welcome dash-card">
            <div>
              <p>Welcome back,</p>
              <h2>${user.name}!</h2>
              <span>Start your day with great coffee and good vibes.</span>
              <a class="dash-black-btn" href="#shop">Shop Now <i class="fa-solid fa-mug-hot"></i></a>
            </div>
            <img src="assets/prod-bag-cup.webp" alt="Stackly coffee pack">
          </section>
          <section class="dash-card delivery-card">
            <h3>Current Delivery</h3>
            <div class="delivery-wrap">
              <div class="delivery-steps">
                <div class="delivery-step done"><i class="fa-solid fa-box"></i><b>Order Confirmed</b><span>May 28, 2025 &bull; 10:15 AM</span></div>
                <div class="delivery-step done"><i class="fa-solid fa-cube"></i><b>Packed</b><span>May 28, 2025 &bull; 11:45 AM</span></div>
                <div class="delivery-step active"><i class="fa-solid fa-truck"></i><b>Out for Delivery</b><span>May 28, 2025 &bull; 01:20 PM</span></div>
                <div class="delivery-step"><i class="fa-solid fa-check"></i><b>Delivered</b><span>Pending</span></div>
              </div>
              <aside class="delivery-estimate"><span>Estimated Delivery</span><b>Today<br><strong>03:30 PM</strong></b><hr><span>Tracking ID</span><p>STKLY1256890</p><a href="#404"><i class="fa-solid fa-location-dot"></i>Track on Map</a></aside>
            </div>
          </section>
          <section class="dash-card loyalty-match">
            <i class="fa-solid fa-award"></i>
            <h3>Loyalty Points</h3>
            <strong>780</strong>
            <p>Available Points</p>
            <div class="match-progress"><span style="width:78%"></span></div>
            <p><b>780</b> / 1000 pts<br>Next Reward: <b>1000 pts</b></p>
            <a class="dash-black-btn" href="#customer-rewards">View Rewards <i class="fa-solid fa-gift"></i></a>
          </section>
          <section class="dash-card orders-match">
            <h3>Recent Orders</h3>
            <table>
              <tr><th>Order ID</th><th>Date</th><th>Items</th><th>Amount</th><th>Status</th></tr>
              <tr><td>#STKLY12568</td><td>May 28, 2025</td><td><img src="assets/prod-bag.webp"><img src="assets/prod-mug.webp"></td><td>$28.50</td><td><span class="match-status orange">Out for Delivery</span></td></tr>
              <tr><td>#STKLY12475</td><td>May 25, 2025</td><td><img src="assets/prod-bag.webp"><img src="assets/prod-cup.webp"></td><td>$35.20</td><td><span class="match-status green">Delivered</span></td></tr>
              <tr><td>#STKLY12390</td><td>May 22, 2025</td><td><img src="assets/prod-bag.webp"><img src="assets/prod-mug.webp"></td><td>$19.99</td><td><span class="match-status green">Delivered</span></td></tr>
              <tr><td>#STKLY12210</td><td>May 18, 2025</td><td><img src="assets/prod-bag.webp"><img src="assets/prod-mug.webp"></td><td>$42.00</td><td><span class="match-status red">Cancelled</span></td></tr>
            </table>
            <a class="view-link" href="#customer-orders">View All Orders <i class="fa-solid fa-arrow-right"></i></a>
          </section>
          <section class="dash-card favorite-match">
            <div class="card-title"><h3><i class="fa-solid fa-heart"></i>Favorite Products</h3><a href="#shop">View All</a></div>
            <div class="favorite-grid">
              <article><img src="assets/prod-bag.webp" alt="Ethiopian Aroma"><h4>Ethiopian Aroma</h4><div><b>$9.00</b><i class="fa-regular fa-heart"></i></div></article>
              <article><img src="assets/prod-cup.webp" alt="Americano Black Coffee"><h4>Americano Black Coffee</h4><div><b>$14.00</b><i class="fa-regular fa-heart"></i></div></article>
              <article><img src="assets/prod-mug.webp" alt="Stackly Coffee Mug"><h4>Stackly Coffee Mug</h4><div><b>$12.00</b><i class="fa-regular fa-heart"></i></div></article>
            </div>
          </section>
          <section class="dash-card cart-match">
            <div class="card-title"><h3><i class="fa-solid fa-cart-shopping"></i>Cart Summary</h3><span>3 Items</span></div>
            <div class="cart-match-row"><div class="cart-thumbs"><img src="assets/prod-bag.webp"><img src="assets/prod-cup.webp"><img src="assets/prod-mug.webp"></div><p>Subtotal <b>$37.50</b><br>Shipping <b>$4.50</b></p></div>
            <h4>Total <strong>$42.00</strong></h4>
            <a class="dash-gold-btn" href="#shop">Go to Cart <i class="fa-solid fa-arrow-right"></i></a>
          </section>
          <section class="dash-card shortcuts-match">
            <h3><i class="fa-solid fa-user"></i>Profile Shortcuts</h3>
            <div class="shortcut-grid"><a href="#customer-profile"><i class="fa-regular fa-user"></i>Edit Profile</a><a href="#customer-profile"><i class="fa-solid fa-location-dot"></i>Addresses</a><a href="#customer-profile"><i class="fa-regular fa-credit-card"></i>Payment</a><a href="#customer-rewards"><i class="fa-solid fa-ticket"></i>My Coupons</a></div>
          </section>
          <section class="dash-card help-match">
            <div><h3><i class="fa-solid fa-headset"></i>Need Help?</h3><p>Our support team is here to help you with any questions.</p><a class="dash-gold-btn" href="#contacts">Contact Support</a></div>
            <img src="assets/trust-cup.webp" alt="Coffee support">
          </section>
        </div>
      </main>
    </section>`;
}
