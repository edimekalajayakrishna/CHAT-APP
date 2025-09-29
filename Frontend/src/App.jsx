import React from 'react'
import { Navigate } from 'react-router-dom'
import Home from './Pages/Home'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import { Toaster } from 'react-hot-toast';
import {Routes,Route} from 'react-router-dom'
import { useAuthContext } from './Context/AuthContext'

function App() {
  const {authUser}=useAuthContext();

  return (
    <div className='p-4 h-screen flex items-center justify-center'>
    {/* <Navbar/> */}
    <Routes>
      <Route path='/' element={authUser?<Home/>:<Navigate to="/login"/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
     </Routes>
     <Toaster/>

    </div>
  )
}

export default App
