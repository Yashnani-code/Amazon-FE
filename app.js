let products = [];
let cart = 0;

async function loadProducts() {
    const response = await fetch("/api/products");
    products = await response.json();

    displayProducts(products);
}

function displayProducts(items) {
    const container = document.getElementById("productContainer");

    container.innerHTML = "";

    items.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <div class="price">
                    ₹${product.price}
                </div>

                <button onclick="addToCart()">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart() {
    cart++;

    document.getElementById("cartCount").textContent = cart;

    alert("Product added to cart!");
}

function showCart() {
    alert(`Your cart has ${cart} item(s).`);
}

function searchProducts() {
    const keyword =
        document.getElementById("searchInput").value.toLowerCase();

    const results = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(results);
}

document
    .getElementById("searchInput")
    .addEventListener("keyup", function(event) {

        if (event.key === "Enter") {
            searchProducts();
        }
    });

loadProducts();
