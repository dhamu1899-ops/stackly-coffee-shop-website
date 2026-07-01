const app = document.querySelector("#app");
const cartCount = document.querySelector("#cartCount");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const drawer = document.querySelector(".cart-drawer");
const nav = document.querySelector(".main-nav");
const toTop = document.querySelector(".to-top");

const products = [
  ["MyCoffeeShop Cup", "prod-mug.webp", 19, "coffee", true],
  ["Ephiopian Aroma", "prod-bag.webp", 9, "roasted", false, "$9.00 - $19.99"],
  ["Green Africana", "prod-green.webp", 9, "green", false],
  ["American Black Coffee", "prod-cup.webp", 14, "coffee", false],
  ["Accessory", "prod-cap.webp", 4.66, "accessory", false],
  ["Coffea Canephora", "prod-bag-cup.webp", 23.05, "roasted", false],
  ["Coffee bean", "prod-bean.webp", 24.66, "roasted", false],
  ["Coffee candy", "prod-candy.webp", 7.56, "accessory", false],
  ["Ground coffee", "prod-grinder.webp", 13.44, "coffee", false],
];

const posts = [
  ["History of coffee", "blog-1.webp", "25", "September", "Integer maximus accumsan nunc, sit amet tempor lectus facilisis eu. Cras vel elit felis. Vestibulum convallis ipsum id aliquam varius."],
  ["About Americano coffee", "blog-2.webp", "25", "September", "Vivamus tristique ligula quis orci malesuada tincidunt. Praesent magna purus, pharetra eu eleifend non, euismod vitae leo."],
  ["Coffee roasts guide", "blog-3.webp", "25", "September", "In efficitur, leo non commodo lacinia, odio metus sodales purus, sed consequat lectus mi in purus."],
  ["Cappuccino recipes that you like", "blog-4.webp", "25", "September", "Cras mattis cursus tristique. Quisque maximus magna massa. Nulla id rutrum mauris."],
  ["Traditions of the coffee ceremony", "blog-5.webp", "13", "September", "Suspendisse ut risus arcu. Vivamus gravida ligula odio, et posuere neque viverra at."],
  ["Coffee from around the world", "blog-6.webp", "01", "September", "Vivamus vitae metus et nisl egestas sollicitudin. Quisque vel rutrum risus."],
  ["How to store coffee", "blog-7.webp", "31", "August", "Integer maximus accumsan nunc, sit amet tempor lectus facilisis eu. Cras vel elit felis."],
  ["How to make an Americano Coffee", "blog-8.webp", "30", "August", "In efficitur, leo non commodo lacinia, odio metus sodales purus."],
  ["How to brew coffee", "blog-9.webp", "29", "August", "Donec a lorem urna. Vestibulum ante ipsum primis in faucibus orci luctus."],
  ["Caffeine & Health", "blog-10.webp", "28", "August", "Aenean nisl libero, tempor non sem vitae, hendrerit egestas ex."],
];

const gallery = [
  ["Coffee & performance", "gallery-1.webp"],
  ["Traditions of the coffee ceremony", "gallery-2.webp"],
  ["Delicacies that our customers prefer", "gallery-3.webp"],
  ["About Americano coffee", "gallery-4.webp"],
  ["Coffee from around the world", "gallery-5.webp"],
  ["Cappuccino recipes that you like", "gallery-6.webp"],
];

const heroSlides = [
  {
    eyebrow: "Fresh market",
    title: "Online store",
    accent: "your market",
    text: "Ut felis nibh, luctus vel viverra eget, efficitur non erat. Fusce porta scelerisque orci cursus.",
    image: "prod-mug.webp",
  },
  {
    eyebrow: "Roasted daily",
    title: "Coffee beans",
    accent: "for every mood",
    text: "Choose rich blends, smooth aromas, and fresh packs prepared for home, office, and cafe counters.",
    image: "prod-bag-cup.webp",
  },
  {
    eyebrow: "Stackly picks",
    title: "Morning cup",
    accent: "made warmer",
    text: "Start the day with premium coffee cups, crafted accessories, and easy delivery from Stackly.",
    image: "hero-product.webp",
  },
];

const testimonials = [
  ["Steven Bashford", "Developer", "Duis et tellus imperdiet, lacinia risus id, tincidunt ipsum. Integer euismod elit vel nibh commodo, at consequat nisl rhoncus."],
  ["Martha Lowell", "Cafe Owner", "Stackly keeps our morning rush moving with reliable delivery, smooth ordering, and roast picks our customers ask for again."],
  ["Daniel Morris", "Buyer", "The shop feels simple, warm, and easy to use. My favorite blends are always one click away."],
];

