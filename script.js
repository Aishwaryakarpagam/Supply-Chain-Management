let inventory = JSON.parse(localStorage.getItem("inventory")) || [];
let editingIndex = -1;

// Show Dashboard
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const errorMsg = document.getElementById("loginError");

  if (user ==="admin"  && pass === "kone123" ) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    displayInventory();
  } else {
    errorMsg.textContent = "Invalid username or password.";
  }
}

// Display Inventory
function displayInventory(data = inventory) {
  const table = document.getElementById("inventory-table");
  table.innerHTML = "";//nama 1st type panatha antha i/p box la iruthu remove paniru enter kudutha odanea so this

  data.forEach((item, index) => {
    const row = document.createElement("tr");
    if (item.quantity < 5) row.classList.add("low-stock");//low stock nu alert panu

    row.innerHTML = `
      <td>${item.partName}</td>
      <td>${item.partID}</td>
      <td>${item.quantity}</td>
      <td>${item.location}</td>
      <td>${item.date}</td>
      <td>
        <button onclick="editItem(${index})">✏️ Edit</button>
        <button onclick="deleteItem(${index})">🗑️ Delete</button>
      </td>
    `;
    table.appendChild(row);
  });
}

// Add or Update Item
document.getElementById("inventory-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const partName = document.getElementById("partName").value;
  const partID = document.getElementById("partID").value;
  const quantity = parseInt(document.getElementById("quantity").value);
  const location = document.getElementById("location").value;

  const newItem = {
    partName,
    partID,
    quantity,
    location,
    date: new Date().toLocaleDateString()
  };

  if (editingIndex >= 0) {
    inventory[editingIndex] = newItem;
    editingIndex = -1;
    document.getElementById("addBtn").textContent = "Add Spare Part";
  } else {
    inventory.push(newItem);
  }

  localStorage.setItem("inventory", JSON.stringify(inventory));
  displayInventory();
  e.target.reset();
});

// Edit Item
function editItem(index) {
  const item = inventory[index];
  document.getElementById("partName").value = item.partName;
  document.getElementById("partID").value = item.partID;
  document.getElementById("quantity").value = item.quantity;
  document.getElementById("location").value = item.location;
  editingIndex = index;
  document.getElementById("addBtn").textContent = "Update Spare Part";
}

// Delete Item
function deleteItem(index) {
  inventory.splice(index, 1);
  localStorage.setItem("inventory", JSON.stringify(inventory));
  displayInventory();
}

// Search
document.getElementById("search").addEventListener("input", function () {
  const searchText = this.value.toLowerCase();
  const filtered = inventory.filter(item =>
    item.partName.toLowerCase().includes(searchText)
  );
  displayInventory(filtered);
});
