import React, { createContext, useContext, useEffect, useState } from 'react'
import {useAuthContext} from './AuthContext'
import io  from 'socket.io-client';

const SocketContextObj=createContext();

export const useSocketContext=()=>{
      return useContext(SocketContextObj)
}

function SocketContext({children}) { 
    const [socket,setSocket]=useState(null);
    const [onlineUsers,setOnlineUsers]=useState([]);
    const {authUser}=useAuthContext();
    useEffect(()=>{
        if(authUser){
            const socket=io("http://localhost:3900",{
                query:{
                    userId:authUser?._id
                }
            });
            setSocket(socket);

            // socket.on() is used to listen to the events can be used both on client and server
            socket.on("getOnlineUsers",(users)=>{
                  setOnlineUsers(users)
            })

            return ()=>socket.close();
        }else{
            if(socket){
                socket.close();
                setSocket(null);
            }
        }
    },[authUser]);
  return (
    <SocketContextObj.Provider value={{onlineUsers,socket}}>
        {children}
    </SocketContextObj.Provider>
  )
}

export default SocketContext;