let cart = [];
let heroTimer;
let testimonialTimer;
let heroIndex = 0;
let testimonialIndex = 0;
let currentUserEmail = "customer@stacklysalem.com";
let currentUserRole = "customer";

function userNameFromEmail(email) {
  const raw = String(email || "user@stacklysalem.com").split("@")[0] || "user";
  return raw.replace(/[._-]+/g, " ").replace(/\b\w/g, letter => letter.toUpperCase());
}

function currentUser(role = currentUserRole) {
  const email = currentUserEmail || (role === "admin" ? "admin@stacklysalem.com" : "customer@stacklysalem.com");
  return {
    email,
    name: userNameFromEmail(email),
    roleLabel: role === "admin" ? "Administrator" : "Customer",
  };
}

function money(value) {
  return `$${Number(value).toFixed(2)}`;
}

function productCard(product, compact = false) {
  const [name, image, price, cat, sale, label] = product;
  return `
    <article class="product-card reveal" data-category="${cat}" data-price="${price}">
      ${sale ? '<span class="sale">SALE!</span>' : ""}
      <img src="assets/${image}" alt="${name}">
      <h3>${name}</h3>
      <p>Duis et aliquam orci. Vivamus augue quam, sollicitudin quis bibendum quis, eleifend vitae velit.</p>
      <div class="price">${sale ? '<span class="old-price">$23.00</span>' : ""}${label || money(price)}</div>
      <button class="btn add-cart" data-name="${name}" data-price="${price}" data-image="${image}"><i class="fa-solid fa-cart-shopping"></i>${compact ? "Add to cart" : sale ? "Read more" : "Add to cart"}</button>
    </article>`;
}

function brandMarqueeItems() {
  return ["Restaurant", "Vintage", "Cupcake", "Coffee", "Bakery", "Brandit"].map(item => `<span>${item}</span>`).join("");
}

function pageHero(title, crumb) {
  return `
    <section class="page-hero">
      <div class="container reveal">
        <h1>${title}</h1>
        <div class="breadcrumb"><b>Stackly</b> &rsaquo; ${crumb}</div>
      </div>
    </section>`;
}

function newsletter() {
  return `
    <section class="newsletter reveal">
      <h3>Subscribe <span>Weekly newsletter</span></h3>
      <form data-form="newsletter">
        <input required type="email" placeholder="Your email address">
        <button class="btn dark" type="submit">Subscribe</button>
      </form>
      <div class="social-row">
        <a href="#404" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
        <a href="#404" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>
        <a href="#404" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="#404" aria-label="Google Plus"><i class="fa-brands fa-google-plus-g"></i></a>
      </div>
    </section>`;
}

function footer() {
  return `
    ${newsletter()}
    <footer class="footer">
      <div class="container footer-main">
        <div>
          <a class="brand" href="#home"><img class="brand-logo" src="assets/stackly-logo.svg" alt="Stackly logo"><span class="brand-name">Stackly<small>online store</small></span></a>
          <p>Stackly Coffee Private Limited, Five Roads, Salem. Fresh coffee, fast delivery, and friendly cafe partnership support.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <div class="footer-links">
            <a href="#home">Home</a><a href="#blog">Blog</a>
            <a href="#contacts">Contact Us</a><a href="#about">About us</a>
            <a href="#shop">Products</a><a href="#gallery">Gallery</a>
          </div>
        </div>
      </div>
      <div class="copyright">Stackly &copy; All Rights Reserved - 2026</div>
    </footer>`;
}

function salePoints() {
  return `
    <section class="section">
      <div class="container split-grid reveal">
        <div>
          <h2>Sale and delivery<br>points</h2>
          <p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis, id vehicula odio. Donec pulvinar tellus eget magna aliquet ultricies.</p>
          <h3 class="eyebrow" style="font-size:26px;margin-top:34px">Where buy our coffee:</h3>
          <div class="country-grid">
            <span>Canada (23)</span><span>Brazil (96)</span><span>Russia (2)</span>
            <span>USA (67)</span><span>Argentina (43)</span><span>Asia (26)</span>
            <span>Mexico (10)</span><span>Europe (379)</span><span>Australia (71)</span>
          </div>
          <a class="btn" href="#contacts">View all points</a>
        </div>
        <img class="map-img" src="assets/world-map.webp" alt="Coffee sale points world map">
      </div>
    </section>`;
}

