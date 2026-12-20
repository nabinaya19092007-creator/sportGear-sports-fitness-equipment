// =================================
// SPORTGEAR - JAVASCRIPT
// =================================

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// =================================
// LOAD PRODUCTS FROM JSON
// =================================

fetch("products.json")
.then(response => response.json())
.then(data => {
    products = data;
    displayProducts(products);
    updateCartCount();
})
.catch(error => {
    console.error("Product loading error:", error);
});

// =================================
// DISPLAY PRODUCTS
// =================================

function displayProducts(data) {

    let container = document.getElementById("product-list");

    container.innerHTML = "";

    data.forEach(product => {

        container.innerHTML += `

        <div class="product-card">

            <img src="${product.image}"
                 alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <p class="product-price">
                    ₹${product.price}
                </p>

                <div class="product-actions">

                    <button onclick="viewProduct(${product.id})">
                        View Details
                    </button>

                    <button onclick="addToCart(${product.id})">
                        Add Cart
                    </button>

                    <button onclick="addToWishlist(${product.id})">
                        ❤️
                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

// =================================
// SEARCH PRODUCTS
// =================================

function searchProducts() {

    let searchValue =
        document.getElementById("searchInput")
        .value.toLowerCase();

    let filtered = products.filter(product =>

        product.name.toLowerCase()
        .includes(searchValue)

    );

    displayProducts(filtered);

}

// =================================
// CATEGORY FILTER
// =================================

function filterCategory(category) {

    document.getElementById("categoryFilter")
    .value = category === "Accessories"
        ? "All"
        : category;

    applyFilters();

    location.hash = "products";

}

// =================================
// APPLY FILTERS
// =================================

function applyFilters() {

    let category =
        document.getElementById("categoryFilter").value;

    let price =
        document.getElementById("priceFilter").value;

    let filtered = products.filter(product => {

        let categoryMatch =
            category === "All" ||
            product.category === category;

        let priceMatch =
            price === "All" ||
            product.price < Number(price);

        return categoryMatch && priceMatch;

    });

    displayProducts(filtered);

}

// =================================
// VIEW PRODUCT DETAILS
// =================================

function viewProduct(id) {

    let product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("details-container")
    .innerHTML = `

        <img src="${product.image}"
             width="250"
             alt="${product.name}">

        <h2>${product.name}</h2>

        <h3>₹${product.price}</h3>

        <p>${product.description}</p>

        <p>Category: ${product.category}</p>

        <button class="btn"
        onclick="addToCart(${product.id})">

            Add To Cart

        </button>

    `;

    document.getElementById("product-details")
    .scrollIntoView({ behavior: "smooth" });

}

// =================================
// ADD TO CART
// =================================

function addToCart(id) {

    let product = products.find(p => p.id === id);

    if (!product) return;

    let existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: id,
            quantity: 1

        });

    }

    saveCart();

    alert("Product added to cart!");

}

// =================================
// SAVE CART
// =================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    displayCart();

}

// =================================
// UPDATE CART COUNT
// =================================

function updateCartCount() {

    let count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count")
    .innerText = count;

}

// =================================
// DISPLAY CART
// =================================

function displayCart() {

    let container =
        document.getElementById("cart-items");

    let total = 0;

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML =
        "<p>Your cart is empty!</p>";

    }

    cart.forEach((item, index) => {

        let product = products.find(
            p => p.id === item.id
        );

        if (!product) return;

        let itemTotal =
            product.price * item.quantity;

        total += itemTotal;

        container.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>${product.name}</h3>

                    <p>₹${product.price}</p>

                </div>

                <div>

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                </div>

                <strong>
                    ₹${itemTotal}
                </strong>

                <button class="remove"
                onclick="removeCart(${index})">

                    Remove

                </button>

            </div>

        `;

    });

    document.getElementById("cart-total")
    .innerText = total;

    document.getElementById("checkout-total")
    .innerText = total;

}

// =================================
// CHANGE QUANTITY
// =================================

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

}

// =================================
// REMOVE CART ITEM
// =================================

function removeCart(index) {

    cart.splice(index, 1);

    saveCart();

}

// =================================
// SHOW CART
// =================================

