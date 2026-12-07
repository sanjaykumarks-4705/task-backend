import User from "../models/user.js";

const retrieve = async (req,res) =>{
    // const {id} = req.params;

    try{
        const data = await User.find();
        if(!data){
            res.send("User not found");
        }
        res.json({
            message : "User Retrieved",
            data : data
        })
    }
    catch(err){
        console.log(err, "error");
        
    }
}

export default retrieve