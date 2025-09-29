import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import Conversation from './Conversation'
import axios from 'axios'
import {getRandomEmoji} from '../../Utils/GetEmoji.js'
import { useAuthContext } from '../../Context/AuthContext.jsx';

function Conversations() {
  const {chatUsers,setChatUsers}=useAuthContext();
  async function getConversations(){
    try{
      const res=await axios.get("/api/users/")
      console.log(res.data);
      if(res.status==200){
        setChatUsers(res.data.payLoad)
      }
    }
    catch(err){
      toast.error("error getting users");
      console.log("error occurred while getting conversations")

    }
  }
  console.log("chat user",chatUsers);
  useEffect(()=>{
    getConversations();
  },[]);
  return (
    <div className='flex flex-col overflow-auto'>
      {
        chatUsers!=null && 
        chatUsers.map((ele,idx)=> <Conversation key={idx} conversation={ele} emoji={getRandomEmoji()} lastIdx={idx===chatUsers.length-1} />)
      }
    </div>
  )
}

export default Conversations