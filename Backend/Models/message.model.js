import mongoose from "mongoose";
const messageSchema=new mongoose.Schema({
   senderId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
   },
   receiverId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
   },
   message:{
    type:String,
    required:true
   }
//    mongoose will autimatically set createAt,updateAt
},{timestamps:true})
const messageModel=mongoose.model('message',messageSchema);
export default messageModel;