function showCart() {

    location.hash = "cart";

    displayCart();

    document.getElementById("cart")
    .scrollIntoView({ behavior: "smooth" });

}

// =================================
// WISHLIST
// =================================

function addToWishlist(id) {

    if (!wishlist.includes(id)) {

        wishlist.push(id);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        alert("Added to Wishlist!");

    } else {

        alert("Already in Wishlist!");

    }

    displayWishlist();

}

// =================================
// DISPLAY WISHLIST
// =================================

function displayWishlist() {

    let container =
        document.getElementById("wishlist-container");

    container.innerHTML = "";

    wishlist.forEach(id => {

        let product =
            products.find(p => p.id === id);

        if (!product) return;

        container.innerHTML += `

            <div class="cart-item">

                <h3>${product.name}</h3>

                <strong>₹${product.price}</strong>

                <button onclick="addToCart(${id})">
                    Add Cart
                </button>

                <button class="remove"
                onclick="removeWishlist(${id})">

                    Remove

                </button>

            </div>

        `;

    });

}

// =================================
// REMOVE WISHLIST
// =================================

function removeWishlist(id) {

    wishlist = wishlist.filter(
        item => item !== id
    );

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();

}

// =================================
// SHOW WISHLIST
// =================================

function showWishlist() {

    location.hash = "wishlist";

    displayWishlist();

    document.getElementById("wishlist")
    .scrollIntoView({ behavior: "smooth" });

}

// =================================
// CHECKOUT
// =================================

function goToCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    location.hash = "checkout";

    displayCart();

}

// =================================
// PLACE ORDER
// =================================

document.getElementById("checkoutForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let customerName =
        document.getElementById("customerName").value;

    let customerPhone =
        document.getElementById("customerPhone").value;

    let customerAddress =
        document.getElementById("customerAddress").value;

    let paymentMethod =
        document.getElementById("paymentMethod").value;

    let total = 0;

    cart.forEach(item => {

        let product =
            products.find(p => p.id === item.id);

        total += product.price * item.quantity;

    });

    let order = {

        orderId: Date.now(),

        customerName: customerName,

        phone: customerPhone,

        address: customerAddress,

        payment: paymentMethod,

        total: total,

        items: [...cart],

        date: new Date().toLocaleDateString()

    };

    orders.push(order);

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    cart = [];

    saveCart();

    this.reset();

    alert(
        "Order Placed Successfully!\n" +
        "Order ID: " + order.orderId
    );

    displayOrders();

    location.hash = "orders";

});

// =================================
// ORDER HISTORY
// =================================

function displayOrders() {

    let container =
        document.getElementById("order-history");

    container.innerHTML = "";

    if (orders.length === 0) {

        container.innerHTML =
        "<p>No orders found!</p>";

    }

    orders.forEach(order => {

        container.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>Order #${order.orderId}</h3>

                    <p>${order.customerName}</p>

                    <p>${order.date}</p>

                </div>

                <strong>
                    ₹${order.total}
                </strong>

                <span style="color:green">
                    Confirmed
                </span>

            </div>

        `;

    });

}

// =================================
// LOGIN
// =================================

document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    localStorage.setItem(
        "username",
        username
    );

    localStorage.setItem(
        "loggedIn",
        "true"
    );

    document.getElementById("account-info")
    .innerHTML = `

        <h3>Welcome ${username}!</h3>

        <button class="btn" onclick="logout()">
            Logout
        </button>

    `;

    alert("Login Successful!");

});

// =================================
// LOGOUT
// =================================

function logout() {

    localStorage.removeItem("username");

    localStorage.removeItem("loggedIn");

    document.getElementById("account-info")
    .innerHTML = "";

    alert("Logged Out Successfully!");

}

// =================================
// CONTACT FORM
// =================================

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message submitted successfully.");

    this.reset();

});

// =================================
// MOBILE NAVIGATION
// =================================

function toggleMenu() {

    document.getElementById("navbar")
    .classList.toggle("active");

}

// =================================
// INITIAL PAGE LOAD
// =================================

function showInitialData() {

    displayCart();

    displayWishlist();

    displayOrders();

    updateCartCount();

}

window.addEventListener("load", function() {

    if (products.length > 0) {

        showInitialData();

    }

});
