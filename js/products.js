function renderProducts(products) {
  var grid = document.getElementById('products-grid');
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1;"><div class="icon">🔍</div><h3>No Products Found</h3><p>Try adjusting your search or filters.</p></div>';
    return;
  }

  grid.innerHTML = products.map(function(product) {
    return '<div class="product-card">' +
      '<img src="' + product.image + '" alt="' + product.name + '" onerror="this.src=\'https://images.unsplash.com/photo-1457530378978-8bac673b8062?w=400&q=80\'" />' +
      '<div class="product-info">' +
        '<span class="badge badge-category">' + product.category + '</span>' +
        '<h3>' + product.name + '</h3>' +
        '<p class="product-meta">👨‍🌾 ' + product.farmerName + '</p>' +
        '<p class="product-meta">📍 ' + product.location + '</p>' +
        '<p class="product-meta"><span class="badge badge-stock">Stock: ' + product.quantity + ' ' + product.unit + '</span></p>' +
        '<p class="product-price">' + formatPrice(product.price) + ' / ' + product.unit + '</p>' +
        '<div class="product-actions">' +
          '<a href="product-details.html?id=' + product.id + '" class="btn btn-outline btn-sm">View Details</a>' +
          '<button class="btn btn-primary btn-sm" onclick="addToCartFromList(\'' + product.id + '\')">Add to Cart</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function getAllProducts() {
  return getStore('fc_products');
}

function applyFilters() {
  var products = getAllProducts();

  var searchVal = document.getElementById('search-input')
    ? document.getElementById('search-input').value.trim().toLowerCase()
    : '';
  if (searchVal) {
    products = products.filter(function(p) {
      return p.name.toLowerCase().includes(searchVal) ||
             p.farmerName.toLowerCase().includes(searchVal) ||
             p.location.toLowerCase().includes(searchVal);
    });
  }

  var categoryVal = document.getElementById('filter-category')
    ? document.getElementById('filter-category').value
    : '';
  if (categoryVal) {
    products = products.filter(function(p) {
      return p.category === categoryVal;
    });
  }

  var availVal = document.getElementById('filter-availability')
    ? document.getElementById('filter-availability').value
    : '';
  if (availVal === 'instock') {
    products = products.filter(function(p) {
      return p.quantity > 0;
    });
  }

  var sortVal = document.getElementById('sort-price')
    ? document.getElementById('sort-price').value
    : '';
  if (sortVal === 'low') {
    products.sort(function(a, b) { return a.price - b.price; });
  } else if (sortVal === 'high') {
    products.sort(function(a, b) { return b.price - a.price; });
  }

  renderProducts(products);
}

function addToCartFromList(productId) {
  var user = getCurrentUser();
  if (!user) {
    showToast('Please login to add items to cart');
    setTimeout(function() { window.location.href = 'login.html'; }, 1000);
    return;
  }

  var products = getAllProducts();
  var product = products.find(function(p) { return p.id === productId; });
  if (!product) return;

  var cart = getStore('fc_cart');

  var existing = cart.find(function(item) {
    return item.productId === productId && item.buyerId === user.id;
  });

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      productId: product.id,
      buyerId: user.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.image,
      farmerName: product.farmerName,
      farmerId: product.farmerId,
      qty: 1
    });
  }

  setStore('fc_cart', cart);
  showToast(product.name + ' added to cart!');
}

function populateCategories() {
  var select = document.getElementById('filter-category');
  if (!select) return;

  var products = getAllProducts();
  var categories = [];
  products.forEach(function(p) {
    if (categories.indexOf(p.category) === -1) {
      categories.push(p.category);
    }
  });

  categories.sort();
  categories.forEach(function(cat) {
    var opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function initProductsPage() {
  var grid = document.getElementById('products-grid');
  if (!grid) return;

  populateCategories();
  applyFilters();

  var searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.addEventListener('input', applyFilters);

  var filterCategory = document.getElementById('filter-category');
  if (filterCategory) filterCategory.addEventListener('change', applyFilters);

  var filterAvailability = document.getElementById('filter-availability');
  if (filterAvailability) filterAvailability.addEventListener('change', applyFilters);

  var sortPrice = document.getElementById('sort-price');
  if (sortPrice) sortPrice.addEventListener('change', applyFilters);
}

document.addEventListener('DOMContentLoaded', initProductsPage);