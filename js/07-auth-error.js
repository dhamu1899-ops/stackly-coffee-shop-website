// Login/signup and 404 page templates.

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
