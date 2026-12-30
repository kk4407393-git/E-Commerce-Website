// ==========================================
// ShopEase Cart
// ==========================================


// Get cart
function getCart() {

    return JSON.parse(
        localStorage.getItem("cart")
    ) || [];

}


// Save cart
function saveCart(cart) {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    const container =
        document.getElementById(
            "cart-items"
        );


    if (!container) return;


    const cart = getCart();


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                <h2>
                    Your cart is empty
                </h2>

                <p>
                    Add some products to continue shopping.
                </p>

                <br>

                <a
                    href="products.html"
                    class="btn">

                    Continue Shopping

                </a>

            </div>

        `;

        updateSummary();

        return;

    }


    cart.forEach(item => {

        container.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="cart-item-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        ₹${item.price}
                    </p>


                    <div class="quantity-controls">

                        <button
                            onclick="changeQuantity(
                                ${item.id},
                                -1
                            )">

                            −

                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            onclick="changeQuantity(
                                ${item.id},
                                1
                            )">

                            +

                        </button>

                    </div>


                    <button
                        class="delete-btn"
                        onclick="removeFromCart(
                            ${item.id}
                        )">

                        Remove

                    </button>

                </div>

            </div>

        `;

    });


    updateSummary();

}


// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(
    productId,
    change
) {

    const cart = getCart();


    const item =
        cart.find(
            product =>
                product.id === productId
        );


    if (!item) return;


    item.quantity += change;


    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }


    saveCart(cart);


    displayCart();

}


// ==========================================
// REMOVE
// ==========================================

function removeFromCart(productId) {

    let cart = getCart();


    cart =
        cart.filter(
            item =>
                item.id !== productId
        );


    saveCart(cart);


    displayCart();

}


// ==========================================
// CALCULATE SUMMARY
// ==========================================

function updateSummary() {

    const cart = getCart();


    const subtotal =
        cart.reduce(
            (total, item) =>
                total +
                item.price *
                item.quantity,
            0
        );


    const delivery =
        cart.length > 0
            ? 50
            : 0;


    const total =
        subtotal + delivery;


    const subtotalElement =
        document.getElementById(
            "subtotal"
        );


    const totalElement =
        document.getElementById(
            "total"
        );


    if (subtotalElement) {

        subtotalElement.textContent =
            `₹${subtotal}`;

    }


    if (totalElement) {

        totalElement.textContent =
            `₹${total}`;

    }

}


// ==========================================
// INITIALIZE
// ==========================================

displayCart();
