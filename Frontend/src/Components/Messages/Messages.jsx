import React, { useEffect } from 'react'
import Message from './Message'
import { useRef } from 'react'
import useGetMessages from '../../Hooks/useGetMessages'
import MessageSkeleton from '../Skeletons/MessageSkeleton'
import useListenMessages from '../../Hooks/useListenMessages.js'
function Messages() {
   useListenMessages()
  const {loading,messages}=useGetMessages();
  const lastMessageRef=useRef();
  useEffect(()=>{
    setTimeout(()=>{
      lastMessageRef.current?.scrollIntoView({
        behavior:"smooth"
      });
    },100)
    
  },[messages])
  console.log("message array: ",messages);
  return (
    <div className='px-4 flex-1 overflow-auto'>
       {
        !loading &&
         messages?.length>0 && <>
         {
             messages?.map((ele)=>
              (<div key={ele?._id} ref={lastMessageRef}>
              <Message message={ele} />
              </div>))
         }
         </>
       
      }
      {
        !loading && messages?.length===0&&
        <p className='text-center mt-4'>send a message to start conversation</p>
      }
      {
        loading &&[...Array(3)].map((_,idx)=><MessageSkeleton key={idx}/>)
      }
      
     

    </div>
  )
}

export default Messages