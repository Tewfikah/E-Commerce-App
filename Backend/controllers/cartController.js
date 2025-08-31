import userModel from '../models/userModel.js'

//  add products to the users cart 

const addToCart = async (req, res) => {
    try {
        const {userId, itemId ,size} = req.body
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;


        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1

            }else {
            cartData[itemId][size]= 1
        }
        } else{
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }

        await userModel.findByIdAndUpdate(userId, {cartData})
        res.json({success:true , message: 'Successfully Added to Your Cart'})
    } catch (error) {
        console.log(error);
        res.json({success:false , message: error.message})
        
    }
}


//  update products to the users cart 

const updateCart = async (req, res) => {
    try {
        const {userId, itemId ,size, quantity} = req.body
        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        cartData[itemId][size] = quantity

        await userModel.findByIdAndUpdate(userId, {cartData})
        res.json({success:true , message: 'Successfully Updated to Your Cart'})

    } catch (error) {
        console.log(error);
        res.json({success:false , message: error.message})
    }
}

//  add products to the users cart 

const getCart = async (req, res) => {
    try {
        const {userId} = req.body;

        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        res.json({success:true , cartData: userData.cartData})

    } catch (error) {
        console.log(error);
        res.json({success:false , message: error.message})
    }
}


export {addToCart, updateCart, getCart}