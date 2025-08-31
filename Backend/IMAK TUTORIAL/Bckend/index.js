 //imaktutorialapp
 //imaktutorial
 //  mongodb+srv://imaktutorial:imaktutorialapp@cluster0.2x03d.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0


//  mongodb+srv://imaktutorial:imaktutorialapp@cluster0.2x03d.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

import express from 'express';
import cors from 'cors';

import 'dotenv/config'
import connectDB from './config/mongodb.js'






const app = express();
const port = process.env.PORT || 4000;
connectDB();


app.use(express.json());
app.use(cors());


app.get('/', (req, res) => {
    res.send('Hello World! it is Alsadir Ebrahim')
})


app.listen(port, () => {
    console.log(`Server is running on the port ${port}`)
})




