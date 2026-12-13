const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Fresh Tomatoes',
    category: 'Vegetables',
    price: 40,
    quantity: 500,
    unit: 'kg',
    location: 'Nashik, Maharashtra',
    description: 'Organic red tomatoes freshly picked from the farm. Perfect for salads and cooking.',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80',
    farmerId: 'farmer_default',
    farmerName: 'Rajesh Kumar'
  },
  {
    id: 'p2',
    name: 'Organic Potatoes',
    category: 'Vegetables',
    price: 30,
    quantity: 1000,
    unit: 'kg',
    location: 'Agra, Uttar Pradesh',
    description: 'Farm-fresh potatoes grown without chemicals. Ideal for everyday cooking.',
    image: 'https://images.unsplash.com/photo-1590165482129-1b8b27698780?w=400&q=80',
    farmerId: 'farmer_default',
    farmerName: 'Rajesh Kumar'
  },
  {
    id: 'p3',
    name: 'Basmati Rice',
    category: 'Grains',
    price: 85,
    quantity: 2000,
    unit: 'kg',
    location: 'Dehradun, Uttarakhand',
    description: 'Premium long-grain basmati rice. Aromatic and perfect for biryani.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
    farmerId: 'farmer_default2',
    farmerName: 'Suresh Patel'
  },
  {
    id: 'p4',
    name: 'Whole Wheat',
    category: 'Grains',
    price: 35,
    quantity: 3000,
    unit: 'kg',
    location: 'Indore, Madhya Pradesh',
    description: 'Golden wheat grains, stone ground for the best atta and chapati.',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80',
    farmerId: 'farmer_default2',
    farmerName: 'Suresh Patel'
  },
  {
    id: 'p5',
    name: 'Red Onions',
    category: 'Vegetables',
    price: 25,
    quantity: 800,
    unit: 'kg',
    location: 'Pune, Maharashtra',
    description: 'Crisp red onions fresh from the field. Essential for Indian cooking.',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80',
    farmerId: 'farmer_default',
    farmerName: 'Rajesh Kumar'
  },
  {
    id: 'p6',
    name: 'Mango',
    category: 'Fruits',
    price: 100,
    quantity: 200,
    unit: 'kg',
    location: 'Ratnagiri, Maharashtra',
    description: 'King of mangoes! Sweet, juicy Alphonso mangoes straight from the orchard.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80',
    farmerId: 'farmer_default3',
    farmerName: 'Anita Desai'
  },
  {
    id: 'p7',
    name: 'Kashmiri Apples',
    category: 'Fruits',
    price: 150,
    quantity: 400,
    unit: 'kg',
    location: 'Srinagar, Kashmir',
    description: 'Crunchy and sweet apples from the valleys of Kashmir.',
    image: 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=400&q=80',
    farmerId: 'farmer_default3',
    farmerName: 'Anita Desai'
  },
  {
    id: 'p8',
    name: 'Sweet Corn',
    category: 'Vegetables',
    price: 45,
    quantity: 600,
    unit: 'kg',
    location: 'Mysore, Karnataka',
    description: 'Tender sweet corn cobs perfect for grilling and soups.',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&q=80',
    farmerId: 'farmer_default2',
    farmerName: 'Suresh Patel'
  },
  {
    id: 'p9',
    name: 'Fresh Cauliflower',
    category: 'Vegetables',
    price: 35,
    quantity: 300,
    unit: 'kg',
    location: 'Shimla, Himachal Pradesh',
    description: 'Snow-white cauliflower heads, organically grown in the hills.',
    image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=400&q=80',
    farmerId: 'farmer_default',
    farmerName: 'Rajesh Kumar'
  },
  {
    id: 'p10',
    name: 'Orange Carrots',
    category: 'Vegetables',
    price: 50,
    quantity: 350,
    unit: 'kg',
    location: 'Ooty, Tamil Nadu',
    description: 'Bright orange carrots full of vitamins. Great for juice and salads.',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80',
    farmerId: 'farmer_default3',
    farmerName: 'Anita Desai'
  }
];

function initSeedData() {
  var storedProducts = localStorage.getItem('fc_products');
  if (!storedProducts) {
    localStorage.setItem('fc_products', JSON.stringify(DEFAULT_PRODUCTS));
  } else {
    var products = JSON.parse(storedProducts);
    DEFAULT_PRODUCTS.forEach(function(defaultProduct) {
      var storedProduct = products.find(function(product) {
        return product.id === defaultProduct.id;
      });
      if (storedProduct && storedProduct.farmerId === defaultProduct.farmerId) {
        storedProduct.name = defaultProduct.name;
        storedProduct.price = defaultProduct.price;
        storedProduct.image = defaultProduct.image;
        storedProduct.unit = defaultProduct.unit;
      }
    });
    localStorage.setItem('fc_products', JSON.stringify(products));
  }
  if (!localStorage.getItem('fc_cart')) {
    localStorage.setItem('fc_cart', JSON.stringify([]));
  }
  if (!localStorage.getItem('fc_orders')) {
    localStorage.setItem('fc_orders', JSON.stringify([]));
  }
  if (!localStorage.getItem('fc_users')) {
    localStorage.setItem('fc_users', JSON.stringify([]));
  }
}

initSeedData();

function getStore(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function setStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCurrentUser() {
  var user = localStorage.getItem('fc_currentUser');
  return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
  localStorage.setItem('fc_currentUser', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('fc_currentUser');
  window.location.href = 'index.html';
}

function updateNavbar() {
  var user = getCurrentUser();
  var navLinks = document.getElementById('nav-links');
  if (!navLinks) return;

  var links = '';
  links += '<a href="index.html">Home</a>';
  links += '<a href="products.html">Products</a>';
  links += '<a href="about.html">About</a>';

  if (user) {
    var dashLink = user.role === 'farmer' ? 'farmer-dashboard.html' : 'buyer-dashboard.html';
    links += '<a href="' + dashLink + '">Dashboard</a>';
    links += '<a href="cart.html">Cart 🛒</a>';
    links += '<a href="orders.html">Orders</a>';
    links += '<span class="nav-user">Hi, ' + user.name + '</span>';
    links += '<a href="#" class="btn btn-outline btn-sm" id="logout-btn">Logout</a>';
  } else {
    links += '<a href="login.html" class="btn btn-outline btn-sm">Login</a>';
    links += '<a href="register.html" class="btn btn-primary btn-sm">Register</a>';
  }

  navLinks.innerHTML = links;

  var logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      logout();
    });
  }
}

function initHamburger() {
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
  }
}

function showToast(message, duration) {
  duration = duration || 2500;
  var existing = document.querySelector('.toast');
  if (existing) existing.remove();

  var toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(function() { toast.classList.add('show'); }, 10);

  setTimeout(function() {
    toast.classList.remove('show');
    setTimeout(function() { toast.remove(); }, 300);
  }, duration);
}

function generateId() {
  return 'id_' + Math.random().toString(36).substr(2, 9);
}

function formatPrice(num) {
  return '₹' + Number(num).toLocaleString('en-IN');
}

document.addEventListener('DOMContentLoaded', function() {
  updateNavbar();
  initHamburger();

  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('#nav-links a');
  links.forEach(function(link) {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});