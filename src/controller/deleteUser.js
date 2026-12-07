import User from "../models/user.js";

const deleteUser = async (req,res) =>{
    const {id} = req.params;

    try{
        const data = await User.findByIdAndDelete(id);
        if(!data){
            res.send("User not found");
        }
        return res.json({
            message : "User Deleted",
            data: data
        })
    }
    catch(err){
        console.log(err,"error");
        
    }
}

export default deleteUser