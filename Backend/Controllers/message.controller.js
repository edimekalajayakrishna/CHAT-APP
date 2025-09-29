import mongoose from 'mongoose';
import conversationModel from '../Models/conversation.model.js'
import messageModel from '../Models/message.model.js';
import { getReceiverSocketId, io } from '../socket/socket.js';
export const sendMessage=async(req,res)=>{
  try{
      const {message}=req.body;
      console.log("message is",message)
      let {id:receiverId}=req.params;
      console.log("receiver Id is",typeof(receiverId))
      let senderId=req.user._id;
      console.log("sender id is",typeof(senderId))
      const senderObjectId = new mongoose.Types.ObjectId(senderId);
const receiverObjectId = new mongoose.Types.ObjectId(receiverId);


      let conversation=await conversationModel.findOne({
        participants:{$all:[senderObjectId,receiverObjectId]},
      })
      if(!conversation){
        conversation=await conversationModel.create({
            participants:[senderObjectId,receiverObjectId]
        })
      }
      const newMessage=new messageModel({
        senderId:senderObjectId,
        receiverId:receiverObjectId,
        message,
      })
    //   await newMessage.save();
      if(newMessage){
        conversation?.messages.push(newMessage._id);
        // await conversation.save();
      }
      // this will run in parallel
      await Promise.all([newMessage.save(),conversation.save()])
      
      // socket.io functionality 
      const receiverSocketId=getReceiverSocketId(receiverId);
      if(receiverSocketId){
        // io.to(socekt.id).emit() used to send events to specific clients
        io.to(receiverSocketId).emit("newMessage",newMessage);
        console.log("newmessage",newMessage)
      }

      
      return res.json({response:true,payLoad:newMessage});
  }
  catch(err){
    console.log("Error in sendmessage",err.message)
    res.json({response:"internal server error"})
  }
}

export const getMessage=async(req,res)=>{
    try{
       const {id:userToChat}=req.params;
       const  senderId=req.user._id;
    //    converting the id's to model defined types
       const userToChatObjectId=new mongoose.Types.ObjectId(userToChat);
       const senderObjectId=new mongoose.Types.ObjectId(senderId);

    //    sends the data of the objects containing the respective _ids
       const conversation=await conversationModel.findOne({
        participants:{$all:[senderObjectId,userToChatObjectId]}
       }).populate('messages') //not references but the original obj's
      
       if(!conversation) return res.json({message:"failure",payLoad:[]})

      return res.json({message:"success",payLoad:conversation.messages})
    }
    catch(err){
        console.log("Error in sendmessage",err.message);
        return res.json({message:"internal server error"})
    }
}