const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "electronics",
        image: "images/product1.jpg"
    },

    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "electronics",
        image: "images/product2.jpg"
    },

    {
        id: 3,
        name: "Casual T-Shirt",
        price: 699,
        category: "fashion",
        image: "images/product3.jpg"
    },

    {
        id: 4,
        name: "Fitness Shoes",
        price: 1999,
        category: "fitness",
        image: "images/product4.jpg"
    }
];


function displayFeaturedProducts() {

    const container =
        document.getElementById("featured-products");

    if (!container) return;

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <p class="product-price">
                        ₹${product.price}
                    </p>

                    <button
                        class="btn add-cart"
                        onclick="addToCart(${product.id})">

                        Add to Cart

                    </button>

                </div>

            </div>

        `;
    });
}


function addToCart(productId) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const product =
        products.find(p => p.id === productId);

    const existing =
        cart.find(item => item.id === productId);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert("Product added to cart!");
}


function updateCartCount() {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );

    const cartCount =
        document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = count;
    }
}


displayFeaturedProducts();
updateCartCount();