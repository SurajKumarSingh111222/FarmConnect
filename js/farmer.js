var editingProductId = null;

function guardFarmer() {
  var user = getCurrentUser();
  if (!user || user.role !== 'farmer') {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}

function renderFarmerStats(user) {
  var products = getStore('fc_products').filter(function(p) {
    return p.farmerId === user.id;
  });

  var orders = getStore('fc_orders').filter(function(o) {
    return o.farmerId === user.id;
  });

  var totalRevenue = orders.reduce(function(sum, o) { return sum + o.total; }, 0);

  document.getElementById('stat-products').textContent = products.length;
  document.getElementById('stat-orders').textContent = orders.length;
  document.getElementById('stat-revenue').textContent = formatPrice(totalRevenue);
}

function renderFarmerProducts(user) {
  var container = document.getElementById('farmer-products-table');
  if (!container) return;

  var products = getStore('fc_products').filter(function(p) {
    return p.farmerId === user.id;
  });

  if (products.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="icon">🌱</div><h3>No Products Listed Yet</h3><p>Click "Add New Product" to start selling!</p></div>';
    return;
  }

  var html = '<div class="table-responsive"><table class="data-table"><thead><tr>' +
    '<th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th>' +
    '</tr></thead><tbody>';

  products.forEach(function(p) {
    html += '<tr>' +
      '<td><img src="' + p.image + '" alt="' + p.name + '" onerror="this.src=\'https://images.unsplash.com/photo-1457530378978-8bac673b8062?w=400&q=80\'" /></td>' +
      '<td><strong>' + p.name + '</strong></td>' +
      '<td>' + p.category + '</td>' +
      '<td>' + formatPrice(p.price) + ' / ' + p.unit + '</td>' +
      '<td>' + p.quantity + ' ' + p.unit + '</td>' +
      '<td>' +
        '<button class="btn btn-outline btn-sm" onclick="editProduct(\'' + p.id + '\')">✏️ Edit</button> ' +
        '<button class="btn btn-danger btn-sm" onclick="deleteProduct(\'' + p.id + '\')">🗑️ Delete</button>' +
      '</td>' +
    '</tr>';
  });

  html += '</tbody></table></div>';
  container.innerHTML = html;
}

function renderFarmerOrders(user) {
  var container = document.getElementById('farmer-orders-table');
  if (!container) return;

  var orders = getStore('fc_orders').filter(function(o) {
    return o.farmerId === user.id;
  });

  orders.sort(function(a, b) {
    return new Date(b.orderDate) - new Date(a.orderDate);
  });

  if (orders.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="icon">📦</div><h3>No Orders Received Yet</h3><p>When buyers purchase your products, orders will appear here.</p></div>';
    return;
  }

  var html = '<div class="table-responsive"><table class="data-table"><thead><tr>' +
    '<th>Order ID</th><th>Product</th><th>Buyer</th><th>Qty</th><th>Total</th><th>Date</th><th>Status</th><th>Update</th>' +
    '</tr></thead><tbody>';

  orders.forEach(function(order) {
    var dateStr = new Date(order.orderDate).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    });

    var badgeClass = 'badge-pending';
    if (order.status === 'Confirmed') badgeClass = 'badge-confirmed';
    if (order.status === 'Delivered') badgeClass = 'badge-delivered';

    html += '<tr>' +
      '<td>' + order.id.slice(0, 10) + '</td>' +
      '<td>' + order.productName + '</td>' +
      '<td>' + order.buyerName + '</td>' +
      '<td>' + order.qty + ' ' + order.unit + '</td>' +
      '<td><strong>' + formatPrice(order.total) + '</strong></td>' +
      '<td>' + dateStr + '</td>' +
      '<td><span class="badge ' + badgeClass + '">' + order.status + '</span></td>' +
      '<td><select onchange="updateFarmerOrderStatus(\'' + order.id + '\', this.value)" class="filter-select" style="padding:6px 10px; font-size:0.85rem;">' +
        '<option value="Pending"' + (order.status === 'Pending' ? ' selected' : '') + '>Pending</option>' +
        '<option value="Confirmed"' + (order.status === 'Confirmed' ? ' selected' : '') + '>Confirmed</option>' +
        '<option value="Delivered"' + (order.status === 'Delivered' ? ' selected' : '') + '>Delivered</option>' +
      '</select></td>' +
    '</tr>';
  });

  html += '</tbody></table></div>';
  container.innerHTML = html;
}

