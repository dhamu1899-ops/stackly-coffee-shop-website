// Home page template and home feature blocks.

function home() {
  const previewProducts = ["coffee", "green", "italian", "roasted"].map(cat => products.find(product => product[3] === cat)).filter(Boolean);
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
            <p class="eyebrow">Who we are</p><h2>About Stackly Coffee</h2>
            <p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis, id vehicula odio. Donec pulvinar tellus eget magna aliquet ultricies.</p>
          </div>
          <div class="feature-grid reveal">${features()}</div>
        </div>
      </section>
      <section class="section products-preview">
        <div class="container">
          <div class="title-center reveal"><div class="ghost">Products</div><p class="eyebrow">Choose your coffee</p><h2>Fresh Coffee Products</h2></div>
          <div class="tabs" data-tabs><button class="active" data-filter="all">Coffee</button><button data-filter="green">Green coffee</button><button data-filter="italian">Italian</button><button data-filter="roasted">Roasted coffee</button></div>
          <div class="product-row">${previewProducts.map(p => productCard(p, true)).join("")}</div>
          <div class="view-all"><a class="btn outline" href="#shop">View all products</a></div>
        </div>
      </section>
      ${salePoints()}${dealer()}
      <section class="section testimonials">
        <div class="container testimonial-wrap reveal">
          <button class="testimonial-arrow" data-testimonial-prev aria-label="Previous testimonial"><i class="fa-solid fa-chevron-left"></i></button>
          <div>
            <p class="eyebrow">Customer stories</p>
            <h2>What Coffee Lovers Say</h2>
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
            <h2>Save on Stackly Favorites</h2>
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
      ${roastJourney()}${cafeServices()}
      <section class="section"><div class="container"><div class="title-center reveal"><div class="ghost">Blog</div><p class="eyebrow">Our Blog</p><h2>Latest Coffee Stories</h2></div><div class="post-grid">${posts.slice(0,4).map(postCard).join("")}</div><div class="view-all"><a class="btn outline" href="#blog">Read more</a></div></div></section>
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
