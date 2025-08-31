import {v2 as cloudinary} from 'cloudinary'
import productModel from '../models/productsModel.js'
// add product 
const addProduct =async (req, res) => {
    try {

        console.log('Received files:', req.files);

        const {name, description, price, category, subCategory, sizes, bestseller}= req.body

        if (!req.files || Object.keys(req.files).length === 0) {
            return res.status(400).json({ success: false, message: "No images uploaded" });}

        const image1 = req.files.image1 ? req.files.image1[0] : undefined;
        const image2 = req.files.image2 ? req.files.image2[0] : undefined;
        const image3 = req.files.image3 ? req.files.image3[0] : undefined;
        const image4 = req.files.image4 ? req.files.image4[0] : undefined;

        const images = [image1, image2 , image3, image4].filter((item) => item!== undefined)

        const imagesURL = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, {resouce_type: 'image'});
                return result.secure_url
            })
        )

        const productData = {
            name,
            description,
            category,
            subCategory,
            price:Number(price),
            bestseller: bestseller === 'true' ? true : false,
            sizes:JSON.parse(sizes),
            image: imagesURL,
            date: Date.now()
        }
        
        const product = new productModel(productData);
        await product.save()


        console.log(name, description, price, category, subCategory, sizes, bestseller);
        console.log(imagesURL);
        

        res.json({success: true, message: 'product added successfully'})

    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
        
    }
}

// list  product 
const listProduct =async (req, res) => {


    try {
        const products = await productModel.find({});
        res.json({success: true, products})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
    
}


// remove product 
const removeProduct = async (req, res) => {
    try {
        
        await productModel.findByIdAndDelete(req.body.id);
        res.json({success: true, message: 'product deleted or removed successfully'})


    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

// single product  info
const singleProduct =async (req, res) => {
    try {

        
        const { productId } = req.body;
        const product = await productModel.findById(productId)
        res.json({success: true, product})


    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
    
}

export {addProduct, listProduct, removeProduct, singleProduct } 