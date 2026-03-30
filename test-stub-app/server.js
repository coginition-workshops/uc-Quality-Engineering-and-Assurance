const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Test credentials loaded from environment variables (see test-users.json for values)
const TEST_PASSWORD = process.env.TEST_USER_PASSWORD || process.env.STUB_APP_PASSWORD || 'default';

// Helper to wrap page content in a common layout
function layout(title, body) {
  return `<!DOCTYPE html><html><head><title>${title}</title></head><body>
    <div class="nav-menu">
      <a href="/dashboard">Dashboard</a>
      <a href="/profile">My Profile</a>
      <a href="/transactions">Transaction History</a>
      <a href="/settings">Settings</a>
    </div>
    ${body}
  </body></html>`;
}

// ==================== LOGIN PAGE ====================
app.get('/login', (req, res) => {
  res.send(layout('Login', `
    <h1>Login</h1>
    <form id="login-form" method="POST" action="/login">
      <input id="email-input" name="email" type="email" placeholder="Enter your email">
      <input id="password-input" name="password" type="password" placeholder="Enter your password">
      <button id="login-button" type="submit">Log in</button>
    </form>
    <a href="/forgot-password">Forgot Password?</a>
    <a href="/register">Register</a>
  `));
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email) {
    return res.send(layout('Login', `
      <h1>Login</h1>
      <form id="login-form" method="POST" action="/login">
        <input id="email-input" name="email" type="email" placeholder="Enter your email">
        <input id="password-input" name="password" type="password" placeholder="Enter your password">
        <button id="login-button" type="submit">Log in</button>
      </form>
      <div class="error-message" role="alert">Email is required</div>
      <a href="/forgot-password">Forgot Password?</a>
    `));
  }
  if (!password) {
    return res.send(layout('Login', `
      <h1>Login</h1>
      <form id="login-form" method="POST" action="/login">
        <input id="email-input" name="email" type="email" placeholder="Enter your email">
        <input id="password-input" name="password" type="password" placeholder="Enter your password">
        <button id="login-button" type="submit">Log in</button>
      </form>
      <div class="error-message" role="alert">Password is required</div>
      <a href="/forgot-password">Forgot Password?</a>
    `));
  }
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.send(layout('Login', `
      <h1>Login</h1>
      <form id="login-form" method="POST" action="/login">
        <input id="email-input" name="email" type="email" placeholder="Enter your email">
        <input id="password-input" name="password" type="password" placeholder="Enter your password">
        <button id="login-button" type="submit">Log in</button>
      </form>
      <div class="error-message" role="alert">Invalid email format</div>
      <a href="/forgot-password">Forgot Password?</a>
    `));
  }
  // Track failed login attempts for account lockout
  if (!global.loginAttempts) global.loginAttempts = {};
  if (password !== TEST_PASSWORD) {
    if (!global.loginAttempts[email]) global.loginAttempts[email] = 0;
    global.loginAttempts[email]++;
    if (global.loginAttempts[email] >= 5) {
      return res.send(layout('Login', `
        <h1>Login</h1>
        <form id="login-form" method="POST" action="/login">
          <input id="email-input" name="email" type="email" placeholder="Enter your email">
          <input id="password-input" name="password" type="password" placeholder="Enter your password">
          <button id="login-button" type="submit">Log in</button>
        </form>
        <div class="account-locked-message" role="alert">Your account has been locked due to multiple failed login attempts</div>
        <a href="/forgot-password">Forgot Password?</a>
      `));
    }
    return res.send(layout('Login', `
      <h1>Login</h1>
      <form id="login-form" method="POST" action="/login">
        <input id="email-input" name="email" type="email" placeholder="Enter your email">
        <input id="password-input" name="password" type="password" placeholder="Enter your password">
        <button id="login-button" type="submit">Log in</button>
      </form>
      <div class="error-message" role="alert">Invalid credentials. Please try again.</div>
      <a href="/forgot-password">Forgot Password?</a>
    `));
  }
  // Successful login
  global.loginAttempts[email] = 0;
  res.redirect('/dashboard');
});

