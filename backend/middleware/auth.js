const jwt=require("jsonwebtoken")

const verifyToken=async(req,res,next)=>{
    let token=req.headers["authorization"]

    if(token){
        token=token.split(" ")[1]
        try {
            const decoded = jwt.verify(token,process.env.SECRET_KEY)
            req.user=decoded
            next()
        } catch(err) {
            return res.status(401).json({message:"Invalid or expired token"})
        }
    }
    else{
        return res.status(401).json({message:"Access token is required"})
    }
}
module.exports=verifyToken