function dealer() {
  return `
    <section class="section dealer">
      <div class="container trust reveal">
        <div>
          <p style="font-weight:900;color:#222;margin:0">More than</p>
          <div class="large">5400</div>
          <h2>customers<br>trust us</h2>
        </div>
        <img src="assets/trust-cup.webp" alt="Latte cup">
        <div>
          <h2>Become our dealer</h2>
          <p>Curabitur sollicitudin ultrices tortor, eget pulvinar risus cursus eu. Vivamus sit amet odio massa. Vivamus dapibus elementum tellus.</p>
          <div class="hero-actions"><a class="btn dark" href="#shop">Become a dealer</a><a class="btn" href="#contacts">Contact us</a></div>
        </div>
      </div>
    </section>`;
}

function home() {
  return `
    <div class="page">
      <section class="hero">
        <div class="container hero-grid reveal">
          <div class="hero-copy">
            <p class="eyebrow" id="heroEyebrow">${heroSlides[0].eyebrow}</p>
            <h1 id="heroTitle">${heroSlides[0].title} <span>${heroSlides[0].accent}</span></h1>
            <p id="heroText">${heroSlides[0].text}</p>
            <div class="hero-actions"><a class="btn" href="#shop">View products</a><a class="btn dark" href="#about">Read more</a></div>
          </div>
          <img class="hero-product" id="heroImage" src="assets/${heroSlides[0].image}" alt="Stackly coffee product">
        </div>
        <div class="slider-dots" id="heroDots">${heroSlides.map((_, i) => `<button class="${i === 0 ? "active" : ""}" data-hero-dot="${i}" aria-label="Hero slide ${i + 1}"></button>`).join("")}</div>
      </section>
      <section class="section dark-about">
        <div class="container about-grid">
          <div class="reveal">
            <p class="eyebrow">Who we are</p><h2>About market</h2>
            <p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis, id vehicula odio. Donec pulvinar tellus eget magna aliquet ultricies.</p>
          </div>
          <div class="feature-grid reveal">${features()}</div>
        </div>
      </section>
      <section class="section products-preview">
        <div class="container">
          <div class="title-center reveal"><div class="ghost">Products</div><p class="eyebrow">Choose your coffee</p><h2>Recent Products</h2></div>
          <div class="tabs" data-tabs><button class="active" data-filter="all">Coffee</button><button data-filter="green">Green coffee</button><button data-filter="italian">Italian</button><button data-filter="roasted">Roasted coffee</button></div>
          <div class="product-row">${products.slice(0,4).map(p => productCard(p, true)).join("")}</div>
          <div class="view-all"><a class="btn outline" href="#shop">View all products</a></div>
        </div>
      </section>
      ${salePoints()}${dealer()}
      <section class="section testimonials">
        <div class="container testimonial-wrap reveal">
          <button class="testimonial-arrow" data-testimonial-prev aria-label="Previous testimonial"><i class="fa-solid fa-chevron-left"></i></button>
          <div>
            <p class="eyebrow">Our clients say</p>
            <h2>Testimonials</h2>
            <div class="testimonial-box">
              <p><small id="testimonialPerson">${testimonials[0][0]}<br>${testimonials[0][1]}</small></p>
              <p id="testimonialText">${testimonials[0][2]}</p>
              <div class="quote">&rdquo;</div>
            </div>
          </div>
          <button class="testimonial-arrow" data-testimonial-next aria-label="Next testimonial"><i class="fa-solid fa-chevron-right"></i></button>
        </div>
      </section>
      <section class="brands" aria-label="Brand partners">
        <div class="brand-track">
          ${brandMarqueeItems()}${brandMarqueeItems()}
        </div>
      </section>
      <section class="section offer-section">
        <div class="container offer-ticket reveal">
          <div class="offer-ticket-copy">
            <p class="eyebrow">Special offer</p>
            <h2>Get your discount</h2>
            <p>Morbi malesuada dui id sodales luctus. Duis laoreet vel lorem.</p>
            <div class="offer-code"><span>Use code</span><strong>STACKLY20</strong></div>
          </div>
          <div class="offer-ticket-media">
            <img src="assets/discount.webp" alt="Stackly special offer">
            <div class="offer-save"><span>Save</span><strong>20%</strong></div>
          </div>
          <div class="offer-ticket-actions">
            <a class="btn" href="#shop">Shop offer</a>
            <a class="btn dark" href="#404">View coupon</a>
          </div>
        </div>
      </section>
      <section class="section"><div class="container"><div class="title-center reveal"><div class="ghost">Blog</div><p class="eyebrow">Our Blog</p><h2>Recent posts</h2></div><div class="post-grid">${posts.slice(0,3).map(postCard).join("")}</div><div class="view-all"><a class="btn outline" href="#blog">Read more</a></div></div></section>
      ${footer()}
    </div>`;
}

