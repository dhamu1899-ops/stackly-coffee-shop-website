// Data, shared state, and user helpers.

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
  ["Italian Espresso", "prod-bag-cup.webp", 16, "italian", false],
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
