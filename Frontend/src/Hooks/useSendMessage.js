import { useState } from "react";
import {toast} from 'react-hot-toast'
import axios from 'axios'
import useConversation from "../store/useConversation"

export const useSendMessage=()=>{
    const [loading,setLoading]=useState(false);
    const {messages,setMessages,selectedConversation,setSelectedConversation}=useConversation();
    const sendMessage=async (message)=>{
        console.log("hey mnan",message);
        console.log("selecetd user is",selectedConversation);
        setLoading(true)
        try{
            const res=await axios.post(`/api/message/send/${selectedConversation?._id}`,{message},{
                headers:{'Content-Type': 'application/json'}
            });
            console.log(res.data);
            const {response,payLoad}=res.data;
            if(response){
                setMessages([...messages,payLoad]);
            }else{
                throw new Error("error while from res message")
            }
        }catch(err){
            console.log("error from useconversation",err.message)
           toast.error("error while sending the message")
        }
        finally{
            setLoading(false)
        }
    }

    return {sendMessage,loading};
}