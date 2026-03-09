const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Create Express App
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce_db")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.error("MongoDB Connection Error:", err);
});

// Define Collection
const Customer = mongoose.model("Customer", {}, "customers");


// ===============================
// Funnel Analysis API
// ===============================
app.get("/funnel", async (req, res) => {

try {

    // Total users (Views)
    const views = await Customer.countDocuments();

    // Users who interacted with cart
    const carts = await Customer.countDocuments({
        Wishlist_Items: { $gt: 0 }
    });

    // Users who purchased AFTER cart interaction
    const purchases = await Customer.countDocuments({
        Wishlist_Items: { $gt: 0 },
        Total_Purchases: { $gt: 0 }
    });

    // Conversion calculations
    let viewToCart = 0;
    let cartToPurchase = 0;

    if (views > 0) {
        viewToCart = ((carts / views) * 100).toFixed(2);
    }

    if (carts > 0) {
        cartToPurchase = ((purchases / carts) * 100).toFixed(2);
    }

    // Send response
    res.json({
        totalUsers: views,
        cartUsers: carts,
        purchaseUsers: purchases,
        viewToCartRate: viewToCart,
        cartToPurchaseRate: cartToPurchase
    });

} catch (error) {

    console.error("Funnel API Error:", error);

    res.status(500).json({
        message: "Server Error",
        error: error.message
    });

}

});


// ===============================
// Start Server
// ===============================
const PORT = 3000;

app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});