function features() {
  const data = [
    ["fa-seedling", "The best World sorts"],
    ["fa-store", "Many points of sale"],
    ["fa-mug-hot", "Professional baristas"],
    ["fa-truck-fast", "24/7 fast delivery"],
  ];
  return data.map(([icon, title]) => `<article class="feature"><i class="fa-solid ${icon}"></i><h3>${title}</h3><p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis, id vehicula odio.</p></article>`).join("");
}

function about() {
  return `${pageHero("About us", "About us")}
    <section class="section about-intro"><div class="container split-grid reveal"><div><p class="eyebrow">Who we are</p><h2>About market</h2><p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis, id vehicula odio. Donec pulvinar tellus eget magna aliquet ultricies.</p><div class="hero-actions"><a class="btn" href="#shop">View products</a><a class="btn dark" href="#shop">View products</a></div></div><div class="video-wrap"><img src="assets/video-cup.webp" alt="Latte art video"><button class="play" aria-label="Play video"><i class="fa-solid fa-play"></i></button></div></div></section>
    <section class="section white-features"><div class="container feature-grid reveal">${features()}</div></section>
    <section class="section skills"><div class="container reveal"><p class="eyebrow">Our clients say</p><h2>Our Skills</h2><div class="skill-grid">${[[380,"Online Stores"],[19,"Product Types"],[12,"Years Experience"],[768,"Happy Buyers"]].map(([n,t])=>`<div class="skill-card"><strong data-count="${n}">0</strong><h3>${t}</h3><p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis.</p></div>`).join("")}</div></div></section>
    ${salePoints()}${dealer()}${footer()}`;
}

function shop() {
  return `${pageHero("All Products", "Shop")}
    <section class="section"><div class="container shop-layout">
      <aside class="sidebar reveal"><h3>Cart</h3><p id="miniCart">No products in the cart.</p><h3>Categories</h3><ul><li>Coffee</li><li>Green coffee</li><li>Italian</li><li>Roasted coffee</li><li>Uncategorized</li></ul><h3>Filter by price</h3><input class="range" id="priceRange" type="range" min="5" max="30" value="30"><p><b>Price: $0 - $<span id="rangeValue">30</span></b></p><button class="btn dark" id="priceFilter">Filter</button><h3 style="margin-top:38px">Tags</h3><p><b>#accessory, #arabica, #bean, #candy, #cup, #ethiopian, #latte</b></p></aside>
      <div><div class="shop-toolbar reveal"><p>Showing all 9 results</p><select id="sortProducts"><option value="default">Default sorting</option><option value="price-low">Sort by price: low to high</option><option value="price-high">Sort by price: high to low</option></select></div><div class="product-grid" id="shopGrid">${products.map(productCard).join("")}</div></div>
    </div></section>${footer()}`;
}

function postCard(post) {
  const [title, image, day, month, text] = post;
  return `<article class="post-card reveal"><img src="assets/${image}" alt="${title}"><h3>${title}</h3><p>${text}</p><div class="meta"><span><strong>${day}</strong>${month}<br>2017</span><span><i class="fa-solid fa-eye"></i> ${Math.floor(2300 + Math.random()*700)} &nbsp; <i class="fa-regular fa-comment"></i> 0</span></div></article>`;
}

function blog() {
  return `${pageHero("Blog Two Columns", "Blog Two Columns")}
    <section class="section"><div class="container blog-layout"><div><div class="post-grid">${posts.map(postCard).join("")}</div><div class="pager">&lsaquo; Prev &nbsp;&nbsp; 1 &nbsp;&nbsp; 2 &nbsp;&nbsp; Next &rsaquo;</div></div><aside class="widget reveal"><h3>Categories</h3><ul><li>100% Arabica</li><li>Aroma Bar</li><li>Coffee aroma</li><li>Coffee market</li><li>Coffee shop</li><li>Columbian Coffee</li><li>Espresso</li></ul><h3>Calendar</h3><p class="calendar">June 2026<br>M T W T F S S<br>1 2 3 4 5 6 7<br>8 9 10 11 12 13 14<br>15 16 17 18 19 20 21<br>22 23 24 25 26 27 28<br>29 30</p><h3>Search</h3><input placeholder="Search"><h3>Instagram</h3><p>Instagram did not return a 200.</p><h3>Archives</h3><ul><li>September 2017</li><li>August 2017</li><li>June 2017</li></ul></aside></div></section>${footer()}`;
}