// ==================== DASHBOARD PAGE ====================
app.get('/dashboard', (req, res) => {
  res.send(layout('Dashboard', `
    <div class="dashboard-content">
      <div class="dashboard-header"><h1>Dashboard</h1></div>
      <div class="user-name">testuser</div>
      <input id="search-input" name="search" type="search" placeholder="Search...">
      <button id="search-button" type="button" onclick="doSearch()">Search</button>
      <button id="search-clear-button" type="button" onclick="clearSearch()">Clear</button>
      <button class="logout-button" onclick="window.location.href='/login'">Logout</button>
    </div>
    <script>
      function doSearch() {
        var q = document.getElementById('search-input').value;
        if (!q || q.trim() === '') {
          // Show validation message inline
          var existing = document.querySelector('.search-validation-message');
          if (!existing) {
            var msg = document.createElement('div');
            msg.className = 'search-validation-message';
            msg.textContent = 'Please enter a search term';
            document.querySelector('.dashboard-content').appendChild(msg);
          }
          return;
        }
        window.location.href = '/search?q=' + encodeURIComponent(q);
      }
      function clearSearch() {
        document.getElementById('search-input').value = '';
        // Remove search results if present
        var results = document.querySelector('.search-results');
        if (results) results.remove();
        var resultsPage = document.querySelector('.search-results-page');
        if (resultsPage) resultsPage.remove();
        var noResults = document.querySelector('.no-results-message');
        if (noResults) noResults.remove();
        var validation = document.querySelector('.search-validation-message');
        if (validation) validation.remove();
        var count = document.querySelector('.search-result-count');
        if (count) count.remove();
      }
    </script>
  `));
});

app.get('/home', (req, res) => res.redirect('/dashboard'));

// ==================== SEARCH RESULTS ====================
app.get('/search', (req, res) => {
  const q = req.query.q || '';
  // Sanitize XSS: strip tags for value attribute, encode for display
  const stripped = q.replace(/<[^>]*>/g, '');
  const sanitized = q.replace(/</g, '&lt;').replace(/>/g, '&gt;');

  if (!q || q.trim() === '') {
    return res.send(layout('Dashboard', `
      <div class="dashboard-content">
        <div class="dashboard-header"><h1>Dashboard</h1></div>
        <div class="user-name">testuser</div>
        <input id="search-input" name="search" type="search" value="" placeholder="Search...">
        <button id="search-button" type="button" onclick="doSearch()">Search</button>
        <button id="search-clear-button" type="button" onclick="clearSearch()">Clear</button>
        <div class="search-validation-message">Please enter a search term</div>
        <button class="logout-button" onclick="window.location.href='/login'">Logout</button>
      </div>
      <script>
        function doSearch() {
          var q = document.getElementById('search-input').value;
          if (!q || q.trim() === '') {
            var existing = document.querySelector('.search-validation-message');
            if (!existing) {
              var msg = document.createElement('div');
              msg.className = 'search-validation-message';
              msg.textContent = 'Please enter a search term';
              document.querySelector('.dashboard-content').appendChild(msg);
            }
            return;
          }
          window.location.href = '/search?q=' + encodeURIComponent(q);
        }
        function clearSearch() {
          document.getElementById('search-input').value = '';
          window.location.href = '/dashboard';
        }
      </script>
    `));
  }

  // Check for known results
  const knownTerms = ['transactions', 'payment', 'transfer', 'account'];
  const hasResults = knownTerms.some(t => q.toLowerCase().includes(t));

  if (hasResults) {
    res.send(layout('Search Results', `
      <div class="dashboard-content">
        <div class="dashboard-header"><h1>Dashboard</h1></div>
        <div class="user-name">testuser</div>
        <input id="search-input" name="search" type="search" value="${stripped}" placeholder="Search...">
        <button id="search-button" type="button" onclick="doSearch()">Search</button>
        <button id="search-clear-button" type="button" onclick="clearSearch()">Clear</button>
        <div class="search-results-page">
          <div class="search-result-count">3 results found</div>
          <div class="search-results">
            <div class="search-result-item">Payment transactions for March 2025</div>
            <div class="search-result-item">Wire transfer transactions history</div>
            <div class="search-result-item">Transactions overview dashboard</div>
          </div>
        </div>
        <button class="logout-button" onclick="window.location.href='/login'">Logout</button>
      </div>
      <script>
        function doSearch() {
          var q = document.getElementById('search-input').value;
          window.location.href = '/search?q=' + encodeURIComponent(q);
        }
        function clearSearch() {
          document.getElementById('search-input').value = '';
          window.location.href = '/dashboard';
        }
      </script>
    `));
  } else {
    res.send(layout('Search Results', `
      <div class="dashboard-content">
        <div class="dashboard-header"><h1>Dashboard</h1></div>
        <div class="user-name">testuser</div>
        <input id="search-input" name="search" type="search" value="${stripped}" placeholder="Search...">
        <button id="search-button" type="button" onclick="doSearch()">Search</button>
        <button id="search-clear-button" type="button" onclick="clearSearch()">Clear</button>
        <div class="search-results-page">
          <div class="no-results-message">No results found for "${sanitized}"</div>
        </div>
        <button class="logout-button" onclick="window.location.href='/login'">Logout</button>
      </div>
      <script>
        function doSearch() {
          var q = document.getElementById('search-input').value;
          window.location.href = '/search?q=' + encodeURIComponent(q);
        }
        function clearSearch() {
          document.getElementById('search-input').value = '';
          window.location.href = '/dashboard';
        }
      </script>
    `));
  }
});

