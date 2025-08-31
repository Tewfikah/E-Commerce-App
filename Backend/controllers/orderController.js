import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js'
import Stripe from 'stripe'


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// placing orders using cod method 
const placeOrder = async (req, res) => {
    try {
        const {items, userId , amount , address } = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount, 
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        await userModel.findByIdAndUpdate(userId,{cartData: {}})

        res.json({success: true, message: "Order Placed"})

    } catch (error) {
        console.log(error);
        res.json({success: false , message: error.message})
        
    }
}

// placing orders using stripe method 
const placeOrderStripe = async (req, res) => {
    
    try {
        
        const {items, userId , amount , address } = req.body;
        const {origin} = req.headers;
        const orderData = {
            userId,
            items,
            address,
            amount, 
            paymentMethod: "Stripe",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData);
        await newOrder.save();

        const line_items = items.map(item => {
            return {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: item.name
                    },
                    unit_amount: item.price * 100
                },
                quantity: item.quantity
            }
        })

        line_items.push({
            price_data: {
                currency: 'usd',
                product_data: {
                    name: 'Delivery Charge'
                },
                unit_amount: 100
            },
            quantity: 1
        })

        const session = await stripe.checkout.sessions.create({
            line_items,
            mode: 'payment',
            success_url: `${origin}/verify?succes=true&sessionId=${newOrder._id}`,
            cancel_url: `${origin}/verify?succes=false&sessionId=${newOrder._id}`,
        })

        res.json({success: true, session_url : session.url})


    } catch (error) {
        console.log(error);
        res.json({success: false , message: error.message})
        
    }


}

    const verifyPayment = async (req, res) => {
        const {userId, success,orderId} = req.query;
        try {
            
            
            if (success === 'true') {
                await orderModel
                .findByIdAndUpdate(orderId, {payment: true})
                await userModel.findByIdAndUpdate(userId,{cartData: {}})
                res.json({success: true, message: "Payment Success"})
            } else {
                await orderModel.findByIdAndDelete(orderId)
                res.json({success: false, message: "Payment Failed"})
            }
        } catch (error) {
            console.log(error);
            res.redirect(`${process.env.CLIENT_URL}/cart`)
        }
    }


// placing orders using stripe method 
const placeOrderRazorpay = async (req, res) => {
    
}

// all orders for admin 
const allOrders = async (req, res) => {
    try {

        const orders = await orderModel.find({});
        res.json({success: true , orders});
        
    } catch (error) {
        console.log(error);
        res.json({success: false , message: error.message})
    }
}

// useroder page dataall orders for admin 
const userOrders = async (req, res) => {
    try {
        const {userId} = req.body

        const orders = await orderModel.find({userId})
        res.json({success: true , orders})
    } catch (error) {
        console.log(error);
        res.json({success: false , message: error.message})
    }
}

// update status from admin pannel
const updateStatus = async (req, res) => {
    try {
        const {orderId, status} = req.body;
        await orderModel.findByIdAndUpdate(orderId, {status})
        res.json({success: true, message: "Status Updated"})
    } catch (error) {
        console.log(error);
        res.json({success: false , message: error.message})
        
    }
}

export {verifyPayment,placeOrder, placeOrderRazorpay , placeOrderStripe, allOrders, userOrders,updateStatus}