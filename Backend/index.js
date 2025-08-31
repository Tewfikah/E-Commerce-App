import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js'


const app = express();
const port = process.env.PORT || 4000;
connectDB();
connectCloudinary();


app.use(express.json());
app.use(cors());

// api end points
app.use('/imak/user', userRouter);
app.use('/imak/product', productRouter);
app.use('/imak/cart', cartRouter);
app.use('/imak/order', orderRouter);




app.listen(port, () => {
    console.log("server running on port :" + port);
    
})
