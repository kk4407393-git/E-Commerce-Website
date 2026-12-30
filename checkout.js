// ==========================================
// ShopEase Checkout
// ==========================================


// Get cart
function getCheckoutCart() {

    return JSON.parse(
        localStorage.getItem("cart")
    ) || [];

}


// ==========================================
// DISPLAY CHECKOUT ITEMS
// ==========================================

function displayCheckoutItems() {

    const container =
        document.getElementById(
            "checkout-items"
        );


    if (!container) return;


    const cart =
        getCheckoutCart();


    container.innerHTML = "";


    cart.forEach(item => {

        container.innerHTML += `

            <div class="checkout-item">

                <p>

                    ${item.name}

                    × ${item.quantity}

                </p>

                <strong>
                    ₹${item.price * item.quantity}
                </strong>

            </div>

        `;

    });


    updateCheckoutTotal();

}


// ==========================================
// TOTAL
// ==========================================

function updateCheckoutTotal() {

    const cart =
        getCheckoutCart();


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


    const totalElement =
        document.getElementById(
            "checkout-total"
        );


    if (totalElement) {

        totalElement.textContent =
            `₹${total}`;

    }

}


// ==========================================
// PLACE ORDER
// ==========================================

const checkoutForm =
    document.getElementById(
        "checkout-form"
    );


if (checkoutForm) {

    checkoutForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const cart =
                getCheckoutCart();


            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                window.location.href =
                    "products.html";

                return;

            }


            // Check login
            const currentUser =
                JSON.parse(
                    localStorage.getItem(
                        "currentUser"
                    )
                );


            if (!currentUser) {

                alert(
                    "Please login before checkout."
                );

                window.location.href =
                    "login.html";

                return;

            }


            // Address
            const name =
                document.getElementById(
                    "name"
                ).value.trim();


            const address =
                document.getElementById(
                    "address"
                ).value.trim();


            const city =
                document.getElementById(
                    "city"
                ).value.trim();


            const state =
                document.getElementById(
                    "state"
                ).value.trim();


            const pincode =
                document.getElementById(
                    "pincode"
                ).value.trim();


            const phone =
                document.getElementById(
                    "phone"
                ).value.trim();


            const payment =
                document.querySelector(
                    'input[name="payment"]:checked'
                ).value;


            // Calculate total
            const subtotal =
                cart.reduce(
                    (total, item) =>
                        total +
                        item.price *
                        item.quantity,
                    0
                );


            const delivery = 50;

            const total =
                subtotal + delivery;


            // Create order
            const order = {

                id:
                    "ORD" +
                    Date.now(),

                userId:
                    currentUser.id,

                customerName:
                    currentUser.name,

                items:
                    cart,

                shippingAddress: {

                    name,
                    address,
                    city,
                    state,
                    pincode,
                    phone

                },

                paymentMethod:
                    payment,

                subtotal:
                    subtotal,

                delivery:
                    delivery,

                total:
                    total,

                status:
                    "Pending",

                createdAt:
                    new Date().toISOString()

            };


            // Existing orders
            const orders =
                JSON.parse(
                    localStorage.getItem(
                        "orders"
                    )
                ) || [];


            orders.push(order);


            localStorage.setItem(
                "orders",
                JSON.stringify(orders)
            );


            // Empty cart
            localStorage.removeItem(
                "cart"
            );


            alert(
                "Order placed successfully!"
            );


            window.location.href =
                "orders.html";

        }
    );

}


// ==========================================
// INITIALIZE
// ==========================================

displayCheckoutItems();