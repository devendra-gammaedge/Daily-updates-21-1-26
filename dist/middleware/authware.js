import jwt from "jsonwebtoken";
const protect = async (req, res, next) => {
    const head = req.headers.authorization;
    if (!head || !head.startsWith('Bearer ')) {
        return res.status(401).json("No token found, authorisation denied");
    }
    const token = head?.split(' ')[1];
    try {
        jwt.verify(token, process.env.JWT_SECRET);
        next();
    }
    catch (err) {
        return res.status(401).json("Token is not valid");
    }
};
export default protect;
//# sourceMappingURL=authware.js.map