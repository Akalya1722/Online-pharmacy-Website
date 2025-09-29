let products = [
    { name: "Paracetamol", price: 50, image: "images/paracetamol.jpg" },
    { name: "Cough Syrup", price: 120, image: "images/cough syrup.jpg" },
    { name: "Vitamin C Tablets", price: 250, image: "images/vitamin c.jpg" },
    { name: "Antiseptic Cream", price: 90, image: "images/cream.jpg" },
    { name: "Pain Relief Balm", price: 150, image: "images/pain-balm.jpg" },
    { name: "Bandages", price: 80, image: "images/bandages.jpg" },
    { name: "Hand Sanitizer", price: 200, image: "images/sanitizer.jpg" },
    { name: "Eye Drops", price: 175, image: "images/eye-drops.jpg" },
    { name: "First Aid Kit", price: 500, image: "images/first-aid.jpg" }
];

let currentPage = 0;
const productsPerPage = 3;
function loadProducts() {
    let start = currentPage * productsPerPage;
    let end = start + productsPerPage;
    let displayedProducts = products.slice(start, end);

    let productList = document.getElementById("product-list");
    productList.innerHTML = "";

    displayedProducts.forEach((product, index) => {
        productList.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p><strong>Price:</strong> ₹${product.price}</p>
                <button onclick="addToCart(${currentPage * productsPerPage + index})">Add to Cart</button>
            </div>
        `;
    });
}
function nextPage() {
    if ((currentPage + 1) * productsPerPage < products.length) {
        currentPage++;
        loadProducts();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        loadProducts();
    }
}
function addToCart(productIndex) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let product = products[productIndex];
    let existing = cart.find(item => item.name === product.name);
    if (existing) {
        existing.quantity += 1; 
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}
window.onload = loadProducts;
