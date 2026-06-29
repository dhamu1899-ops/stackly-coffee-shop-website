// Shop/product listing page template.

function shop() {
  return `${pageHero("All Products", "Shop")}
    <section class="section"><div class="container shop-layout">
      <aside class="sidebar reveal"><h3>Cart</h3><p id="miniCart">No products in the cart.</p><h3>Categories</h3><ul><li>Coffee</li><li>Green coffee</li><li>Italian</li><li>Roasted coffee</li><li>Uncategorized</li></ul><h3>Filter by price</h3><input class="range" id="priceRange" type="range" min="5" max="30" value="30"><p><b>Price: $0 - $<span id="rangeValue">30</span></b></p><button class="btn dark" id="priceFilter">Filter</button><h3 style="margin-top:38px">Tags</h3><p><b>#accessory, #arabica, #bean, #candy, #cup, #ethiopian, #latte</b></p></aside>
      <div><div class="shop-toolbar reveal"><p>Showing all 9 results</p><select id="sortProducts"><option value="default">Default sorting</option><option value="price-low">Sort by price: low to high</option><option value="price-high">Sort by price: high to low</option></select></div><div class="product-grid" id="shopGrid">${products.map(productCard).join("")}</div></div>
    </div></section>${footer()}`;
}
