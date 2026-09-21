const express = require("express");

const Order = require("../models/Order");
const Product = require("../models/Product");

const {
  protect,
  adminOnly
} = require("../middleware/auth");

const router = express.Router();

// =====================================
// CREATE ORDER
// =====================================

router.post("/", protect, async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      paymentMethod
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "Cart is empty"
      });
    }

    if (
      !shippingAddress ||
      !shippingAddress.address ||
      !shippingAddress.city ||
      !shippingAddress.state ||
      !shippingAddress.pincode
    ) {
      return res.status(400).json({
        message: "Complete shipping address required"
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product =
        await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({
          message: `Product not found: ${item.product}`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `${product.name} is out of stock`
        });
      }

      totalAmount +=
        product.price * item.quantity;

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });

      // Reduce stock
      product.stock -= item.quantity;

      await product.save();
    }

    const order = await Order.create({
      user: req.user._id,

      items: orderItems,

      totalAmount,

      shippingAddress,

      paymentMethod:
        paymentMethod || "COD"
    });

    const populatedOrder =
      await Order.findById(order._id)
        .populate("user", "name email")
        .populate("items.product");

    res.status(201).json({
      message: "Order placed successfully",
      order: populatedOrder
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create order",
      error: error.message
    });
  }
});

// =====================================
// GET USER ORDERS
// =====================================

router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders =
      await Order.find({
        user: req.user._id
      })
        .populate("items.product")
        .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message
    });
  }
});

// =====================================
// GET SINGLE ORDER
// =====================================

router.get("/:id", protect, async (req, res) => {
  try {
    const order =
      await Order.findById(req.params.id)
        .populate("user", "name email")
        .populate("items.product");

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    // User can see only their own order
    // Admin can see any order
    if (
      order.user._id.toString() !==
        req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch order",
      error: error.message
    });
  }
});

// =====================================
// GET ALL ORDERS - ADMIN
// =====================================

router.get(
  "/admin/all",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const orders =
        await Order.find()
          .populate("user", "name email")
          .populate("items.product")
          .sort({ createdAt: -1 });

      res.json(orders);
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch orders",
        error: error.message
      });
    }
  }
);

// =====================================
// UPDATE ORDER STATUS - ADMIN
// =====================================

router.put(
  "/admin/:id/status",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const {
        orderStatus
      } = req.body;

      const validStatuses = [
        "Placed",
        "Confirmed",
        "Packed",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled"
      ];

      if (
        !validStatuses.includes(orderStatus)
      ) {
        return res.status(400).json({
          message: "Invalid order status"
        });
      }

      const order =
        await Order.findByIdAndUpdate(
          req.params.id,
          {
            orderStatus
          },
          {
            new: true
          }
        )
          .populate("user", "name email")
          .populate("items.product");

      if (!order) {
        return res.status(404).json({
          message: "Order not found"
        });
      }

      res.json({
        message: "Order status updated",
        order
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to update order status",
        error: error.message
      });
    }
  }
);

module.exports = router;