// ==================== REGISTRATION PAGE ====================
app.get('/register', (req, res) => {
  res.send(layout('Register', `
    <h1>Register</h1>
    <form method="POST" action="/register">
      <input id="username-input" name="username" type="text" placeholder="Enter username">
      <input id="email-input" name="email" type="email" placeholder="Enter your email">
      <input id="password-input" name="password" type="password" placeholder="Enter your password">
      <input id="confirm-password-input" name="confirmPassword" type="password" placeholder="Confirm password">
      <button id="register-button" type="submit">Register</button>
    </form>
  `));
});

app.post('/register', (req, res) => {
  const { username, email, password, confirmPassword } = req.body;
  let error = null;

  if (!username || !email || !password || !confirmPassword) {
    error = 'All fields are required. Username, email, password and confirmation are mandatory.';
  } else if (email === 'existing@example.com') {
    error = 'Email already exists. Please use a different email address.';
  } else if (password !== confirmPassword) {
    error = 'Passwords do not match. Please re-enter.';
  } else if (password.length < 8) {
    error = 'Password must be at least 8 characters long and contain uppercase, lowercase, number and special character.';
  }

  if (error) {
    return res.send(layout('Register', `
      <h1>Register</h1>
      <div class="error-message" role="alert">${error}</div>
      <form method="POST" action="/register">
        <input id="username-input" name="username" type="text" placeholder="Enter username" value="${username || ''}">
        <input id="email-input" name="email" type="email" placeholder="Enter your email" value="${email || ''}">
        <input id="password-input" name="password" type="password" placeholder="Enter your password">
        <input id="confirm-password-input" name="confirmPassword" type="password" placeholder="Confirm password">
        <button id="register-button" type="submit">Register</button>
      </form>
    `));
  }

  res.send(layout('Register', `
    <h1>Register</h1>
    <div class="success-message">Registration successful! You can now log in.</div>
    <a href="/login">Go to Login</a>
  `));
});

