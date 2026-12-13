function renderCart() {
  var itemsContainer = document.getElementById('cart-items');
  var summaryContainer = document.getElementById('cart-summary');
  if (!itemsContainer || !summaryContainer) return;

  var user = getCurrentUser();
  if (!user) {
    itemsContainer.innerHTML = '<div class="empty-state"><div class="icon">🔒</div><h3>Please Login</h3><p>You need to login to view your cart.</p><a href="login.html" class="btn btn-primary" style="margin-top:12px;">Login</a></div>';
    summaryContainer.innerHTML = '';
    return;
  }

  var cart = getStore('fc_cart');
  cart = cart.filter(function(item) { return item.buyerId === user.id; });

  if (cart.length === 0) {
    itemsContainer.innerHTML = '<div class="empty-state"><div class="icon">🛒</div><h3>Your Cart is Empty</h3><p>Start adding products from the marketplace.</p><a href="products.html" class="btn btn-primary" style="margin-top:12px;">Browse Products</a></div>';
    summaryContainer.innerHTML = '';
    return;
  }

  var html = '';
  var total = 0;

  cart.forEach(function(item) {
    var subtotal = item.price * item.qty;
    total += subtotal;

    html += '<div class="cart-item">' +
      '<img src="' + item.image + '" alt="' + item.name + '" onerror="this.src=\'https://images.unsplash.com/photo-1457530378978-8bac673b8062?w=400&q=80\'" />' +
      '<div class="cart-item-details">' +
        '<h4>' + item.name + '</h4>' +
        '<p class="product-meta">👨‍🌾 ' + item.farmerName + '</p>' +
        '<p class="price">' + formatPrice(item.price) + ' / ' + item.unit + '</p>' +
      '</div>' +
      '<div class="qty-selector">' +
        '<button onclick="changeCartQty(\'' + item.productId + '\', -1)">−</button>' +
        '<input type="number" value="' + item.qty + '" min="1" readonly style="width:40px;" />' +
        '<button onclick="changeCartQty(\'' + item.productId + '\', 1)">+</button>' +
      '</div>' +
      '<div style="text-align:right; min-width:90px;">' +
        '<p style="font-weight:700; color:var(--accent-dark);">' + formatPrice(subtotal) + '</p>' +
        '<button class="btn btn-danger btn-sm" style="margin-top:6px;" onclick="removeFromCart(\'' + item.productId + '\')">Remove</button>' +
      '</div>' +
    '</div>';
  });

  itemsContainer.innerHTML = html;

  summaryContainer.innerHTML =
    '<h3>Order Summary</h3>' +
    '<div class="summary-row"><span>Items (' + cart.length + ')</span><span>' + formatPrice(total) + '</span></div>' +
    '<div class="summary-row"><span>Delivery</span><span style="color:var(--primary);">Free</span></div>' +
    '<div class="summary-row"><span>Total</span><span>' + formatPrice(total) + '</span></div>' +
    '<button class="btn btn-accent" onclick="checkout()">Place Order</button>' +
    '<a href="products.html" class="btn btn-outline" style="width:100%; margin-top:8px;">Continue Shopping</a>';
}

function changeCartQty(productId, delta) {
  var user = getCurrentUser();
  if (!user) return;

  var cart = getStore('fc_cart');
  var item = cart.find(function(i) {
    return i.productId === productId && i.buyerId === user.id;
  });

  if (!item) return;

  item.qty += delta;
  if (item.qty < 1) item.qty = 1;

  setStore('fc_cart', cart);
  renderCart();
}

function removeFromCart(productId) {
  var user = getCurrentUser();
  if (!user) return;

  var cart = getStore('fc_cart');
  cart = cart.filter(function(i) {
    return !(i.productId === productId && i.buyerId === user.id);
  });

  setStore('fc_cart', cart);
  showToast('Item removed from cart');
  renderCart();
}

function checkout() {
  var user = getCurrentUser();
  if (!user) return;

  var cart = getStore('fc_cart');
  var myCart = cart.filter(function(i) { return i.buyerId === user.id; });

  if (myCart.length === 0) {
    showToast('Cart is empty!');
    return;
  }

  var orders = getStore('fc_orders');

  myCart.forEach(function(item) {
    var order = {
      id: generateId(),
      productId: item.productId,
      productName: item.name,
      productImage: item.image,
      price: item.price,
      qty: item.qty,
      unit: item.unit,
      total: item.price * item.qty,
      farmerId: item.farmerId,
      farmerName: item.farmerName,
      buyerId: user.id,
      buyerName: user.name,
      buyerEmail: user.email,
      status: 'Pending',
      orderDate: new Date().toISOString()
    };
    orders.push(order);
  });

  setStore('fc_orders', orders);

  cart = cart.filter(function(i) { return i.buyerId !== user.id; });
  setStore('fc_cart', cart);

  showToast('Order placed successfully! 🎉');

  setTimeout(function() {
    window.location.href = 'orders.html';
  }, 1500);
}

document.addEventListener('DOMContentLoaded', renderCart);