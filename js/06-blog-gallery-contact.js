// Blog, gallery, and contact page templates.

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
