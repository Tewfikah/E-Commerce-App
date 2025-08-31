import mongoose from 'mongoose'
// v87CBx898rxXuaE8

const connectDB = async () => {
    mongoose.connection.on('connected', () =>{
        console.log('database connected');
        
    })
    await mongoose.connect(`${process.env.MONGODB_URI}/imakingtutorial`)
}


export default connectDB
