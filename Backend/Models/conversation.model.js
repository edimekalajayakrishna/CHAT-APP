import mongoose from "mongoose";
const conversationSchema=new mongoose.Schema({
 participants:[
   {
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
   }
],
   messages:[
    {
   type:mongoose.Schema.Types.ObjectId,
   ref:"message",
   default:[]
   },
]
//    mongoose will autimatically set createAt,updateAt
},{timestamps:true})
const conversationModel=mongoose.model('conversation',conversationSchema);
export default conversationModel;