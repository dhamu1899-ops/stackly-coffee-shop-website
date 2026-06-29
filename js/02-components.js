// Reusable UI component/template helpers.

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
