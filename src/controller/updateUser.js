import User from "../models/user.js";

const update = async (req,res)=>{
    const {id} = req.params;
    const up_data = req.body;

    try{
        const data = await User.findByIdAndUpdate(id, up_data, {new : true, runValidators: true}, { returnDocument: 'after' })
        if(!data){
            res.send("User not found");
        }
        res.json({
            message : "User Updated",
            data : data
        })
    }
    catch(err){
        console.log(err, "error");
        
    }
}

export default update