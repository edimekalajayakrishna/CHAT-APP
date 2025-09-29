import User from "../Models/user.model.js";
const getUsersForSideBar=async(req,res)=>{
    try{
       const loggedInUser=req.user._id;
       const filteredUsers=await User.find({_id:{$ne:loggedInUser}}).select("-password")
      return res.status(200).json({message:"sucess",payLoad:filteredUsers})
    }
    catch(err){
        console.log("error in user-controller",err.message);
        return res.status(500).json({message:"internal error"});
    }
}
export default getUsersForSideBar;