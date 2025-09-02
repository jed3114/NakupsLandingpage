// Car data
const carModels = [
  { brand: "Toyota", model: "Vios", basePrice: 400000, img: "https://toyota.com.ph/sites/default/files/2021-08/Vios_3.png" },
  { brand: "Mitsubishi", model: "Montero", basePrice: 800000, img: "https://www.mitsubishi-motors.com.ph/sites/default/files/2021-05/montero.png" },
  { brand: "Honda", model: "Civic", basePrice: 750000, img: "https://www.hondaphil.com/files/civic.png" },
  { brand: "Ford", model: "Ranger", basePrice: 900000, img: "https://www.ford.com.ph/content/dam/Ford/website-assets/ap/ph/nameplate/ranger/2023/colorizer/oxford-white.png" }
];

let cars = [];
carModels.forEach(model => {
  for (let year = 2010; year <= 2025; year++) {
    let price = Math.round(model.basePrice * Math.pow(1.05, year - 2010));
    cars.push({
      brand: model.brand,
      name: `${model.brand} ${model.model} ${year}`,
      year: year,
      price: price,
      img: model.img
    });
  }
});

const carGrid = document.getElementById("carGrid");
const yearSelect = document.getElementById("yearSelect");

// Populate year filter
for (let y = 2010; y <= 2025; y++) {
  let opt = document.createElement("option");
  opt.value = y;
  opt.textContent = y;
  yearSelect.appendChild(opt);
}

let activeBrand = "Toyota";
let activeYear = "all";

function renderCars() {
  carGrid.innerHTML = "";
  cars.filter(c => c.brand === activeBrand && (activeYear === "all" || c.year == activeYear))
      .forEach(car => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.name = car.name;
        card.dataset.price = car.price;
        card.innerHTML = `
          <img src="${car.img}" alt="${car.name}">
          <h3>${car.name}</h3>
          <p>₱${car.price.toLocaleString()}</p>
          <button class="addCart">Add to Cart</button>
        `;
        carGrid.appendChild(card);
      });
}
renderCars();

// Brand tabs
document.querySelectorAll(".tabBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tabBtn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeBrand = btn.dataset.brand;
    renderCars();
  });
});

// Year filter
yearSelect.addEventListener("change", e => {
  activeYear = e.target.value;
  renderCars();
});

// Shopping cart
let cart = [];
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

cartBtn.addEventListener("click", () => {
  cartSidebar.classList.toggle("active");
});

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ₱${item.price.toLocaleString()} 
      <button onclick="removeFromCart(${index})">❌</button>`;
    cartItems.appendChild(li);
  });
  cartTotal.textContent = `Total: ₱${total.toLocaleString()}`;
  cartCount.textContent = cart.length;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

document.addEventListener("click", e => {
  if (e.target.classList.contains("addCart")) {
    const card = e.target.closest(".card");
    const name = card.dataset.name;
    const price = parseInt(card.dataset.price);
    cart.push({ name, price });
    updateCart();
  }
});

// Search
const searchBox = document.getElementById("searchBox");
searchBox.addEventListener("keyup", () => {
  let query = searchBox.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    let name = card.dataset.name?.toLowerCase() || "";
    card.style.display = name.includes(query) ? "block" : "none";
  });
});

// Checkout
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for your purchase!");
    cart = [];
    updateCart();
  }
});

// Booking Modal
const bookingModal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");
const rentalNameInput = document.getElementById("rentalName");

document.querySelectorAll(".rentBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    rentalNameInput.value = btn.dataset.name;
    bookingModal.style.display = "flex";
  });
});

closeModal.addEventListener("click", () => {
  bookingModal.style.display = "none";
});

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  alert(`Booking confirmed for ${rentalNameInput.value}!`);
  bookingModal.style.display = "none";
});
