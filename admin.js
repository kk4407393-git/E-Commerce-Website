// ==========================================
// ShopEase Admin
// ==========================================


// ==========================================
// ADMIN ACCESS CHECK
// ==========================================

function checkAdminAccess() {

    const user =
        JSON.parse(
            localStorage.getItem(
                "currentUser"
            )
        );


    if (
        !user ||
        user.role !== "admin"
    ) {

        alert(
            "Admin access required."
        );

        window.location.href =
            "../login.html";

        return false;

    }


    return true;

}


// ==========================================
// PRODUCT STORAGE
// ==========================================

function getAdminProducts() {

    const storedProducts =
        localStorage.getItem(
            "adminProducts"
        );


    if (storedProducts) {

        return JSON.parse(
            storedProducts
        );

    }


    const defaultProducts = [

        {
            id: 1,
            name: "Wireless Headphones",
            price: 1499,
            category: "electronics",
            stock: 25,
            image: "../images/product1.jpg",
            description:
                "High-quality wireless headphones."
        },

        {
            id: 2,
            name: "Smart Watch",
            price: 2499,
            category: "electronics",
            stock: 15,
            image: "../images/product2.jpg",
            description:
                "Modern smart watch."
        },

        {
            id: 3,
            name: "Casual T-Shirt",
            price: 699,
            category: "fashion",
            stock: 40,
            image: "../images/product3.jpg",
            description:
                "Comfortable cotton T-shirt."
        },

        {
            id: 4,
            name: "Fitness Shoes",
            price: 1999,
            category: "fitness",
            stock: 20,
            image: "../images/product4.jpg",
            description:
                "Comfortable fitness shoes."
        }

    ];


    localStorage.setItem(
        "adminProducts",
        JSON.stringify(
            defaultProducts
        )
    );


    return defaultProducts;

}


// Save products
function saveAdminProducts(products) {

    localStorage.setItem(
        "adminProducts",
        JSON.stringify(products)
    );

}


// ==========================================
// PRODUCT TABLE
// ==========================================

