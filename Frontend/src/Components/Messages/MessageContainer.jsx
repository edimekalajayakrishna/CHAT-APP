import React from 'react'
import Messages from './Messages'
import MessageInput from './MessageInput'
import { TiMessages } from "react-icons/ti";
import { useAuthContext } from '../../Context/AuthContext';
import useConversation from '../../store/useConversation';
function MessageCotainer() {
  const {selectedConversation,setSelectedConversation}=useConversation();
  return (
    <div className='md:w-[450px] flex flex-col'>
      {
        !selectedConversation?
        <NoChatSelecetd/> : <>
        <div className='bg-slate-500 px-4 py-2 mb-2 flex gap-2 items-center'>
              <img className='w-10 rounded' src={selectedConversation?.profilePic} alt="" />
              <span className='text-white font-bold'>{selectedConversation?.fullName}</span>
            </div>  
          <Messages/>
          <MessageInput/>
        </>
      }
     
    </div>
  )
}

export default MessageCotainer

const NoChatSelecetd=()=>{
  const {authUser}=useAuthContext();
  return(
    <div className="flex items-center justify-center w-full h-full">
      <div className="px-4 text-center sm:text-lg md:text-xl text-grau-200 font-semibold flex flex-col items-center gap-2">
        <p>Welcome {authUser?.username}</p>
        <p>Selecet a chat to start messaging</p>
        <TiMessages className='text-3xl md:text-6xl text-center'/>
      </div>
    </div>
  )
}