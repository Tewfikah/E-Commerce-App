import express from 'express'
import {placeOrder, placeOrderRazorpay , placeOrderStripe, allOrders, userOrders,updateStatus, verifyPayment } from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import auth from '../middleware/auth.js'


const orderRouter = express.Router();
// admin 
orderRouter.post('/list',adminAuth,allOrders);
orderRouter.post('/status',adminAuth,updateStatus);

// payment
orderRouter.post('/place',auth,placeOrder);
orderRouter.post('/stripe',auth,placeOrderStripe);
orderRouter.post('/razorpay',auth,placeOrderRazorpay);

//user 
orderRouter.post('/userorders',auth,userOrders);


// verify

orderRouter.post('/verifyStripe',auth, verifyPayment);

export default orderRouter;