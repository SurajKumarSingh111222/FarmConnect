function initRegister() {
  var form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var name = document.getElementById('reg-name').value.trim();
    var email = document.getElementById('reg-email').value.trim().toLowerCase();
    var password = document.getElementById('reg-password').value;
    var confirm = document.getElementById('reg-confirm').value;
    var role = document.getElementById('reg-role').value;
    var location = document.getElementById('reg-location').value.trim();
    var alertBox = document.getElementById('reg-alert');

    if (!name || !email || !password || !confirm || !role || !location) {
      showAlert(alertBox, 'Please fill in all fields.', 'error');
      return;
    }

    if (password.length < 4) {
      showAlert(alertBox, 'Password must be at least 4 characters.', 'error');
      return;
    }

    if (password !== confirm) {
      showAlert(alertBox, 'Passwords do not match.', 'error');
      return;
    }

    var users = getStore('fc_users');
    var exists = users.find(function(u) { return u.email === email; });
    if (exists) {
      showAlert(alertBox, 'An account with this email already exists.', 'error');
      return;
    }

    var newUser = {
      id: generateId(),
      name: name,
      email: email,
      password: password,
      role: role,
      location: location,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    setStore('fc_users', users);

    showAlert(alertBox, 'Registration successful! Redirecting to login...', 'success');

    setTimeout(function() {
      window.location.href = 'login.html';
    }, 1500);
  });
}

function initLogin() {
  var form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var email = document.getElementById('login-email').value.trim().toLowerCase();
    var password = document.getElementById('login-password').value;
    var alertBox = document.getElementById('login-alert');

    if (!email || !password) {
      showAlert(alertBox, 'Please enter both email and password.', 'error');
      return;
    }

    var users = getStore('fc_users');
    var user = users.find(function(u) {
      return u.email === email && u.password === password;
    });

    if (!user) {
      showAlert(alertBox, 'Invalid email or password.', 'error');
      return;
    }

    setCurrentUser(user);
    showAlert(alertBox, 'Login successful! Redirecting...', 'success');

    setTimeout(function() {
      if (user.role === 'farmer') {
        window.location.href = 'farmer-dashboard.html';
      } else {
        window.location.href = 'buyer-dashboard.html';
      }
    }, 1000);
  });
}

function showAlert(el, msg, type) {
  if (!el) return;
  el.textContent = msg;
  el.className = 'alert alert-' + type;
  el.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', function() {
  initRegister();
  initLogin();
});