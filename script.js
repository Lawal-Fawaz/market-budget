// Shared authentication and dashboard script
let users = JSON.parse(localStorage.getItem("users")) || [];
let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
let signupForm = document.getElementById("signup-form");
let loginForm = document.getElementById("login-form");
let dashboard = document.getElementById("overview");
let hideTimer;
let slideTimer;
let selectedAction = "";
let selectedIndex = -1;
let userKey = loggedInUser ? "marketbudget_" + loggedInUser.email + "_" : "";
let budget = 0;
let itemNames = [];
let quantities = [];
let prices = [];
let totals = [];
let startedAt = "";
let budgetHistory = [];

function showMessage(message, color) {
  let notification = document.getElementById("notification");
  clearTimeout(hideTimer);
  clearTimeout(slideTimer);
  notification.textContent = message;
  notification.style.backgroundColor = color;
  notification.style.display = "block";
  notification.style.animation = "slideDown 0.5s ease";
  slideTimer = setTimeout(() => {
    notification.style.animation = "slideUp 0.5s ease forwards";
  }, 4000);
  hideTimer = setTimeout(() => {
    notification.style.display = "none";
  }, 4500);
}

function showLoading(message) {
  let button = document.querySelector(".auth-button");
  button.disabled = true;
  button.innerHTML = `<span class="loading-spinner"></span>${message}`;
}

// Practice authentication only: never use real passwords.
function signUp() {
  let firstName = document.getElementById("first-name").value.trim();
  let lastName = document.getElementById("last-name").value.trim();
  let email = document
    .getElementById("signup-email")
    .value.trim()
    .toLowerCase();
  let password = document.getElementById("signup-password").value;
  let confirmPassword = document.getElementById("confirm-password").value;
  if (!firstName || !lastName || !email || !password.trim()) {
    showMessage("Please fill all fields", "red");
  } else if (password.length < 8) {
    showMessage("Password must contain at least 8 characters", "red");
  } else if (password != confirmPassword) {
    showMessage("Passwords do not match", "red");
  } else {
    users = JSON.parse(localStorage.getItem("users")) || [];
    let existingUser = false;
    for (let index = 0; index < users.length; index++) {
      if (users[index].email == email) {
        existingUser = true;
      }
    }
    if (existingUser) {
      showMessage("Email already registered", "red");
    } else {
      users.push({
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
      });
      localStorage.setItem("users", JSON.stringify(users));
      showLoading("Creating account...");
      showMessage("Account created successfully", "green");
      setTimeout(() => {
        signupForm.reset();
        window.location.replace("login.html");
      }, 2000);
    }
  }
}

function login() {
  let email = document.getElementById("login-email").value.trim().toLowerCase();
  let password = document.getElementById("login-password").value;
  users = JSON.parse(localStorage.getItem("users")) || [];
  let foundUser = null;
  if (!email || !password.trim()) {
    showMessage("Please fill all fields", "red");
  } else {
    for (let index = 0; index < users.length; index++) {
      if (users[index].email == email && users[index].password == password) {
        foundUser = {
          firstName: users[index].firstName,
          lastName: users[index].lastName,
          email: email,
        };
        break;
      }
    }
    if (foundUser == null) {
      showMessage("Incorrect email or password", "red");
    } else {
      loggedInUser = foundUser;
      localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
      showLoading("Signing in...");
      showMessage("Login successful", "green");
      setTimeout(() => {
        window.location.replace("index.html");
      }, 2000);
    }
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.replace("login.html");
}

function displayUser() {
  document.getElementById("profile-name").textContent =
    loggedInUser.firstName + " " + loggedInUser.lastName;
  document.getElementById("profile-email").textContent = loggedInUser.email;
  document.getElementById("profile-avatar").textContent =
    loggedInUser.firstName.charAt(0).toUpperCase() +
    loggedInUser.lastName.charAt(0).toUpperCase();
}

function displayWelcome() {
  let hour = new Date().getHours();
  let greeting;
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }
  document.getElementById("welcome-message").textContent =
    greeting + ", " + loggedInUser.firstName + "! 👋";
  document.getElementById("current-date").textContent =
    new Date().toDateString();
}

// Each account has its own storage keys. Old unassigned keys are untouched.
function loadBudget() {
  budget = Number(localStorage.getItem(userKey + "budget")) || 0;
  itemNames = JSON.parse(localStorage.getItem(userKey + "itemNames")) || [];
  quantities = JSON.parse(localStorage.getItem(userKey + "quantities")) || [];
  prices = JSON.parse(localStorage.getItem(userKey + "prices")) || [];
  totals = JSON.parse(localStorage.getItem(userKey + "totals")) || [];
  startedAt = localStorage.getItem(userKey + "startedAt") || "";
  budgetHistory =
    JSON.parse(localStorage.getItem(userKey + "budgetHistory")) || [];
}

