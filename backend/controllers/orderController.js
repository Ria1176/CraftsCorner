const Order = require('../models/orderSchema.js');

const newOrder = async (req, res) => {
    try {

        const {
            buyer,
            shippingData,
            orderedProducts,
            paymentInfo,
            paidAt,
            productsQuantity,
            totalPrice,
        } = req.body;

        const order = await Order.create({
            buyer,
            shippingData,
            orderedProducts,
            paymentInfo,
            paidAt: Date.now(),
            productsQuantity,
            totalPrice,
        });

        return res.send(order);

    } catch (err) {
        res.status(500).json(err);
    }
}



// const newOrder = async (req, res) => {
//     try {
//         console.log("Inside newOrder function");
        
//         const { cartItems, shippingAddress, paymentMethod } = req.body;

//         if (!cartItems || cartItems.length === 0) {
//             return res.status(400).json({ message: "Cart is empty" });
//         }

//         // Loop through cart items and decrease stock for each product
//         for (const item of cartItems) {
//             const product = await Product.findById(item.productId);

//             if (!product) {
//                 return res.status(404).json({ message: `Product not found: ${item.productId}` });
//             }

//             if (product.stock < item.quantity) {
//                 return res.status(400).json({ message: `Not enough stock for ${product.productName}` });
//             }

//             // Deduct stock directly here
//             product.stock -= item.quantity;
//             await product.save();
//         }

//         // Create the order
//         const order = await Order.create({
//             cartItems,
//             user: req.user._id,
//             shippingAddress,
//             paymentMethod,
//             paidAt: Date.now(),
//             totalPrice: cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0),
//         });

//         res.status(201).json(order);
//     } catch (err) {
//         res.status(500).json({ message: "Error placing the order", error: err.message });
//     }
// };