// ==================== FORGOT PASSWORD PAGE ====================
app.get('/forgot-password', (req, res) => {
  res.send(layout('Forgot Password', `
    <h1>Forgot Password</h1>
    <div class="forgot-password-form">
      <form method="POST" action="/forgot-password">
        <input id="forgot-email-input" name="email" type="email" placeholder="Enter your email">
        <button id="send-reset-link-button" type="submit">Send Reset Link</button>
      </form>
    </div>
    <a href="/login">Back to Login</a>
  `));
});

app.post('/forgot-password', (req, res) => {
  const { email } = req.body;
  let successMsg = null;
  let errorMsg = null;

  if (!email || email.trim() === '') {
    errorMsg = 'Email is required';
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorMsg = 'Please enter a valid email address';
    } else if (email === 'unknown@example.com') {
      errorMsg = 'No account found with this email address';
    } else {
      successMsg = 'Password reset link has been sent to your email. Please check your inbox.';
    }
  }

  res.send(layout('Forgot Password', `
    <h1>Forgot Password</h1>
    ${successMsg ? `<div class="forgot-password-success">${successMsg}</div>` : ''}
    ${errorMsg ? `<div class="forgot-password-error">${errorMsg}</div>` : ''}
    <div class="forgot-password-form">
      <form method="POST" action="/forgot-password">
        <input id="forgot-email-input" name="email" type="email" placeholder="Enter your email" value="${email || ''}">
        <button id="send-reset-link-button" type="submit">Send Reset Link</button>
      </form>
    </div>
    <a href="/login">Back to Login</a>
  `));
});

// ==================== PROFILE PAGE ====================
let profileData = {
  displayName: 'testuser',
  email: 'testuser@example.com',
  phone: '555-000-0000'
};

app.get('/profile', (req, res) => {
  res.send(layout('Profile', `
    <div class="profile-page">
      <h1>My Profile</h1>
      <form method="POST" action="/profile">
        <label>Display Name</label>
        <input id="display-name-input" name="displayName" type="text" placeholder="Enter your name" value="${profileData.displayName}">
        <label>Email</label>
        <input id="profile-email-input" name="email" type="email" value="${profileData.email}" readonly disabled>
        <label>Phone</label>
        <input id="phone-input" name="phone" type="tel" placeholder="Enter phone number" value="${profileData.phone}">
        <button id="save-profile-button" type="submit">Save Changes</button>
        <button id="cancel-profile-button" type="button" onclick="window.location.href='/profile'">Cancel</button>
      </form>
    </div>
  `));
});

app.post('/profile', (req, res) => {
  const { displayName, phone } = req.body;
  let successMsg = null;
  let errorMsg = null;

  if (!displayName || displayName.trim() === '') {
    errorMsg = 'Display name is required';
  } else if (phone) {
    const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
    if (!phoneRegex.test(phone)) {
      errorMsg = 'Please enter a valid phone number (format: 555-123-4567)';
    }
  }

  if (errorMsg) {
    return res.send(layout('Profile', `
      <div class="profile-page">
        <h1>My Profile</h1>
        <div class="profile-error">${errorMsg}</div>
        <form method="POST" action="/profile">
          <label>Display Name</label>
          <input id="display-name-input" name="displayName" type="text" placeholder="Enter your name" value="${displayName || ''}">
          <label>Email</label>
          <input id="profile-email-input" name="email" type="email" value="${profileData.email}" readonly disabled>
          <label>Phone</label>
          <input id="phone-input" name="phone" type="tel" placeholder="Enter phone number" value="${phone || profileData.phone}">
          <button id="save-profile-button" type="submit">Save Changes</button>
          <button id="cancel-profile-button" type="button" onclick="window.location.href='/profile'">Cancel</button>
        </form>
      </div>
    `));
  }

  // Update profile data
  profileData.displayName = displayName;
  if (phone) profileData.phone = phone;

  res.send(layout('Profile', `
    <div class="profile-page">
      <h1>My Profile</h1>
      <div class="profile-success">Profile updated successfully</div>
      <form method="POST" action="/profile">
        <label>Display Name</label>
        <input id="display-name-input" name="displayName" type="text" placeholder="Enter your name" value="${profileData.displayName}">
        <label>Email</label>
        <input id="profile-email-input" name="email" type="email" value="${profileData.email}" readonly disabled>
        <label>Phone</label>
        <input id="phone-input" name="phone" type="tel" placeholder="Enter phone number" value="${profileData.phone}">
        <button id="save-profile-button" type="submit">Save Changes</button>
        <button id="cancel-profile-button" type="button" onclick="window.location.href='/profile'">Cancel</button>
      </form>
    </div>
  `));
});