function galleryPage() {
  return `${pageHero("Gallery 2-columns", "Gallery 2-columns")}
    <section class="section"><div class="container gallery-grid">${gallery.map(([title,img])=>`<article class="gallery-item reveal"><button class="gallery-open" data-img="assets/${img}"><img src="assets/${img}" alt="${title}"></button><h3>${title}</h3></article>`).join("")}</div></section>${footer()}`;
}

function contacts() {
  return `${pageHero("Contact Us", "Contact Us")}
    <section class="section"><div class="container contact-grid reveal"><div><h3>Stackly Salem Office</h3><p>Visit Stackly for coffee supply, online store support, cafe partnership enquiries, and delivery coordination across Salem.</p><div class="contact-list"><span><i class="fa-solid fa-phone"></i>+91 427 245 6090</span><span><i class="fa-solid fa-envelope"></i>hello@stacklysalem.com</span><span><i class="fa-solid fa-building"></i>Stackly Coffee Private Limited</span><span><i class="fa-solid fa-location-dot"></i>45, Five Roads, Salem, Tamil Nadu 636004</span></div><h4 style="margin-top:48px">Social:</h4><div class="socials"><a href="#404"><i class="fa-brands fa-facebook-f"></i></a><a href="#404"><i class="fa-brands fa-twitter"></i></a><a href="#404"><i class="fa-brands fa-youtube"></i></a><a href="#404"><i class="fa-brands fa-instagram"></i></a></div></div><img src="assets/opening-hours.webp" alt="Stackly Salem opening hours"><form class="contact-form" data-form="contact"><label>Your Name</label><input required><label>Your Email</label><input required type="email"><label>Your Message</label><textarea required></textarea><button class="btn" type="submit">Submit</button></form></div></section>
    ${salePoints()}<section class="map-strip"><iframe title="Stackly Salem map" loading="lazy" src="https://www.google.com/maps?q=Five%20Roads%2C%20Salem%2C%20Tamil%20Nadu%20636004&output=embed"></iframe><div class="map-location-card"><b>Stackly Salem</b><span>Five Roads, Salem, Tamil Nadu 636004</span></div></section>${footer()}`;
}

function login() {
  return `
    <section class="auth-page" id="login">
      <div class="container auth-wrap reveal">
        <div class="auth-visual">
          <img src="assets/video-cup.webp" alt="Stackly coffee welcome">
          <div>
            <p class="eyebrow">Welcome to Stackly</p>
            <h2>Fresh coffee starts here</h2>
            <p>Login or create your account to manage orders, member offers, and delivery updates.</p>
          </div>
        </div>
        <div class="auth-card">
          <a class="auth-close" href="#home" aria-label="Close login form"><i class="fa-solid fa-xmark"></i></a>
          <div class="auth-brand">
            <img src="assets/stackly-logo.svg" alt="Stackly logo">
            <span class="brand-name">Stackly<small>online store</small></span>
          </div>
          <form class="auth-form active" id="loginForm" data-form="auth">
            <h2>Login</h2>
            <p>Enter your Stackly account details.</p>
            <div class="role-choice" aria-label="Login role">
              <label><input checked name="loginRole" type="radio" value="customer"> Customer</label>
              <label><input name="loginRole" type="radio" value="admin"> Admin</label>
            </div>
            <div class="auth-field"><label>Email address</label><input required type="email" placeholder="you@example.com"></div>
            <div class="auth-field"><label>Password</label><input required type="password" placeholder="Your password"></div>
            <div class="auth-options">
              <label><input type="checkbox"> Remember me</label>
              <a href="#404">Forgot password?</a>
            </div>
            <div class="auth-submit"><button class="btn dark" type="submit">Login now</button></div>
            <div class="auth-social">
              <span>Login with</span>
              <div>
                <a href="#404" aria-label="Login with Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="#404" aria-label="Login with Google"><i class="fa-brands fa-google"></i></a>
                <a href="#404" aria-label="Login with Instagram"><i class="fa-brands fa-instagram"></i></a>
              </div>
            </div>
            <p class="auth-switch">Don't have an account? <button type="button" data-auth-tab="signup">Sign up</button></p>
            <p class="auth-message" aria-live="polite"></p>
          </form>
          <form class="auth-form" id="signupForm" data-form="auth">
            <h2>Create account</h2>
            <p>Join the store and start building your coffee shelf.</p>
            <div class="role-choice" aria-label="Sign up role">
              <label><input checked name="signupRole" type="radio" value="customer"> Customer</label>
              <label><input name="signupRole" type="radio" value="admin"> Admin</label>
            </div>
            <div class="form-row">
              <div class="auth-field"><label>First name</label><input required placeholder="Alex"></div>
              <div class="auth-field"><label>Last name</label><input required placeholder="Morgan"></div>
            </div>
            <div class="auth-field"><label>Email address</label><input required type="email" placeholder="you@example.com"></div>
            <div class="auth-field"><label>Password</label><input required type="password" minlength="6" placeholder="Create password"></div>
            <div class="auth-options">
              <label><input required type="checkbox"> I agree to member updates</label>
            </div>
            <div class="auth-submit"><button class="btn" type="submit">Sign up now</button></div>
            <p class="auth-switch">Already have an account? <button type="button" data-auth-tab="login">Login</button></p>
            <p class="auth-message" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>`;
}