function displayAdminProducts() {

    const tableBody =
        document.getElementById(
            "products-table-body"
        );


    if (!tableBody) return;


    const products =
        getAdminProducts();


    tableBody.innerHTML = "";


    products.forEach(product => {

        const status =
            product.stock > 0
                ? "Active"
                : "Out of Stock";


        tableBody.innerHTML += `

            <tr>

                <td>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </td>


                <td>

                    <strong>
                        ${product.name}
                    </strong>

                </td>


                <td>
                    ${product.category}
                </td>


                <td>
                    ₹${product.price}
                </td>


                <td>
                    ${product.stock}
                </td>


                <td>

                    <span
                        class="status
                        ${
                            product.stock > 0
                                ? "status-active"
                                : "status-cancelled"
                        }">

                        ${status}

                    </span>

                </td>


                <td>

                    <button
                        class="action-btn edit-btn"
                        onclick="editProduct(
                            ${product.id}
                        )">

                        <i class="fa-solid fa-pen"></i>

                    </button>


                    <button
                        class="action-btn delete-btn"
                        onclick="deleteProduct(
                            ${product.id}
                        )">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}


// ==========================================
// OPEN PRODUCT FORM
// ==========================================

function openProductForm() {

    const section =
        document.getElementById(
            "product-form-section"
        );


    if (!section) return;


    section.style.display =
        "block";


    document.getElementById(
        "form-title"
    ).textContent =
        "Add New Product";


    document.getElementById(
        "product-form"
    ).reset();


    document
        .getElementById(
            "product-form"
        )
        .dataset.editId = "";

}


// ==========================================
// CLOSE FORM
// ==========================================

function closeProductForm() {

    const section =
        document.getElementById(
            "product-form-section"
        );


    if (section) {

        section.style.display =
            "none";

    }

}


// ==========================================
// SAVE PRODUCT
// ==========================================

const productForm =
    document.getElementById(
        "product-form"
    );


if (productForm) {

    productForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "product-name"
                ).value.trim();


            const price =
                Number(
                    document.getElementById(
                        "product-price"
                    ).value
                );


            const category =
                document.getElementById(
                    "product-category"
                ).value;


            const stock =
                Number(
                    document.getElementById(
                        "product-stock"
                    ).value
                );


            const image =
                document.getElementById(
                    "product-image"
                ).value.trim();


            const description =
                document.getElementById(
                    "product-description"
                ).value.trim();


            let products =
                getAdminProducts();


            const editId =
                productForm.dataset.editId;


            // EDIT
            if (editId) {

                const product =
                    products.find(
                        item =>
                            item.id ===
                            Number(editId)
                    );


                if (product) {

                    product.name =
                        name;

                    product.price =
                        price;

                    product.category =
                        category;

                    product.stock =
                        stock;

                    product.image =
                        image;

                    product.description =
                        description;

                }


                alert(
                    "Product updated successfully."
                );

            }


            // ADD
            else {

                const newProduct = {

                    id:
                        Date.now(),

                    name,

                    price,

                    category,

                    stock,

                    image,

                    description

                };


                products.push(
                    newProduct
                );


                alert(
                    "Product added successfully."
                );

            }


            saveAdminProducts(
                products
            );


            closeProductForm();


            displayAdminProducts();

        }
    );

}


// ==========================================
// EDIT PRODUCT
// ==========================================

function editProduct(productId) {

    const products =
        getAdminProducts();


    const product =
        products.find(
            item =>
                item.id === productId
        );


    if (!product) return;


    openProductForm();


    document.getElementById(
        "form-title"
    ).textContent =
        "Edit Product";


    document.getElementById(
        "product-name"
    ).value =
        product.name;


    document.getElementById(
        "product-price"
    ).value =
        product.price;


    document.getElementById(
        "product-category"
    ).value =
        product.category;


    document.getElementById(
        "product-stock"
    ).value =
        product.stock;


    document.getElementById(
        "product-image"
    ).value =
        product.image;


    document.getElementById(
        "product-description"
    ).value =
        product.description;


    document
        .getElementById(
            "product-form"
        )
        .dataset.editId =
        productId;

}


// ==========================================
// DELETE PRODUCT
// ==========================================

function deleteProduct(productId) {

    const confirmation =
        confirm(
            "Are you sure you want to delete this product?"
        );


    if (!confirmation) return;


    let products =
        getAdminProducts();


    products =
        products.filter(
            product =>
                product.id !==
                productId
        );


    saveAdminProducts(
        products
    );


    displayAdminProducts();


    alert(
        "Product deleted successfully."
    );

}


// ==========================================
// PRODUCT SEARCH
// ==========================================

const productSearch =
    document.getElementById(
        "product-search"
    );


if (productSearch) {

    productSearch.addEventListener(
        "input",
        filterAdminProducts
    );

}


const productCategoryFilter =
    document.getElementById(
        "product-category-filter"
    );


if (productCategoryFilter) {

    productCategoryFilter.addEventListener(
        "change",
        filterAdminProducts
    );

}


function filterAdminProducts() {

    const search =
        productSearch
            ? productSearch.value
                .toLowerCase()
            : "";


    const category =
        productCategoryFilter
            ? productCategoryFilter.value
            : "all";


    let products =
        getAdminProducts();


    if (search) {

        products =
            products.filter(
                product =>
                    product.name
                        .toLowerCase()
                        .includes(search)
            );

    }


    if (category !== "all") {

        products =
            products.filter(
                product =>
                    product.category ===
                    category
            );

    }


    const tableBody =
        document.getElementById(
            "products-table-body"
        );


    if (!tableBody) return;


    tableBody.innerHTML = "";


    products.forEach(product => {

        tableBody.innerHTML += `

            <tr>

                <td>
                    <img
                        src="${product.image}"
                        alt="${product.name}">
                </td>

                <td>
                    ${product.name}
                </td>

                <td>
                    ${product.category}
                </td>

                <td>
                    ₹${product.price}
                </td>

                <td>
                    ${product.stock}
                </td>

                <td>

                    <span class="status
                        ${
                            product.stock > 0
                            ? "status-active"
                            : "status-cancelled"
                        }">

                        ${
                            product.stock > 0
                            ? "Active"
                            : "Out of Stock"
                        }

                    </span>

                </td>

                <td>

                    <button
                        class="action-btn edit-btn"
                        onclick="editProduct(
                            ${product.id}
                        )">

                        Edit

                    </button>

                    <button
                        class="action-btn delete-btn"
                        onclick="deleteProduct(
                            ${product.id}
                        )">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}


// ==========================================
// ORDERS
// ==========================================

function getAdminOrders() {

    return JSON.parse(
        localStorage.getItem(
            "orders"
        )
    ) || [];

}


// ==========================================
// DISPLAY ORDERS
// ==========================================

function displayAdminOrders() {

    const tableBody =
        document.getElementById(
            "orders-table-body"
        );


    if (!tableBody) return;


    const orders =
        getAdminOrders();


    tableBody.innerHTML = "";


    orders.forEach(order => {

        const date =
            new Date(
                order.createdAt
            ).toLocaleDateString();


        const statusClass =
            order.status
                .toLowerCase()
                .replaceAll(
                    " ",
                    "-"
                );


        tableBody.innerHTML += `

            <tr>

                <td>
                    <strong>
                        ${order.id}
                    </strong>
                </td>


                <td>
                    ${order.customerName}
                </td>


                <td>
                    ${date}
                </td>


                <td>
                    ${order.items.length}
                </td>


                <td>
                    ₹${order.total}
                </td>


                <td>
                    ${order.paymentMethod}
                </td>


                <td>

                    <span
                        class="status
                        status-${statusClass}">

                        ${order.status}

                    </span>

                </td>


                <td>

                    <button
                        class="action-btn view-btn"
                        onclick="viewAdminOrder(
                            '${order.id}'
                        )">

                        View

                    </button>


                    <select
                        onchange="updateOrderStatus(
                            '${order.id}',
                            this.value
                        )">

                        <option value="">
                            Update
                        </option>

                        <option value="Pending">
                            Pending
                        </option>

                        <option value="Processing">
                            Processing
                        </option>

                        <option value="Shipped">
                            Shipped
                        </option>

                        <option value="Out for Delivery">
                            Out for Delivery
                        </option>

                        <option value="Delivered">
                            Delivered
                        </option>

                        <option value="Cancelled">
                            Cancelled
                        </option>

                    </select>

                </td>

            </tr>

        `;

    });


    updateOrderStatistics();

}


// ==========================================
// UPDATE ORDER STATUS
// ==========================================

function updateOrderStatus(
    orderId,
    newStatus
) {

    if (!newStatus) return;


    const orders =
        getAdminOrders();


    const order =
        orders.find(
            item =>
                item.id === orderId
        );


    if (!order) return;


    order.status =
        newStatus;


    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );


    displayAdminOrders();


    alert(
        "Order status updated."
    );

}