// ==================== SETTINGS / CHANGE PASSWORD ====================
app.get('/settings', (req, res) => {
  res.send(layout('Settings', `
    <h1>Account Settings</h1>
    <div class="settings-menu">
      <a href="#" onclick="document.getElementById('change-password-section').style.display='block'; return false;">Change Password</a>
    </div>
    <div id="change-password-section" class="change-password-form" style="display:none;">
      <h2>Change Password</h2>
      <form method="POST" action="/settings/change-password">
        <input id="current-password-input" name="currentPassword" type="password" placeholder="Enter current password">
        <input id="new-password-input" name="newPassword" type="password" placeholder="Enter new password">
        <input id="confirm-new-password-input" name="confirmNewPassword" type="password" placeholder="Confirm new password">
        <button id="update-password-button" type="submit">Update Password</button>
      </form>
    </div>
  `));
});

app.post('/settings/change-password', (req, res) => {
  const { currentPassword, newPassword, confirmNewPassword } = req.body;
  let successMsg = null;
  let errorMsg = null;

  if (currentPassword !== TEST_PASSWORD) {
    errorMsg = 'Current password is incorrect';
  } else if (newPassword !== confirmNewPassword) {
    errorMsg = 'New passwords do not match';
  } else if (newPassword.length < 8) {
    errorMsg = 'Password must be at least 8 characters long';
  } else if (newPassword === currentPassword) {
    errorMsg = 'New password must be different from current password';
  } else {
    successMsg = 'Password changed successfully';
  }

  res.send(layout('Settings', `
    <h1>Account Settings</h1>
    <div class="settings-menu">
      <a href="#" onclick="document.getElementById('change-password-section').style.display='block'; return false;">Change Password</a>
    </div>
    ${successMsg ? `<div class="change-password-success">${successMsg}</div>` : ''}
    ${errorMsg ? `<div class="change-password-error">${errorMsg}</div>` : ''}
    <div id="change-password-section" class="change-password-form">
      <h2>Change Password</h2>
      <form method="POST" action="/settings/change-password">
        <input id="current-password-input" name="currentPassword" type="password" placeholder="Enter current password">
        <input id="new-password-input" name="newPassword" type="password" placeholder="Enter new password">
        <input id="confirm-new-password-input" name="confirmNewPassword" type="password" placeholder="Confirm new password">
        <button id="update-password-button" type="submit">Update Password</button>
      </form>
    </div>
  `));
});

// ==================== TRANSACTION HISTORY PAGE ====================
const transactions = [];
for (let i = 1; i <= 15; i++) {
  const statuses = ['Completed', 'Pending', 'Failed'];
  const month = String(Math.ceil(i / 2)).padStart(2, '0');
  transactions.push({
    id: i,
    date: `2025-${month}-${String(10 + i).padStart(2, '0')}`,
    description: `Transaction #${1000 + i} - ${i % 2 === 0 ? 'Wire Transfer' : 'Payment'}`,
    amount: `$${(i * 123.45).toFixed(2)}`,
    status: statuses[i % 3],
    reference: `REF-${2025}${String(i).padStart(5, '0')}`
  });
}

