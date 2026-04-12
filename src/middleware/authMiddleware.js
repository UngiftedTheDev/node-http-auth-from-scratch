import { verifyToken } from "../services/tokenService.js";

export const authMiddleware = (req, res, next)=> {

    const authHeader = req.headers["authorization"]
    
    if(!authHeader) return res.status(401).json({error: "Unauthorized"});

    const token = authHeader.split(" ")[1] //bearer token
    const payload = verifyToken(token);

    if(!payload) return res.status(402).json({error: "Invalid token"});


    req.user = payload;

    next();

}