function checkoutPage() {
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return `
    <section class="checkout-page">
      <a class="checkout-close" href="#home" aria-label="Close checkout"><i class="fa-solid fa-xmark"></i></a>
      <div class="container checkout-wrap reveal">
        <div class="checkout-card">
          <p class="eyebrow">Secure checkout</p>
          <h1>Complete your coffee order</h1>
          <p>${itemCount ? `Review ${itemCount} item(s), confirm your details, and place your Stackly order.` : "Your cart is empty. Add your favorite coffee products before checkout."}</p>
          ${itemCount ? `<form class="checkout-form" data-form="checkout">
            <div class="form-row">
              <div class="auth-field"><label>Full name</label><input required placeholder="Your name"></div>
              <div class="auth-field"><label>Phone number</label><input required placeholder="+91 98765 43210"></div>
            </div>
            <div class="auth-field"><label>Email address</label><input required type="email" placeholder="you@example.com"></div>
            <div class="auth-field"><label>Delivery address</label><textarea required placeholder="House number, street, city"></textarea></div>
            <div class="auth-submit"><button class="btn" type="submit">Place order</button><a class="btn dark" href="#shop">Continue shopping</a></div>
            <p class="auth-message" aria-live="polite"></p>
          </form>` : `<div class="hero-actions"><a class="btn" href="#shop">Shop products</a><a class="btn dark" href="#home">Back home</a></div>`}
        </div>
        <aside class="checkout-summary">
          <h2>Order summary</h2>
          <div class="checkout-items">
            ${cart.length ? cart.map(item => `<article><img src="assets/${item.image}" alt="${item.name}"><div><b>${item.name}</b><span>${item.qty} x ${money(item.price)}</span></div><strong>${money(item.price * item.qty)}</strong></article>`).join("") : "<p>No products in the cart.</p>"}
          </div>
          <div class="checkout-total"><span>Total</span><strong>${money(total)}</strong></div>
        </aside>
      </div>
    </section>`;
}

function notFound() {
  return `
    <section class="not-found-page">
      <div class="container not-found-card reveal">
        <p class="eyebrow">404 page</p>
        <h1>Oops, this page is not available</h1>
        <p>This button is not connected yet. You can go back to the previous screen or return to Stackly home.</p>
        <div class="hero-actions">
          <button class="btn dark" type="button" data-go-back><i class="fa-solid fa-arrow-left"></i>Go back</button>
          <a class="btn" href="#home"><i class="fa-solid fa-house"></i>Back to home</a>
        </div>
      </div>
    </section>`;
}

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
  bindPage();
  updateTopButton();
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
  document.querySelectorAll(".stackly-dash button:not(.stack-menu-toggle), .stackly-dash .dash-gold-btn, .stackly-dash .dash-black-btn, .stackly-dash .product-actions a, .stackly-dash .detail-table a, .stackly-dash .reward-list a, .stackly-dash .low-alerts a, .stackly-dash .admin-side-card a, .stackly-dash .view-link, .stackly-dash .favorite-detail-card > button").forEach(action => {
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
render();
