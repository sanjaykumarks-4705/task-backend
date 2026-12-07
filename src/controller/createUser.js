import User from "../models/user.js";

const userRegister  = async (req,res)=> {
    const {name, email, phone} = req.body;

    const exist_phone = await User.findOne({phone});
    
    try{
        if(exist_phone){
            return res.json({
                message : "Phone Already exists...",
                data : exist_phone
            })
        }
        const data = await User.create({
            name,
            email,
            phone
           
        })

        res.json({
            message : "User Created",
            data : data
        })
    }
    catch(err){
        console.log(err,"error");
    }
}

export default userRegister