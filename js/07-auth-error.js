// Login/signup and 404 page templates.

function login() {
  return `
    <section class="auth-page">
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
