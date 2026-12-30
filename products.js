/* =========================================================
   SHOP EASE - PRODUCTS.JS
   ========================================================= */


/* =========================================================
   PRODUCT DATA
   ========================================================= */

const products = [

    /* =====================================================
       ELECTRONICS
       ===================================================== */

    {
        id: 1,
        name: "Smartphone",
        category: "Electronics",
        price: 14999,
        image: "images/Products/Electronics/smartphone.jpg",
        stock: 20
    },

    {
        id: 2,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1999,
        image: "images/Products/Electronics/speaker.jpg",
        stock: 25
    },

    {
        id: 3,
        name: "Bluetooth Earbuds",
        category: "Electronics",
        price: 1299,
        image: "images/Products/Electronics/earbuds.jpg",
        stock: 30
    },

    {
        id: 4,
        name: "Laptop",
        category: "Electronics",
        price: 54999,
        image: "images/Products/Electronics/laptop.jpg",
        stock: 10
    },

    {
        id: 5,
        name: "Power Bank",
        category: "Electronics",
        price: 1499,
        image: "images/Products/Electronics/powerbank.jpg",
        stock: 35
    },

    {
        id: 6,
        name: "Wired Headphones",
        category: "Electronics",
        price: 899,
        image: "images/Products/Electronics/wired-headphone.jpg",
        stock: 40
    },

    {
        id: 7,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        image: "images/Products/Electronics/smart watch.jpg",
        stock: 18
    },

    {
        id: 8,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1799,
        image: "images/Products/Electronics/wireless-headphone.jpg",
        stock: 30
    },


    /* =====================================================
       FASHION - MEN
       ===================================================== */

    {
        id: 9,
        name: "Men's Shirt",
        category: "Fashion",
        subcategory: "Men",
        price: 999,
        image: "images/Products/Fashion/Men/mens-shirt.jpg",
        stock: 25
    },

    {
        id: 10,
        name: "Men's Pant",
        category: "Fashion",
        subcategory: "Men",
        price: 1299,
        image: "images/Products/Fashion/Men/mens-pant.jpg",
        stock: 20
    },

    {
        id: 11,
        name: "Men's Jeans",
        category: "Fashion",
        subcategory: "Men",
        price: 1499,
        image: "images/Products/Fashion/Men/mens-jeans.jpg",
        stock: 25
    },

    {
        id: 12,
        name: "Men's T-Shirt",
        category: "Fashion",
        subcategory: "Men",
        price: 699,
        image: "images/Products/Fashion/Men/mens-tshirt.jpg",
        stock: 30
    },

    {
        id: 13,
        name: "Casual T-Shirt",
        category: "Fashion",
        subcategory: "Men",
        price: 799,
        image: "images/Products/Fashion/Men/casual-tshirt.jpg",
        stock: 25
    },


    /* =====================================================
       FASHION - WOMEN
       ===================================================== */

    {
        id: 14,
        name: "Women's Saree",
        category: "Fashion",
        subcategory: "Women",
        price: 1999,
        image: "images/Products/Fashion/Women/saree.jpg",
        stock: 15
    },

    {
        id: 15,
        name: "Women's Kurti",
        category: "Fashion",
        subcategory: "Women",
        price: 899,
        image: "images/Products/Fashion/Women/kurti.jpg",
        stock: 25
    },

    {
        id: 16,
        name: "Women's Lehenga",
        category: "Fashion",
        subcategory: "Women",
        price: 2999,
        image: "images/Products/Fashion/Women/lehenga.jpg",
        stock: 10
    },


    /* =====================================================
       FASHION - WESTERN
       ===================================================== */

    {
        id: 17,
        name: "Women's Western Top",
        category: "Fashion",
        subcategory: "Western",
        price: 799,
        image: "images/Products/Fashion/Western/western-top.jpg",
        stock: 25
    },

    {
        id: 18,
        name: "Women's Shorts",
        category: "Fashion",
        subcategory: "Western",
        price: 699,
        image: "images/Products/Fashion/Western/Shorts.jpg",
        stock: 20
    },

    {
        id: 19,
        name: "Women's Leggings",
        category: "Fashion",
        subcategory: "Western",
        price: 599,
        image: "images/Products/Fashion/Western/leggings.jpg",
        stock: 30
    },

    {
        id: 20,
        name: "Women's Western Jeans",
        category: "Fashion",
        subcategory: "Western",
        price: 1399,
        image: "images/Products/Fashion/Western/western-jeans.jpg",
        stock: 20
    },


    /* =====================================================
       FITNESS
       ===================================================== */

    {
        id: 21,
        name: "Tummy Trimmer",
        category: "Fitness",
        price: 799,
        image: "images/Products/Fitness/tummy-trimmer.jpg",
        stock: 20
    },

    {
        id: 22,
        name: "Exercise Bands",
        category: "Fitness",
        price: 499,
        image: "images/Products/Fitness/exercise-bands.jpg",
        stock: 35
    },

    {
        id: 23,
        name: "Fitness Gear Set",
        category: "Fitness",
        price: 1499,
        image: "images/Products/Fitness/fitness-gear.jpg",
        stock: 15
    },

    {
        id: 24,
        name: "Dumbbells",
        category: "Fitness",
        price: 1299,
        image: "images/Products/Fitness/dumbbells.jpg",
        stock: 20
    },

    {
        id: 25,
        name: "Fitness Shoes",
        category: "Fitness",
        price: 1999,
        image: "images/Products/Fitness/Fitness shoes.jpg",
        stock: 20
    },


    /* =====================================================
       HOME
       ===================================================== */

    {
        id: 26,
        name: "Artificial Plants",
        category: "Home",
        price: 599,
        image: "images/Products/Home/artificial-plants.jpg",
        stock: 25
    },

    {
        id: 27,
        name: "Wall Clock",
        category: "Home",
        price: 899,
        image: "images/Products/Home/clock.jpg",
        stock: 20
    },

    {
        id: 28,
        name: "Decorative Wallpaper",
        category: "Home",
        price: 1299,
        image: "images/Products/Home/wallpaper.jpg",
        stock: 15
    },

    {
        id: 29,
        name: "Key Holder",
        category: "Home",
        price: 499,
        image: "images/Products/Home/key-holder.jpg",
        stock: 30
    }

];


