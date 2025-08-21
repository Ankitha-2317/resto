// Restaurant menu data
const menuItems = [
  { name: "Margherita Pizza", price: 250 },
  { name: "Veg Burger", price: 120 },
  { name: "Pasta Alfredo", price: 200 },
  { name: "Cold Coffee", price: 80 }
];

const menuList = document.getElementById("menu-list");
const orderList = document.getElementById("order-list");
const noOrdersMsg = document.getElementById("no-orders");
let orders = [];

// Load menu dynamically with Add to Order button
menuItems.forEach((item, index) => {
  const li = document.createElement("li");
  li.innerHTML = `
    ${item.name} <span>₹${item.price}</span>
    <button onclick="addToOrder(${index})">Add</button>
  `;
  menuList.appendChild(li);
});

// Add item to orders
function addToOrder(index) {
  orders.push(menuItems[index]);
  updateOrders();
}

// Update order list
function updateOrders() {
  orderList.innerHTML = "";
  if (orders.length === 0) {
    noOrdersMsg.style.display = "block";
    return;
  }
  noOrdersMsg.style.display = "none";

  orders.forEach((item, i) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    orderList.appendChild(li);
  });

  // Show total
  const total = orders.reduce((sum, item) => sum + item.price, 0);
  const totalLi = document.createElement("li");
  totalLi.style.fontWeight = "bold";
  totalLi.textContent = `Total: ₹${total}`;
  orderList.appendChild(totalLi);
}

// Switch between sections
function showSection(id) {
  document.querySelectorAll("main section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Handle reservation form
function reserveTable(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const guests = document.getElementById("guests").value;
  const date = document.getElementById("date").value;

  const reservationList = document.getElementById("reservation-list");
  const div = document.createElement("div");
  div.textContent = `${name} reserved a table for ${guests} guest(s) on ${date}`;
  reservationList.appendChild(div);

  event.target.reset();
}
