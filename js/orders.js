function renderOrders() {
  var container = document.getElementById('orders-container');
  if (!container) return;

  var user = getCurrentUser();
  if (!user) {
    container.innerHTML = '<div class="empty-state"><div class="icon">🔒</div><h3>Please Login</h3><p>You need to be logged in to view orders.</p><a href="login.html" class="btn btn-primary" style="margin-top:12px;">Login</a></div>';
    return;
  }

  var orders = getStore('fc_orders');

  if (user.role === 'buyer') {
    orders = orders.filter(function(o) { return o.buyerId === user.id; });
  } else if (user.role === 'farmer') {
    orders = orders.filter(function(o) { return o.farmerId === user.id; });
  }

  orders.sort(function(a, b) {
    return new Date(b.orderDate) - new Date(a.orderDate);
  });

  if (orders.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="icon">📦</div><h3>No Orders Yet</h3><p>' + (user.role === 'buyer' ? 'Start shopping to see your orders here.' : 'When buyers order your products, they will appear here.') + '</p><a href="products.html" class="btn btn-primary" style="margin-top:12px;">Browse Products</a></div>';
    return;
  }

  var html = '<div class="table-responsive"><table class="data-table"><thead><tr>' +
    '<th>Order ID</th><th>Product</th><th>Qty</th><th>Price</th><th>Total</th>' +
    '<th>' + (user.role === 'buyer' ? 'Farmer' : 'Buyer') + '</th>' +
    '<th>Date</th><th>Status</th>' +
    (user.role === 'farmer' ? '<th>Action</th>' : '') +
    '</tr></thead><tbody>';

  orders.forEach(function(order) {
    var dateStr = new Date(order.orderDate).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    });

    var badgeClass = 'badge-pending';
    if (order.status === 'Confirmed') badgeClass = 'badge-confirmed';
    if (order.status === 'Delivered') badgeClass = 'badge-delivered';

    html += '<tr>' +
      '<td><strong>' + order.id.slice(0, 10) + '</strong></td>' +
      '<td><div style="display:flex; align-items:center; gap:8px;">' +
        '<img src="' + order.productImage + '" alt="' + order.productName + '" onerror="this.src=\'https://images.unsplash.com/photo-1457530378978-8bac673b8062?w=400&q=80\'" />' +
        order.productName +
      '</div></td>' +
      '<td>' + order.qty + ' ' + order.unit + '</td>' +
      '<td>' + formatPrice(order.price) + '</td>' +
      '<td><strong>' + formatPrice(order.total) + '</strong></td>' +
      '<td>' + (user.role === 'buyer' ? order.farmerName : order.buyerName) + '</td>' +
      '<td>' + dateStr + '</td>' +
      '<td><span class="badge ' + badgeClass + '">' + order.status + '</span></td>';

    if (user.role === 'farmer') {
      html += '<td><select onchange="updateOrderStatus(\'' + order.id + '\', this.value)" class="filter-select" style="padding:6px 10px; font-size:0.85rem;">' +
        '<option value="Pending"' + (order.status === 'Pending' ? ' selected' : '') + '>Pending</option>' +
        '<option value="Confirmed"' + (order.status === 'Confirmed' ? ' selected' : '') + '>Confirmed</option>' +
        '<option value="Delivered"' + (order.status === 'Delivered' ? ' selected' : '') + '>Delivered</option>' +
      '</select></td>';
    }

    html += '</tr>';
  });

  html += '</tbody></table></div>';
  container.innerHTML = html;
}

function updateOrderStatus(orderId, newStatus) {
  var orders = getStore('fc_orders');
  var order = orders.find(function(o) { return o.id === orderId; });
  if (order) {
    order.status = newStatus;
    setStore('fc_orders', orders);
    showToast('Order status updated to ' + newStatus);
    renderOrders();
  }
}

document.addEventListener('DOMContentLoaded', renderOrders);