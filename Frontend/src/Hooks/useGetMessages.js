import axios from 'axios'
import {toast} from 'react-hot-toast';
import React, { useEffect, useState } from 'react'
import useConversation from '../store/useConversation';

const useGetMessages=() =>{
   const [loading, setLoading]=useState(false);
   const {messages,setMessages,selectedConversation}=useConversation();
   useEffect(()=>{
    const getMessages=async()=>{
        setLoading(true)
        try{
            const res=await axios.get(`/api/message/${selectedConversation?._id}`)
            console.log(res.data);
            const {message,payLoad}=res.data;
            if(message==='success'){
            setMessages(payLoad);
            }else if(message=='failure'){
             setMessages([]);
            }
            else{
                throw new Error("error in getMessages");
            }

        }catch(err){
          console.log("error in getMessages",err.message)
          toast.error("cannot load the previous chat",err.message)
        }
        finally{
            setLoading(false)
        }
    }
    if(selectedConversation?._id) getMessages();
   },[selectedConversation?._id,setMessages])
   return {loading,messages};
}

export default useGetMessages