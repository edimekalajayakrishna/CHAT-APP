import React, { createContext,useContext,useState } from 'react'
export const AuthContextObj=createContext();
export const useAuthContext=()=>{
  return useContext(AuthContextObj);
}
function AuthContext({children}) {
    const  [authUser,setAuthUser]=useState(JSON.parse(localStorage.getItem('authUser'))||null);
    const [chatUsers,setChatUsers]=useState([]);
  return (
    <AuthContextObj.Provider value={{authUser,setAuthUser,chatUsers,setChatUsers}}>
        {children}
    </AuthContextObj.Provider>
  )
}

export default AuthContext