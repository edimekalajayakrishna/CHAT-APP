import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET?.trim();


const generateTokenandSetCookie = (userId, res) => {
    const secret = process.env.JWT_SECRET?.trim();  // 👈 ensure no spaces
    console.log("Signing token with secret:", secret);

    const token = jwt.sign(
        { userId },
        secret,
        { expiresIn: "15d" }
    );

    res.cookie("jwt", token, {
        maxAge: 15 * 24 * 60 * 60 * 1000, // in ms
        httpOnly: true, // prevents XSS
        sameSite: "strict", // prevents CSRF
        // secure: process.env.NODE_ENV !== "development"
    });
};

export default generateTokenandSetCookie;
