import express from 'express'
import { addToCart, updateCart, getCart } from "../controllers/cartController.js";
import auth from '../middleware/auth.js';


const cartRouter = express.Router();


cartRouter.post('/get',auth,getCart);
cartRouter.post('/add',auth,addToCart);
cartRouter.post('/update',auth,updateCart);

export default cartRouter;
