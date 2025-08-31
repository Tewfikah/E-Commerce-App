import jwt from 'jsonwebtoken'


const adminAuthenticator =async (req,res, next) => {
   try {
    const {token} = req.headers
    if (!token) {
        return res.json({success: false , message:'please first login to the page'})
    }
    const token_decode = jwt.verify(token, process.env.SECRET_KEY)
    if (token_decode.id !== process.env.ADMIN_EMAIL+process.env.ADMIN_PASSWORD) {
        return res.json({success: false , message:'Please insure you are the admin'})
    }
    next();
   } catch (error) {
    console.log(error);
    res.json({success: false, message: error.message})
   }
    

}

export default adminAuthenticator