import jwt from "jsonwebtoken";

const userAuth = (req, res, next) => {
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({
                success:false,
                message:"Access denied. No token provided."
            })
        }

        const verifyToken = jwt.verify(token, process.env.JWT_SECRET_KEY);

        if(!verifyToken){
            return res.status(401).json({
                success:false,
                message:"Invalid token."
            })
        }   

        req.userId = verifyToken.userId;
        next();
    }catch (error) {
        return res.status(401).json({
            success:false,
            message:"Invalid or expired token.",
        })
    }
}

export default userAuth;