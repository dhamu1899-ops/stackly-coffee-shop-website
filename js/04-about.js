// About page template.

function about() {
  return `${pageHero("About us", "About us")}
    <section class="section about-intro"><div class="container split-grid reveal"><div><p class="eyebrow">Who we are</p><h2>About Stackly Coffee</h2><p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis, id vehicula odio. Donec pulvinar tellus eget magna aliquet ultricies.</p><div class="hero-actions"><a class="btn" href="#shop">View products</a><a class="btn dark" href="#contacts">Contact us</a></div></div><div class="video-wrap"><img src="assets/video-cup.webp" alt="Latte art video"><button class="play" aria-label="Play video"><i class="fa-solid fa-play"></i></button></div></div></section>
    <section class="section white-features"><div class="container feature-grid reveal">${features()}</div></section>
    <section class="section skills"><div class="container reveal"><p class="eyebrow">Why customers trust us</p><h2>Stackly Coffee Highlights</h2><div class="skill-grid">${[[380,"Online Stores"],[19,"Product Types"],[12,"Years Experience"],[768,"Happy Buyers"]].map(([n,t])=>`<div class="skill-card"><strong data-count="${n}">0</strong><h3>${t}</h3><p>Sed sagittis sodales lobortis. Curabitur in eleifend turpis.</p></div>`).join("")}</div></div></section>
    ${salePoints()}${dealer()}${footer()}`;
}
