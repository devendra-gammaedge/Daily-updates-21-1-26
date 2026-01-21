import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

const protect = async (req: Request, res: Response, next: NextFunction) => {
    const head = req.headers.authorization;
    if(!head || !head.startsWith('Bearer ')) {
        return res.status(401).json("No token found, authorisation denied");
    }

    const token = head?.split(' ')[1]!;
    try{
        jwt.verify(token, process.env.JWT_SECRET!);
        next();
    }
    catch (err) {
        return res.status(401).json("Token is not valid");
    }
}

export default protect;