/* =========================================================
   DISPLAY PRODUCTS
   ========================================================= */

function displayProducts(productList = products) {

    const container =
        document.getElementById("products-container");

    if (!container) {
        return;
    }


    /* No products */

    if (productList.length === 0) {

        container.innerHTML = `
            <div class="no-products">

                <i class="fa-solid fa-box-open"></i>

                <h2>No Products Found</h2>

                <p>
                    Sorry, no products match your search.
                </p>

                <button onclick="displayProducts(products)">
                    View All Products
                </button>

            </div>
        `;

        updateProductCount(0);

        return;
    }


    /* Product cards */

    container.innerHTML = productList.map(product => `

        <div class="product-card">

            <!-- PRODUCT IMAGE -->

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='images/logo.png';"
                >

                <span class="product-category">
                    ${product.category}
                </span>

            </div>


            <!-- PRODUCT INFORMATION -->

            <div class="product-info">

                <h3>
                    ${product.name}
                </h3>


                ${
                    product.subcategory
                    ? `
                        <span class="product-subcategory">
                            ${product.subcategory}
                        </span>
                    `
                    : ""
                }


                <div class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </div>


                <!-- STOCK -->

                <div class="product-stock-small">

                    ${
                        product.stock > 0
                        ? `
                            <i class="fa-solid fa-circle-check"></i>
                            In Stock
                        `
                        : `
                            <i class="fa-solid fa-circle-xmark"></i>
                            Out of Stock
                        `
                    }

                </div>


                <!-- ACTION BUTTONS -->

                <div class="product-actions">

                    <button
                        class="view-product-btn"
                        onclick="viewProduct(${product.id})"
                    >
                        <i class="fa-solid fa-eye"></i>
                        View Details
                    </button>


                    <button
                        class="add-cart-btn"
                        onclick="addProductToCart(${product.id})"
                        ${product.stock <= 0 ? "disabled" : ""}
                    >
                        <i class="fa-solid fa-cart-plus"></i>
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>

    `).join("");


    updateProductCount(productList.length);
}