function saveItems() {
  localStorage.setItem(userKey + "itemNames", JSON.stringify(itemNames));
  localStorage.setItem(userKey + "quantities", JSON.stringify(quantities));
  localStorage.setItem(userKey + "prices", JSON.stringify(prices));
  localStorage.setItem(userKey + "totals", JSON.stringify(totals));
}

// Format currency without a custom value-returning function.
let currencyOptions = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

function showConfirmation(message, action) {
  selectedAction = action;
  document.getElementById("confirmation-message").textContent = message;
  document.getElementById("confirmation-modal").style.display = "flex";
}

function cancelAction() {
  document.getElementById("confirmation-modal").style.display = "none";
  selectedAction = "";
  selectedIndex = -1;
}

function confirmAction() {
  document.getElementById("confirmation-modal").style.display = "none";
  if (selectedAction == "endBudget") {
    endBudget();
  } else if (selectedAction == "setBudget") {
    setBudget();
  } else if (selectedAction == "addItem") {
    addItem();
  } else if (selectedAction == "clearAll") {
    if (itemNames.length == 0) {
      showMessage("Your shopping list is empty", "red");
    } else {
      clearAll();
      showMessage("All shopping items cleared successfully", "green");
    }
  } else if (selectedAction == "resetBudget") {
    resetBudget();
  } else if (selectedAction == "deleteHistory") {
    deleteHistory();
  } else if (selectedAction == "deleteItem") {
    deleteItem(selectedIndex);
  } else if (selectedAction == "logout") {
    logout();
  }
  selectedAction = "";
  selectedIndex = -1;
}

function setBudget() {
  let userBudget = Number(document.getElementById("budget-input").value);
  if (budget > 0) {
    showMessage("You already have an active budget", "red");
  } else if (!Number.isFinite(userBudget) || userBudget <= 0) {
    showMessage("Please enter a valid budget", "red");
  } else {
    budget = userBudget;
    startedAt = new Date().toLocaleString("en-GB");
    localStorage.setItem(userKey + "budget", budget);
    localStorage.setItem(userKey + "startedAt", startedAt);
    document.getElementById("budget-input").value = "";
    displayItems();
    showMessage("Budget set successfully", "green");
  }
}

function resetBudget() {
  if (budget > 0) {
    showMessage("Please end your active budget first", "red");
  } else {
    showMessage("You have no active budget to reset", "red");
  }
}

function addItem() {
  let itemName = document.getElementById("item-name").value.trim();
  let quantity = Number(document.getElementById("item-quantity").value);
  let price = Number(document.getElementById("item-price").value);
  if (budget <= 0) {
    showMessage("Set a budget first", "red");
  } else if (
    !itemName ||
    !Number.isInteger(quantity) ||
    quantity <= 0 ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !Number.isFinite(quantity * price)
  ) {
    showMessage("Please fill all fields correctly", "red");
  } else {
    itemNames.push(itemName);
    quantities.push(quantity);
    prices.push(price);
    totals.push(quantity * price);
    saveItems();
    displayItems();
    document.getElementById("item-name").value = "";
    document.getElementById("item-quantity").value = "";
    document.getElementById("item-price").value = "";
    showMessage("Item added successfully", "green");
  }
}

function confirmDeleteItem(index) {
  selectedIndex = index;
  showConfirmation("Are you sure you want to delete this item?", "deleteItem");
}

function deleteItem(index) {
  if (Number.isInteger(index) && index >= 0 && index < itemNames.length) {
    itemNames.splice(index, 1);
    quantities.splice(index, 1);
    prices.splice(index, 1);
    totals.splice(index, 1);
    saveItems();
    displayItems();
    showMessage("Item deleted successfully", "green");
  }
}

function clearAll() {
  itemNames.splice(0, itemNames.length);
  quantities.splice(0, quantities.length);
  prices.splice(0, prices.length);
  totals.splice(0, totals.length);
  saveItems();
  displayItems();
}

function endBudget() {
  if (budget <= 0) {
    showMessage("You have no active budget", "red");
  } else {
    let totalSpent = 0;
    for (let index = 0; index < totals.length; index++) {
      totalSpent += totals[index];
    }
    let completedBudget = {
      budget: budget,
      totalSpent: totalSpent,
      balance: budget - totalSpent,
      startedAt: startedAt,
      endedAt: new Date().toLocaleString("en-GB"),
      itemNames: itemNames.slice(),
      quantities: quantities.slice(),
      prices: prices.slice(),
      totals: totals.slice(),
    };
    budgetHistory.push(completedBudget);
    localStorage.setItem(
      userKey + "budgetHistory",
      JSON.stringify(budgetHistory),
    );
    budget = 0;
    startedAt = "";
    localStorage.removeItem(userKey + "budget");
    localStorage.removeItem(userKey + "startedAt");
    clearAll();
    displayHistory();
    showMessage("Budget ended successfully", "green");
  }
}