function updateFarmerOrderStatus(orderId, newStatus) {
  var orders = getStore('fc_orders');
  var order = orders.find(function(o) { return o.id === orderId; });
  if (order) {
    order.status = newStatus;
    setStore('fc_orders', orders);
    showToast('Order updated to ' + newStatus);
    var user = getCurrentUser();
    renderFarmerOrders(user);
    renderFarmerStats(user);
  }
}

function openAddModal() {
  editingProductId = null;
  document.getElementById('modal-title').textContent = 'Add New Product';
  document.getElementById('product-form').reset();
  document.getElementById('product-modal').classList.add('active');
}

function editProduct(productId) {
  var products = getStore('fc_products');
  var product = products.find(function(p) { return p.id === productId; });
  if (!product) return;

  editingProductId = productId;
  document.getElementById('modal-title').textContent = 'Edit Product';

  document.getElementById('prod-name').value = product.name;
  document.getElementById('prod-category').value = product.category;
  document.getElementById('prod-price').value = product.price;
  document.getElementById('prod-quantity').value = product.quantity;
  document.getElementById('prod-unit').value = product.unit;
  document.getElementById('prod-location').value = product.location;
  document.getElementById('prod-description').value = product.description;
  document.getElementById('prod-image').value = product.image;

  document.getElementById('product-modal').classList.add('active');
}

function closeModal() {
  document.getElementById('product-modal').classList.remove('active');
  editingProductId = null;
}

function handleProductForm(e) {
  e.preventDefault();
  var user = getCurrentUser();
  if (!user) return;

  var name = document.getElementById('prod-name').value.trim();
  var category = document.getElementById('prod-category').value;
  var price = parseFloat(document.getElementById('prod-price').value);
  var quantity = parseInt(document.getElementById('prod-quantity').value);
  var unit = document.getElementById('prod-unit').value;
  var location = document.getElementById('prod-location').value.trim();
  var description = document.getElementById('prod-description').value.trim();
  var image = document.getElementById('prod-image').value.trim();

  if (!name || !category || !price || !quantity || !unit || !location || !description) {
    showToast('Please fill in all fields');
    return;
  }

  var products = getStore('fc_products');

  if (editingProductId) {
    var index = products.findIndex(function(p) { return p.id === editingProductId; });
    if (index !== -1) {
      products[index].name = name;
      products[index].category = category;
      products[index].price = price;
      products[index].quantity = quantity;
      products[index].unit = unit;
      products[index].location = location;
      products[index].description = description;
      products[index].image = image || products[index].image;
      showToast('Product updated successfully!');
    }
  } else {
    var newProduct = {
      id: generateId(),
      name: name,
      category: category,
      price: price,
      quantity: quantity,
      unit: unit,
      location: location,
      description: description,
      image: image || 'https://images.unsplash.com/photo-1457530378978-8bac673b8062?w=400&q=80',
      farmerId: user.id,
      farmerName: user.name
    };
    products.push(newProduct);
    showToast('Product added successfully!');
  }

  setStore('fc_products', products);
  closeModal();
  renderFarmerProducts(user);
  renderFarmerStats(user);
}

function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;

  var products = getStore('fc_products');
  products = products.filter(function(p) { return p.id !== productId; });
  setStore('fc_products', products);

  showToast('Product deleted');
  var user = getCurrentUser();
  renderFarmerProducts(user);
  renderFarmerStats(user);
}

function initFarmerDashboard() {
  var dashboard = document.getElementById('farmer-dashboard');
  if (!dashboard) return;

  var user = guardFarmer();
  if (!user) return;

  var welcome = document.getElementById('farmer-welcome');
  if (welcome) welcome.textContent = 'Welcome, ' + user.name + '!';

  renderFarmerStats(user);
  renderFarmerProducts(user);
  renderFarmerOrders(user);

  document.getElementById('add-product-btn').addEventListener('click', openAddModal);
  document.getElementById('close-modal').addEventListener('click', closeModal);
  document.getElementById('product-form').addEventListener('submit', handleProductForm);

  document.getElementById('product-modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
}

document.addEventListener('DOMContentLoaded', initFarmerDashboard);