import User from "../models/userModel.js";
import genToken from "../config/token.js";

export const googleAuth = async (req, res) => {


    // chk google auth user is already in db or not if not then 
    //  create new user and send token

    try {
 
        const { name, email } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            !name.trim() ||
            !email.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required.",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        let user = await User.findOne({ email: normalizedEmail });

        if(!user){
            user = await User.create({
                name: name.trim(),
                email: normalizedEmail
            })

            
        }

        const token = await genToken(user._id)
            res.cookie("token",token,{
                httpOnly:true,
                secure: process.env.NODE_ENV === "production",
                sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
                maxAge:7*24*60*60*1000
            }
            )

            return res.status(200).json({
                user
            })



}catch (error) { 
    return res.status(500).json({
        success:false,
        message:`error in google auth ${error.message}`,
    })
}

   }
  
   //lgout user and clear cookie

  export const logOut = async (req, res) => {

    try{
         res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
         })
          return res.status(200).json({
            success:true,
            message:"user logged out successfully"
          })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:`error in logout ${error.message}`,
        })
    }
   }