const getOrderedProductsByCustomer = async (req, res) => {
    try {
       // let orders = await Order.find({ buyer: req.params.id });
        let orders = await Order.find({ buyer: req.params.id });

        if (orders.length > 0) {
            const orderedProducts = orders.reduce((accumulator, order) => {
                accumulator.push(...order.orderedProducts);
                return accumulator;
            }, []);
            res.send(orderedProducts);
        } else {
            res.send({ message: "No products found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

// const getOrderedProductsBySeller = async (req, res) => {
//     try {
//         const sellerId = req.params.id;

//         const ordersWithSellerId = await Order.find({
//             'orderedProducts.seller': sellerId
//         });
//         console.log("ordersWithSellerId founf from orders table: "+ordersWithSellerId);

//         if (ordersWithSellerId.length > 0) {
//             const orderedProducts = ordersWithSellerId.reduce((accumulator, order) => {
//                 order.orderedProducts.forEach(product => {
//                     const existingProductIndex = accumulator.findIndex(p => p._id.toString() === product._id.toString());
//                     if (existingProductIndex !== -1) {
//                         // If product already exists, merge quantities
//                         accumulator[existingProductIndex].quantity += product.quantity;
//                     } else {
//                         // If product doesn't exist, add it to accumulator
//                         accumulator.push(product);
//                     }
//                 });
//                 return accumulator;
//             }, []);
//             res.send(orderedProducts);
//         } else {
//             res.send({ message: "No products found" });
//         }
//     } catch (err) {
//         res.status(500).json(err);
//     }
// };

//ria mod start
const getOrderedProductsBySeller = async (req, res) => {
    try {
        const sellerId = req.params.id;

        // Find orders that contain at least one product from the seller
        const ordersWithSellerId = await Order.find({
            'orderedProducts.seller': sellerId
        });

        if (ordersWithSellerId.length > 0) {
            const orderedProducts = ordersWithSellerId.reduce((accumulator, order) => {
                // **Filter only products that belong to the seller**
                const sellerProducts = order.orderedProducts.filter(product => 
                    product.seller.toString() === sellerId
                );

                sellerProducts.forEach(product => {
                    const existingProductIndex = accumulator.findIndex(p => p._id.toString() === product._id.toString());
                    if (existingProductIndex !== -1) {
                        // If product already exists, merge quantities
                        accumulator[existingProductIndex].quantity += product.quantity;
                    } else {
                        // If product doesn't exist, add it to accumulator
                        // accumulator.push(product);
                        accumulator.push({
                            ...product.toObject(), // Convert Mongoose object to plain object
                            orderStatus: order.orderStatus // ✅ Attach order status from parent order
                        })
                    }
                });

                return accumulator;
            }, []);

            res.send(orderedProducts);
        } else {
            res.send({ message: "No products found" });
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

//ria mod ends

const getOrdersCountByDateForSeller = async (req, res) => {
    try {
        const sellerId = req.params.id;
        console.log("Inside function for getting data");
        // Fetch orders where at least one product belongs to the seller
        const ordersWithSeller = await Order.find({
            'orderedProducts.seller': sellerId
        });

        if (ordersWithSeller.length === 0) {
            return res.json({ message: "No orders found for this seller." });
        }

        // This will store date-wise counts
        const ordersCountByDate = {};

        ordersWithSeller.forEach(order => {
            // Filter products to only include those from this seller
            const sellerProducts = order.orderedProducts.filter(product =>
                product.seller.toString() === sellerId
            );

            // If the order contains no products from this seller after filtering, skip it
            if (sellerProducts.length === 0) {
                return; // Skip this order
            }

            // Use order createdAt date (format as YYYY-MM-DD)
            const orderDate = order.createdAt.toISOString().split('T')[0];

            // Count the order for that date
            if (ordersCountByDate[orderDate]) {
                ordersCountByDate[orderDate]++;
            } else {
                ordersCountByDate[orderDate] = 1;
            }
        });

        // Convert to array format for easier charting
        const chartData = Object.keys(ordersCountByDate).map(date => ({
            date,
            ordersCount: ordersCountByDate[date]
        }));

        // Optional: Sort by date
        chartData.sort((a, b) => new Date(a.date) - new Date(b.date));

        res.json(chartData);
    } catch (error) {
        console.error("Error fetching orders count by date for seller:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// module.exports = { getOrdersCountByDateForSeller };


// const placeOrder = async (req, res) => {
//     try {
//         console.log("Inside placeorder function");
//         const { cartItems, shippingAddress, paymentMethod } = req.body; // Destructure required fields from request body

//         if (!cartItems || cartItems.length === 0) {
//             return res.status(400).json({ message: "Cart is empty" });
//         }

//         for (const item of cartItems) {
//             const product = await Product.findById(item.productId);

//             if (!product) {
//                 return res.status(404).json({ message: `Product not found: ${item.productId}` });
//             }

//             if (product.stock < item.quantity) {
//                 return res
//                     .status(400)
//                     .json({ message: `Not enough stock for ${product.productName}` });
//             }

//             // Deduct stock
//             product.stock -= item.quantity;
//             await product.save(); // Save updated stock in the database
//         }

//         // Create the order
//         const order = await Order.create({
//             cartItems, // Array of cart items
//             user: req.user._id, // Assuming req.user contains authenticated user info
//             shippingAddress, // Address provided in the request
//             paymentMethod, // Payment method provided in the request
//             paidAt: Date.now(),
//             totalPrice: cartItems.reduce(
//                 (acc, item) => acc + item.quantity * item.price,
//                 0
//             ), // Calculate total price from cart items
//         });

//         res.status(201).json(order);
//     } catch (err) {
//         res.status(500).json({ message: "Error placing the order", error: err.message });
//     }
// };


// module.exports = {
//     placeOrder,
//     // ... other exports
// };
//mod start ria
const completeOrder = async (req, res) => {
    try {
        console.log("Inside completeOrder function");
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        
        order.status = "Delivered";
        await order.save();
        
        res.json({ message: "Order marked as Delivered", order });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

const getDeliveredOrders = async (req, res) => {
    try {
        const deliveredOrders = await Order.find({ status: "Delivered" });
        res.json(deliveredOrders);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
//mod end ria
module.exports = {
    newOrder,
    getOrderedProductsByCustomer,
    getOrderedProductsBySeller,
    getOrdersCountByDateForSeller,
    completeOrder,
    getDeliveredOrders
    // placeOrder
};
