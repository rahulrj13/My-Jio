// routes/numberRoutes.js
const express = require("express");
const router = express.Router();

// Dummy Jio series for demo
const jioSeries = [
    "600", "629", "701", "799", "807", "808", "809", 
    "866", "877", "878", "882", "883", "884", "885", 
    "886", "887", "888", "889"
];


router.post("/check-number", (req, res) => {
    const { mobile } = req.body;

    if (!/^\d{10}$/.test(mobile)) {
        return res.status(400).json({ success: false, message: "Invalid 10-digit number" });
    }

    const firstThree = mobile.substring(0, 3);

    if (jioSeries.includes(firstThree)) {
        return res.json({ success: true, message: "Jio number detected", redirect: "/recharge" });
    } else {
        return res.status(400).json({ success: false, message: "Not a Jio number" });
    }
});

module.exports = router;
