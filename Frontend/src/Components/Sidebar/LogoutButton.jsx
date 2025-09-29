import React from 'react'
import { CiLogout } from "react-icons/ci";
import {toast} from 'react-hot-toast'
import axios from 'axios';
import { useAuthContext } from '../../Context/AuthContext';
import useConversation from '../../store/useConversation';

function LogoutButton() {
  const {setSelectedConversation,setMessages}=useConversation();
  const {setAuthUser}=useAuthContext();
  async function handleLogOut(){
     try{
      const res=await axios.post("/api/auth/logout");
      console.log(res);
      if(res.status==200){
        toast.success(res.data.message);
        setAuthUser(null);
        setSelectedConversation(null);
        setMessages(null);
        localStorage.removeItem("authUser");
      }else{
        throw new Error(res?.error);
      }

     }catch(err){
      console.log("error occured while logging out");
      toast.error("error occurred");
     }
  }
  return (
    <div className='mt-auto text-start'>
        <CiLogout onClick={handleLogOut} className='w-6 h-6 text-white cursor-pointer' />
    </div>
  )
}

export default LogoutButton