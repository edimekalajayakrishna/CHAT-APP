import React,{useState} from 'react'
import { BsSendFill } from "react-icons/bs";
import { useSendMessage } from '../../Hooks/UseSendMessage';
function MessageInput() {
  const [message,setMessage]=useState("");
  const  {loading,sendMessage}=useSendMessage();
  const handleMessage=async(e)=>{
   e.preventDefault();
   if(!message) return;
   console.log(message);
   await sendMessage(message);
   setMessage("");
  }
  return (
    <form onSubmit={handleMessage} className='px-4 my-3'>
     <div className='w-full relative'>
        <input placeholder='send a message' 
        value={message} 
        onChange={(e)=>setMessage(e.target.value)}
         type="text" 
         className='input input-bordered  border text-sm rounded-full w-full block  bg-gray-700 border-gray-600 text-white h-9' />

         <button type="submit"   className='absolute inset-y-0 end-0 flex items-center pe-3'>
         {
          loading
           ? 
           <div className="loading loading-spinner"></div>
           :
         <BsSendFill className='w-6 h-6 cursor-pointer'/>
}
         </button>
     </div>
    </form>
  )
}

export default MessageInput