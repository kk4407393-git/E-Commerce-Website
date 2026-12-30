// ==========================================
// ShopEase Orders
// ==========================================


// ==========================================
// GET CURRENT USER
// ==========================================

function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem(
            "currentUser"
        )
    );

}


// ==========================================
// DISPLAY ORDERS
// ==========================================

function displayOrders() {

    const container =
        document.getElementById(
            "orders-container"
        );


    if (!container) return;


    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        container.innerHTML = `

            <div>

                <h2>
                    Please login to view your orders.
                </h2>

                <br>

                <a
                    href="login.html"
                    class="btn">

                    Login

                </a>

            </div>

        `;

        return;

    }


    const orders =
        JSON.parse(
            localStorage.getItem(
                "orders"
            )
        ) || [];


    const userOrders =
        orders.filter(
            order =>
                order.userId ===
                currentUser.id
        );


    container.innerHTML = "";


    if (userOrders.length === 0) {

        container.innerHTML = `

            <div class="empty-orders">

                <h2>
                    No orders yet
                </h2>

                <p>
                    Start shopping and place your first order.
                </p>

                <br>

                <a
                    href="products.html"
                    class="btn">

                    Shop Now

                </a>

            </div>

        `;

        return;

    }


    // Latest order first
    userOrders.reverse();


    userOrders.forEach(order => {

        const date =
            new Date(
                order.createdAt
            ).toLocaleDateString();


        let itemsHTML = "";


        order.items.forEach(item => {

            itemsHTML += `

                <div class="order-item">

                    <span>
                        ${item.name}
                        × ${item.quantity}
                    </span>

                    <span>
                        ₹${item.price * item.quantity}
                    </span>

                </div>

            `;

        });


        container.innerHTML += `

            <div class="order-card">


                <div class="order-header">

                    <div>

                        <h3>
                            ${order.id}
                        </h3>

                        <p>
                            Ordered on ${date}
                        </p>

                    </div>


                    <span
                        class="order-status">

                        ${order.status}

                    </span>

                </div>


                <hr>


                <div class="order-items">

                    ${itemsHTML}

                </div>


                <hr>


                <div class="order-footer">

                    <strong>
                        Total: ₹${order.total}
                    </strong>

                    <button
                        class="btn"
                        onclick="viewOrder(
                            '${order.id}'
                        )">

                        View Details

                    </button>

                </div>


                <!-- Tracking -->

                <div class="order-tracking">

                    <div class="tracking-step active">

                        <span>✓</span>

                        <p>
                            Order Placed
                        </p>

                    </div>


                    <div class="tracking-line"></div>


                    <div class="tracking-step
                        ${getTrackingClass(
                            order.status,
                            "Processing"
                        )}">

                        <span>2</span>

                        <p>
                            Processing
                        </p>

                    </div>


                    <div class="tracking-line"></div>


                    <div class="tracking-step
                        ${getTrackingClass(
                            order.status,
                            "Shipped"
                        )}">

                        <span>3</span>

                        <p>
                            Shipped
                        </p>

                    </div>


                    <div class="tracking-line"></div>


                    <div class="tracking-step
                        ${getTrackingClass(
                            order.status,
                            "Delivered"
                        )}">

                        <span>4</span>

                        <p>
                            Delivered
                        </p>

                    </div>

                </div>

            </div>

        `;

    });

}


// ==========================================
// TRACKING
// ==========================================

function getTrackingClass(
    currentStatus,
    step
) {

    const statuses = [

        "Pending",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered"

    ];


    const currentIndex =
        statuses.indexOf(
            currentStatus
        );


    const stepIndex =
        statuses.indexOf(step);


    if (
        currentIndex >=
        stepIndex
    ) {

        return "active";

    }


    return "";

}


// ==========================================
// VIEW ORDER
// ==========================================

function viewOrder(orderId) {

    const orders =
        JSON.parse(
            localStorage.getItem(
                "orders"
            )
        ) || [];


    const order =
        orders.find(
            item =>
                item.id === orderId
        );


    if (!order) return;


    let items = "";


    order.items.forEach(item => {

        items +=
            `${item.name} × ${item.quantity}\n`;

    });


    alert(

        `Order Details\n\n` +

        `Order ID: ${order.id}\n` +

        `Status: ${order.status}\n` +

        `Total: ₹${order.total}\n\n` +

        `Products:\n${items}`

    );

}


// ==========================================
// INITIALIZE
// ==========================================

displayOrders();