function displayItems() {
  let display = document.getElementById("display");
  display.innerHTML = "";
  for (let index = 0; index < itemNames.length; index++) {
    // Use textContent for user-entered names, not HTML.
    display.innerHTML += `<tr><td>${index + 1}</td><td></td><td>${quantities[index]}</td><td>${"₦" + prices[index].toLocaleString("en-NG", currencyOptions)}</td><td>${"₦" + totals[index].toLocaleString("en-NG", currencyOptions)}</td><td><button class="delete-button" onclick="confirmDeleteItem(${index})">Delete</button></td></tr>`;
  }
  for (let index = 0; index < itemNames.length; index++) {
    display.rows[index].cells[1].textContent = itemNames[index];
  }
  if (itemNames.length == 0) {
    display.innerHTML =
      '<tr><td colspan="6" class="empty-list">Your shopping list is empty.</td></tr>';
  }
  let totalSpent = 0;
  for (let index = 0; index < totals.length; index++) {
    totalSpent += totals[index];
  }
  document.getElementById("budget-date").textContent =
    budget > 0 && startedAt ? "🕒 Started: " + startedAt : "";
  document.getElementById("total-budget").textContent =
    "₦" + budget.toLocaleString("en-NG", currencyOptions);
  document.getElementById("total-spent").textContent =
    "₦" + totalSpent.toLocaleString("en-NG", currencyOptions);
  document.getElementById("shopping-total").textContent =
    "₦" + totalSpent.toLocaleString("en-NG", currencyOptions);
  document.getElementById("remaining-balance").textContent =
    "₦" + (budget - totalSpent).toLocaleString("en-NG", currencyOptions);
  document.getElementById("item-count").textContent =
    itemNames.length + " items";
  let percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;
  document.getElementById("budget-percentage").textContent =
    Math.round(percentage) + "%";
  document.getElementById("budget-progress").style.width =
    Math.min(percentage, 100) + "%";
  document
    .getElementById("progress-track")
    .setAttribute("aria-valuenow", Math.min(Math.round(percentage), 100));
}

function displayHistory() {
  let display = document.getElementById("history-display");
  display.innerHTML = "";
  document.getElementById("history-count").textContent =
    budgetHistory.length + " completed budgets";
  for (let index = 0; index < budgetHistory.length; index++) {
    let history = budgetHistory[index];
    display.innerHTML += `<div class="history-card"><div class="section-heading"><h2>${"₦" + history.budget.toLocaleString("en-NG", currencyOptions)}</h2><span class="completed-status">Completed</span></div><p>Total spent: ${"₦" + history.totalSpent.toLocaleString("en-NG", currencyOptions)}</p><p>Balance: ${"₦" + history.balance.toLocaleString("en-NG", currencyOptions)}</p><div class="history-dates"><p>🕒 Started: ${history.startedAt}</p><p>🏁 Ended: ${history.endedAt}</p></div><button class="delete-button" onclick="confirmDeleteHistory(${index})">Delete History</button></div>`;
  }
  if (budgetHistory.length == 0) {
    display.innerHTML =
      '<p class="empty-history">No completed budgets yet.</p>';
  }
}

function confirmDeleteHistory(index) {
  selectedIndex = index;
  showConfirmation(
    "Are you sure you want to delete this budget history?",
    "deleteHistory",
  );
}

function deleteHistory() {
  if (
    Number.isInteger(selectedIndex) &&
    selectedIndex >= 0 &&
    selectedIndex < budgetHistory.length
  ) {
    budgetHistory.splice(selectedIndex, 1);
    localStorage.setItem(
      userKey + "budgetHistory",
      JSON.stringify(budgetHistory),
    );
    displayHistory();
    showMessage("Budget history deleted successfully", "green");
  }
}

// Run only the code needed for the current page.
if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!signupForm.querySelector(".auth-button").disabled) {
      signUp();
    }
  });
}
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!loginForm.querySelector(".auth-button").disabled) {
      login();
    }
  });
}
if (dashboard) {
  if (!loggedInUser) {
    window.location.replace("login.html");
  } else {
    loadBudget();
    displayUser();
    displayWelcome();
    displayItems();
    displayHistory();
    dashboard.hidden = false;
  }
  window.addEventListener("pageshow", function () {
    let currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (
      !currentUser ||
      !loggedInUser ||
      currentUser.email != loggedInUser.email
    ) {
      window.location.replace("login.html");
    }
  });
  window.addEventListener("storage", function (event) {
    if (event.key == "loggedInUser") {
      window.location.reload();
    }
  });
}
