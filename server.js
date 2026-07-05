const express = require('express');
const Razorpay = require('razorpay');
const cors = require('cors'); // Keeps the browser from blocking requests

const app = express();

app.use(cors()); // Allow your index.html to read responses safely
app.use(express.json()); 
app.use(express.static(__dirname)); // Serves your index.html automatically

// Initialize Razorpay (Ensure your actual keys are pasted perfectly here)
const razorpay = new Razorpay({
    key_id: "rzp_test_T7Ladfj27EA2JN", 
    key_secret: "N4XAJC8DbhNkR42823GQfzMZ"
});

// The Order endpoint
app.post('/create-order', async (req, res) => {
    try {
        // Fallback to 100 Rupees if the frontend sent an empty body
        const amountInRupees = req.body && req.body.amount ? req.body.amount : 100; 
        const amountInPaise = amountInRupees * 100;

        const options = {
            amount: amountInPaise, 
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };

        console.log("Sending order configuration to Razorpay...", options);
        
        const order = await razorpay.orders.create(options);
        
        console.log("Successfully generated Order ID from Razorpay:", order.id);

        res.status(200).json({
            success: true,
            order_id: order.id,
            amount: order.amount,
            currency: order.currency
        });

    } catch (error) {
        // Look at your VS Code terminal window to read this log if it hits an error!
        console.error("--- DETAILED RAZORPAY ERROR LOG START ---");
        console.error(error);
        console.error("--- DETAILED RAZORPAY ERROR LOG END ---");
        
        res.status(500).json({ success: false, errorDetails: error.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running perfectly on http://localhost:${PORT}`);
});