// ==========================================
// VIEW ORDER
// ==========================================

function viewAdminOrder(orderId) {

    const orders =
        getAdminOrders();


    const order =
        orders.find(
            item =>
                item.id === orderId
        );


    if (!order) return;


    const details =
        document.getElementById(
            "order-details"
        );


    if (!details) return;


    let itemsHTML = "";


    order.items.forEach(item => {

        itemsHTML += `

            <div class="order-item">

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


    details.innerHTML = `

        <h3>
            Order ID: ${order.id}
        </h3>

        <br>

        <p>
            <strong>
                Customer:
            </strong>

            ${order.customerName}
        </p>

        <p>
            <strong>
                Status:
            </strong>

            ${order.status}
        </p>

        <p>
            <strong>
                Payment:
            </strong>

            ${order.paymentMethod}
        </p>

        <br>

        <h3>
            Products
        </h3>

        ${itemsHTML}

        <hr>

        <h3>
            Total: ₹${order.total}
        </h3>

        <br>

        <h3>
            Shipping Address
        </h3>

        <p>
            ${order.shippingAddress.name}<br>
            ${order.shippingAddress.address}<br>
            ${order.shippingAddress.city},
            ${order.shippingAddress.state}
            - ${order.shippingAddress.pincode}<br>
            Phone:
            ${order.shippingAddress.phone}
        </p>

    `;


    const modal =
        document.getElementById(
            "order-modal"
        );


    if (modal) {

        modal.style.display =
            "flex";

    }

}


// ==========================================
// CLOSE ORDER MODAL
// ==========================================

function closeOrderModal() {

    const modal =
        document.getElementById(
            "order-modal"
        );


    if (modal) {

        modal.style.display =
            "none";

    }

}


// ==========================================
// ORDER STATISTICS
// ==========================================

function updateOrderStatistics() {

    const orders =
        getAdminOrders();


    const total =
        orders.length;


    const pending =
        orders.filter(
            order =>
                order.status ===
                "Pending"
        ).length;


    const shipped =
        orders.filter(
            order =>
                order.status ===
                    "Shipped" ||
                order.status ===
                    "Out for Delivery"
        ).length;


    const delivered =
        orders.filter(
            order =>
                order.status ===
                "Delivered"
        ).length;


    const totalElement =
        document.getElementById(
            "total-orders"
        );


    const pendingElement =
        document.getElementById(
            "pending-orders"
        );


    const shippedElement =
        document.getElementById(
            "shipped-orders"
        );


    const deliveredElement =
        document.getElementById(
            "delivered-orders"
        );


    if (totalElement)
        totalElement.textContent =
            total;


    if (pendingElement)
        pendingElement.textContent =
            pending;


    if (shippedElement)
        shippedElement.textContent =
            shipped;


    if (deliveredElement)
        deliveredElement.textContent =
            delivered;

}


// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {

    const products =
        getAdminProducts();


    const orders =
        getAdminOrders();


    const totalProducts =
        document.getElementById(
            "total-products"
        );


    const totalOrders =
        document.getElementById(
            "total-orders"
        );


    const totalRevenue =
        document.getElementById(
            "total-revenue"
        );


    if (totalProducts) {

        totalProducts.textContent =
            products.length;

    }


    if (totalOrders) {

        totalOrders.textContent =
            orders.length;

    }


    const revenue =
        orders
            .filter(
                order =>
                    order.status !==
                    "Cancelled"
            )
            .reduce(
                (sum, order) =>
                    sum + order.total,
                0
            );


    if (totalRevenue) {

        totalRevenue.textContent =
            `₹${revenue}`;

    }

}


// ==========================================
// ORDER SEARCH
// ==========================================

const orderSearch =
    document.getElementById(
        "order-search"
    );


const orderStatusFilter =
    document.getElementById(
        "order-status-filter"
    );


if (orderSearch) {

    orderSearch.addEventListener(
        "input",
        filterAdminOrders
    );

}


if (orderStatusFilter) {

    orderStatusFilter.addEventListener(
        "change",
        filterAdminOrders
    );

}


function filterAdminOrders() {

    const search =
        orderSearch
            ? orderSearch.value
                .toLowerCase()
            : "";


    const status =
        orderStatusFilter
            ? orderStatusFilter.value
            : "all";


    let orders =
        getAdminOrders();


    if (search) {

        orders =
            orders.filter(
                order =>
                    order.id
                        .toLowerCase()
                        .includes(search) ||

                    order.customerName
                        .toLowerCase()
                        .includes(search)
            );

    }


    if (status !== "all") {

        orders =
            orders.filter(
                order =>
                    order.status ===
                    status
            );

    }


    const tableBody =
        document.getElementById(
            "orders-table-body"
        );


    if (!tableBody) return;


    tableBody.innerHTML = "";


    orders.forEach(order => {

        tableBody.innerHTML += `

            <tr>

                <td>
                    ${order.id}
                </td>

                <td>
                    ${order.customerName}
                </td>

                <td>
                    ${new Date(
                        order.createdAt
                    ).toLocaleDateString()}
                </td>

                <td>
                    ${order.items.length}
                </td>

                <td>
                    ₹${order.total}
                </td>

                <td>
                    ${order.paymentMethod}
                </td>

                <td>
                    <span class="status">
                        ${order.status}
                    </span>
                </td>

                <td>

                    <button
                        class="action-btn view-btn"
                        onclick="viewAdminOrder(
                            '${order.id}'
                        )">

                        View

                    </button>

                </td>

            </tr>

        `;

    });

}


// ==========================================
// PAGE INITIALIZATION
// ==========================================

if (
    window.location.pathname
        .includes("/admin/")
) {

    checkAdminAccess();

}


displayAdminProducts();

displayAdminOrders();

updateDashboard();