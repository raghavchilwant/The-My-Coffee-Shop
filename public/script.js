const coffees = [
  { name:"Cappuccino", price:150, img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
  { name:"Latte", price:180, img:"https://images.unsplash.com/photo-1521305916504-4a1121188589" },
  { name:"Espresso", price:120, img:"https://images.unsplash.com/photo-1511920170033-f8396924c348" },
  { name:"Mocha", price:200, img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" },
  { name:"Veg Sandwich", price:100, img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af" },
  { name:"Cold Coffee", price:160, img:"https://images.unsplash.com/photo-1517701604599-bb29b565090c" },
  { name:"Vanilla Ice Cream", price:90, img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
  { name:"Chocolate Ice Cream", price:110, img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb" }
];

let cart = {};
let currentUser = null;

// PRODUCTS

const container = document.getElementById("products");

coffees.forEach(c => {

  const div = document.createElement("div");

  div.className = "card";

  div.innerHTML = `
    <img src="${c.img}" alt="${c.name}">
    
    <div class="card-body">
      <h3>${c.name}</h3>
      <p>₹${c.price}</p>

      <button onclick="addToCart('${c.name}', ${c.price})">
        ＋ Add
      </button>
    </div>
  `;

  container.appendChild(div);

});

// CART

function addToCart(name, price) {

  if (cart[name]) {

    cart[name].qty++;

  } 
  
  else {

    cart[name] = {
      price: price,
      qty: 1
    };

  }

  updateCartUI();

  alert(name + " added to cart");

}

function updateCartUI() {

  const cartItems = document.getElementById("cartItems");

  const totalDisplay = document.getElementById("totalDisplay");

  const cartCount = document.getElementById("cartCount");

  let total = 0;

  let count = 0;

  cartItems.innerHTML = "";

  for (let name in cart) {

    const item = cart[name];

    total += item.price * item.qty;

    count += item.qty;

    cartItems.innerHTML += `
    
      <div class="cart-item">

        <span>${name}</span>

        <span>
          ${item.qty} × ₹${item.price}
        </span>

      </div>
    `;
  }

  totalDisplay.textContent = total;

  cartCount.textContent = count ? `(${count})` : "";

  const billBtn = document.getElementById("billBtn");

  if (count > 0) {

    billBtn.style.display = "block";

  } 
  
  else {

    billBtn.style.display = "none";

  }

}

// CART PANEL

function openCart() {

  document.getElementById("cartPanel")
  .classList.add("open");

  document.getElementById("overlay")
  .classList.add("show");

}

function closePanels() {

  document.getElementById("cartPanel")
  .classList.remove("open");

  document.getElementById("overlay")
  .classList.remove("show");

}

// BILL

function openBill() {

  let total = 0;

  let billHTML = "";

  for (let name in cart) {

    const item = cart[name];

    const itemTotal = item.price * item.qty;

    total += itemTotal;

    billHTML += `
    
      <div class="bill-line">

        <span>${name} × ${item.qty}</span>

        <span>₹${itemTotal}</span>

      </div>
    `;
  }

  document.getElementById("billLines").innerHTML = billHTML;

  document.getElementById("billTotal").textContent = total;

  document.getElementById("billBox")
  .classList.add("open");

}

function closeBill() {

  document.getElementById("billBox")
  .classList.remove("open");

}

function getTotal() {

  let total = 0;

  for (let name in cart) {

    total += cart[name].price * cart[name].qty;

  }

  return total;

}

// SAVE ORDER

async function confirmOrder() {

  if (!Object.keys(cart).length) return;

  const orderData = {

    username: currentUser || "Guest",

    items: cart,

    total: getTotal(),

    date: new Date().toLocaleString()

  };

  try {

    const response = await fetch("/saveOrder", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(orderData)

    });

    const data = await response.json();

    alert(data.message);

    cart = {};

    updateCartUI();

    closeBill();

  }

  catch(err) {

    console.log(err);

    alert("SAVE FAILED");

  }

}

// LOGIN

function login() {

  const user = document.getElementById("user").value.trim();

  const pass = document.getElementById("pass").value;

  const role = document.getElementById("role").value;

  const ownerUser = "Raghav Chilwant";

  const ownerPass = "1234";

  if (role === "Owner") {

    if (user === ownerUser && pass === ownerPass) {

      setLoggedIn(user, "Owner");

      saveUser(user, pass, role);

    } 
    
    else {

      alert("Invalid Owner Credentials");

    }

  } 
  
  else {

    if (user && pass) {

      setLoggedIn(user, "Customer");

      saveUser(user, pass, role);

    } 
    
    else {

      alert("Please enter username and password");

    }

  }

}

function setLoggedIn(username, role) {

  currentUser = username;

  const statusEl = document.getElementById("loginStatus");

  statusEl.textContent =
    `${role === "Owner" ? "👨‍💼" : "👤"} ${username}`;

  statusEl.style.display = "inline-block";

  document.getElementById("loginBtn").textContent =
    "✓ Logged In";

  document.getElementById("loginBtn").disabled = true;

  alert(`Welcome ${username}`);

}

// SAVE USER

async function saveUser(username, password, role) {

  try {

    const response = await fetch("/saveUser", {

      method: "POST",

      headers: {

        "Content-Type": "application/json"

      },

      body: JSON.stringify({

        username: username,
        password: password,
        role: role

      })

    });

    const data = await response.json();

    console.log(data);

  }

  catch(err) {

    console.log(err);

  }

}
async function openHistory() {

    if (!currentUser) {

        alert("Please Login First");

        return;

    }

    try {

        const response = await fetch(`/getOrders/${currentUser}`);

        const orders = await response.json();

        const historyItems =
        document.getElementById("historyItems");

        if (orders.length === 0) {

            historyItems.innerHTML =
            "<p>No Orders Found</p>";

        }

        else {

            let html = "";

            orders.reverse().forEach(order => {

                html += `

                <div class="history-order">

                    <h4>${order.date}</h4>

                    <p>Total: ₹${order.total}</p>

                </div>

                `;

            });

            historyItems.innerHTML = html;

        }

        document.getElementById("historyPanel")
        .classList.add("open");

        document.getElementById("overlay")
        .classList.add("show");

    }

    catch(err) {

        console.log(err);

    }

}

// GLOBAL FUNCTIONS

window.login = login;
window.confirmOrder = confirmOrder;
window.openCart = openCart;
window.closePanels = closePanels;
window.openBill = openBill;
window.closeBill = closeBill;
window.addToCart = addToCart;
window.openHistory = openHistory;