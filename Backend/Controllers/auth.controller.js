// import user model
import User from '../Models/user.model.js'
import bcrypt from 'bcryptjs';
import generateTokenandSetCookie from '../Utils/generateTokenandSetCookie.js';

export const signup = async (req, res) => {
    try {
        const { fullName,
            username,
            password,
            ConfirmPassword,
            gender,
            profilePic
        } = req.body;
        if (password != ConfirmPassword) {
            return res.json({ message: "passwords don't match" })
        }
        const isUser = await User.findOne({ username })
        if (isUser) {
            return res.json({ message: "user already exits" })
        }
        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // boyProfile https://avatar.iran.liara.run/public/boy?username=[value]
        const boyProfile = `https://avatar.iran.liara.run/public/boy?username=${username}`
        const girlProfile = `https://avatar.iran.liara.run/public/girl?username=${username}`

        const newUser = {
            fullName,
            username,
            password: hashedPassword,
            gender,
            profilePic: gender === "male" ? boyProfile : girlProfile
        }
        // generate jwt token
        const userDoc = new User(newUser);
        generateTokenandSetCookie(newUser._id, res)
        console.log(userDoc)
        userDoc.save();
        return res.status(200).send({ message: "success", payLoad: userDoc })
    }
    catch (err) {
        console.log("err in signup", err);
        return res.status(400).send({ message: "internal server error", payLoad: null })
    }
}
// login user
export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const isUser = await User.findOne({ username });

        if (!isUser) {
            return res.send({ message: "Invalid user",payLoad:null });
        }

        const isPasswordValid = await bcrypt.compare(password, isUser.password);

        if (!isPasswordValid) {
            return res.send({ message: "Invalid password",payLoad:null });
        }
        generateTokenandSetCookie(isUser._id,res)
        return res.status(200).send({ message: "success", payLoad: isUser });

    } catch (err) {
        console.error("Error in login:", err);
        return res.send({ message: "An error occurred during login",payLoad:null });
    }
}


// userLogout
export const logout = (req, res) => {
    try {
        res.cookie("jwt","",{maxAge:0})
        res.status(200).json({message:"Successfully logged Out"})

    } catch (err) {
        console.error("Error in logout:", err);
        return res.status(500).send({ message: "An error occurred during logout" });
    }
}