/* =========================================================
   UPDATE PRODUCT COUNT
   ========================================================= */

function updateProductCount(count) {

    const countElement =
        document.getElementById("product-count");

    if (!countElement) {
        return;
    }

    countElement.textContent =
        `${count} ${count === 1 ? "Product" : "Products"}`;
}


/* =========================================================
   GET PRODUCT BY ID
   ========================================================= */

function getProductById(productId) {

    return products.find(
        product => product.id === Number(productId)
    );
}


/* =========================================================
   VIEW PRODUCT DETAILS
   ========================================================= */

function viewProduct(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        alert("Product not found!");

        return;
    }


    /* Save selected product */

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(product)
    );


    /* Open product details page */

    window.location.href =
        `product-details.html?id=${productId}`;
}


/* =========================================================
   ADD PRODUCT TO CART
   ========================================================= */

function addProductToCart(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        alert("Product not found!");

        return;
    }


    /* Check stock */

    if (product.stock <= 0) {

        alert(
            "Sorry, this product is out of stock."
        );

        return;
    }


    /* Get cart */

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    /* Find existing product */

    const existingProduct =
        cart.find(
            item => item.id === product.id
        );


    if (existingProduct) {

        const currentQuantity =
            Number(existingProduct.quantity) || 1;


        /* Stock limit */

        if (
            currentQuantity >= product.stock
        ) {

            alert(
                `Only ${product.stock} units are available.`
            );

            return;
        }


        existingProduct.quantity =
            currentQuantity + 1;

    } else {

        /* Add new product */

        cart.push({

            id: product.id,

            name: product.name,

            category: product.category,

            subcategory:
                product.subcategory || "",

            price: product.price,

            image: product.image,

            stock: product.stock,

            quantity: 1

        });

    }


    /* Save cart */

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    /* Update cart count */

    updateCartCount();


    /* Show success message */

    showCartMessage(
        `${product.name} added to cart!`
    );
}


/* =========================================================
   UPDATE CART COUNT
   ========================================================= */

function updateCartCount() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const totalQuantity =
        cart.reduce(
            (total, item) => {

                return total +
                    (Number(item.quantity) || 1);

            },
            0
        );


    /* Main cart count */

    const cartCount =
        document.getElementById("cart-count");


    if (cartCount) {

        cartCount.textContent =
            totalQuantity;

    }


    /* Other cart count elements */

    const cartBadges =
        document.querySelectorAll(".cart-count");


    cartBadges.forEach(badge => {

        badge.textContent =
            totalQuantity;

    });

}


/* =========================================================
   CART SUCCESS MESSAGE
   ========================================================= */

function showCartMessage(message) {

    /* Remove old message */

    const oldMessage =
        document.querySelector(".cart-message");

    if (oldMessage) {

        oldMessage.remove();

    }


    /* Create message */

    const messageElement =
        document.createElement("div");

    messageElement.className =
        "cart-message";


    messageElement.innerHTML = `

        <i class="fa-solid fa-circle-check"></i>

        <span>
            ${message}
        </span>

    `;


    document.body.appendChild(
        messageElement
    );


    /* Remove message */

    setTimeout(() => {

        messageElement.classList.add("hide");


        setTimeout(() => {

            if (messageElement) {

                messageElement.remove();

            }

        }, 300);

    }, 2000);

}


/* =========================================================
   PAGE INITIALIZATION
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        /* Product page */

        const productsContainer =
            document.getElementById(
                "products-container"
            );


        if (productsContainer) {

            displayProducts(products);

        }


        /* Cart */

        updateCartCount();

    }
);