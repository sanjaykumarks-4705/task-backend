import mongoose from 'mongoose'

const dbConnnection = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Database connected");
        
    }
    catch(err){
        console.log(err , "error");
    }
}

export default dbConnnection