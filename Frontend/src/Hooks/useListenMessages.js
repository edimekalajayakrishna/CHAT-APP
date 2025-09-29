import React, { useEffect } from 'react'
import { useSocketContext } from '../Context/SocketContext'
import useConversation from '../store/useConversation'
import notificationSound from '../assets/sound/notification.mp3'

function useListenMessages() {
    const {socket}=useSocketContext();
    const {messages,setMessages}=useConversation();
    useEffect(()=>{
    socket?.on("newMessage",(newMessage)=>{
        newMessage.shouldShake=true;
        // console.log("newMessage",newMessage)
        const sound=new Audio(notificationSound)
        sound.play().catch(()=>{console.log("audio failed to excute")})
        setMessages([...messages,newMessage]);
    })
    return ()=>socket?.off("newMessage")
    },[socket,messages])
}

export default useListenMessages