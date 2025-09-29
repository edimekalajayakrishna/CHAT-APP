import jwt from "jsonwebtoken";
import User from "../Models/user.model.js";
const secret = process.env.JWT_SECRET?.trim();


const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies.jwt;
        if (!token) {
            return res.status(401).json({ error: "Unauthorized - No token provided" });
        }

        const secret = process.env.JWT_SECRET?.trim(); // 👈 ensure no spaces
        console.log("Verifying token with secret:", secret);

        const decoded = jwt.verify(token, secret);
        if (!decoded) {
            return res.status(401).json({ error: "Unauthorized - Invalid token" });
        }

        const user = await User.findById(decoded.userId).select("-password");
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        req.user = user;
        console.log("User from protectRoute:", user.username || user._id);

        next();
    } catch (err) {
        console.log("Error in protectRoute middleware:", err.message);
        return res.status(500).json({ error: "Internal server error" });
    }
};

export default protectRoute;