app.get('/transactions', (req, res) => {
  const startDate = req.query.startDate || '';
  const endDate = req.query.endDate || '';
  const status = req.query.status || '';
  const page = parseInt(req.query.page) || 1;
  const perPage = 10;

  let filtered = [...transactions];
  if (startDate && endDate) {
    filtered = filtered.filter(t => t.date >= startDate && t.date <= endDate);
  }
  if (status) {
    filtered = filtered.filter(t => t.status === status);
  }

  const totalPages = Math.ceil(filtered.length / perPage);
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  let tableRows = '';
  if (pageData.length === 0) {
    tableRows = '';
  } else {
    tableRows = pageData.map(t => `
      <tr class="transaction-row" onclick="showDetail(${t.id})" style="cursor:pointer;">
        <td>${t.date}</td>
        <td>${t.description}</td>
        <td>${t.amount}</td>
        <td>${t.status}</td>
      </tr>
    `).join('');
  }

  const noTransactionsHtml = pageData.length === 0
    ? `<div class="no-transactions-message">No transactions found for the selected filters</div>`
    : '';

  const tableHtml = pageData.length > 0
    ? `<table class="transaction-table">
        <thead><tr><th>Date</th><th>Description</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table>`
    : '';

  const paginationHtml = filtered.length > perPage
    ? `<div class="pagination-controls">
        <span class="pagination-current">${page}</span> of ${totalPages}
        ${page < totalPages ? `<a class="pagination-next" href="/transactions?page=${page + 1}&startDate=${startDate}&endDate=${endDate}&status=${status}">Next</a>` : ''}
      </div>`
    : '';

  // Detail section (hidden, shown via JS)
  const detailHtml = `
    <div class="transaction-detail" id="transaction-detail" style="display:none;">
      <div class="detail-date"></div>
      <div class="detail-description"></div>
      <div class="detail-amount"></div>
      <div class="detail-status"></div>
      <div class="detail-reference"></div>
    </div>
  `;

  const txDataScript = `
    <script>
      var txData = ${JSON.stringify(transactions)};
      function showDetail(id) {
        var tx = txData.find(function(t) { return t.id === id; });
        if (tx) {
          document.querySelector('.detail-date').textContent = 'Date: ' + tx.date;
          document.querySelector('.detail-description').textContent = 'Description: ' + tx.description;
          document.querySelector('.detail-amount').textContent = 'Amount: ' + tx.amount;
          document.querySelector('.detail-status').textContent = 'Status: ' + tx.status;
          document.querySelector('.detail-reference').textContent = 'Reference: ' + tx.reference;
          document.getElementById('transaction-detail').style.display = 'block';
        }
      }
      function applyFilter() {
        var s = document.getElementById('start-date-input').value;
        var e = document.getElementById('end-date-input').value;
        var st = document.getElementById('status-filter-select').value;
        window.location.href = '/transactions?startDate=' + s + '&endDate=' + e + '&status=' + st;
      }
    </script>
  `;

  res.send(layout('Transaction History', `
    <div class="transaction-history-page">
      <div class="transaction-history-title">Transaction History</div>
      <div class="filters">
        <input id="start-date-input" type="text" placeholder="YYYY-MM-DD" value="${startDate}">
        <input id="end-date-input" type="text" placeholder="YYYY-MM-DD" value="${endDate}">
        <select id="status-filter-select">
          <option value="">All</option>
          <option value="Completed" ${status === 'Completed' ? 'selected' : ''}>Completed</option>
          <option value="Pending" ${status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="Failed" ${status === 'Failed' ? 'selected' : ''}>Failed</option>
        </select>
        <button id="apply-filter-button" type="button" onclick="applyFilter()">Apply Filter</button>
      </div>
      ${noTransactionsHtml}
      ${tableHtml}
      ${paginationHtml}
      ${detailHtml}
    </div>
    ${txDataScript}
  `));
});

// ==================== ROOT REDIRECT ====================
app.get('/', (req, res) => res.redirect('/login'));

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Test stub app running on http://localhost:${PORT}`);
});
