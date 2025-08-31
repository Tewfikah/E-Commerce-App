import validator from 'validator';
import userModel from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const createToken = (id) => {
    return jwt.sign({id}, process.env.SECRET_KEY)
} 








// route for login
const loginUser = async (req, res) => {
   try {
    const {email, password} = req.body;
    const user =await userModel.findOne({email});

    if (!user) {
        return res.json({success: false , message:"The user does't exist"})
    } 
    const isHim = await bcrypt.compare(password, user.password)

    if (isHim) {
        const token = createToken(user._id)
        res.json({success: true, token})
    }else{
        res.json({success: false,message:"wrong email and password combination"})
    }


   } catch (error) {
    console.log(error);
    res.json({success:false , message: error.message})
   }
}









// route for registeration
const registerUser = async (req, res) => {
    try {


        const {name, email, password } = req.body;
        const exists = await userModel.findOne({email: email})
        if (exists) {
            return res.json({success: false , message: "the user already exists"})
        }
        if (!validator.isEmail(email)) {
            return res.json({success: false , message: "please enter a valid email"})
        }
        if (password.length < 8) {
            return res.json({success: false , message: "please enter a strong password"})
        }
        
        // hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser  = new userModel({
            name,
            email,
            password:hashedPassword
        })

        const user = await newUser.save()

        const token = createToken(user._id)
        res.json({success:true , token})

    } catch (error) {
        console.log(error);
        res.json({success:false , message: error.message})
        
    }
}









// route for admin login
const adminLogin = async (req, res) => {
    
    try {
        
        const {email, password } = req.body;
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = createToken(email+password)
            res.json({success:true , token})
        } else {
            res.json({success: false,message:"Please insure you are the admin!"})
        }


    } catch (error) {
        console.log(error);
        res.json({success:false , message: error.message})
    }



}


export {loginUser, registerUser, adminLogin }