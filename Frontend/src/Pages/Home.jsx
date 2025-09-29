import React from 'react'
import Sidebar from '../Components/Sidebar/Sidebar'
import MessageContainer from '../Components/Messages/MessageContainer'
import { useAuthContext } from '../Context/AuthContext';
function Home() {
  const {authUser}=useAuthContext();
  console.log("user login is:",authUser)
  return (
    <div className='flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0'>
			<Sidebar />
			<MessageContainer/>
		</div>
  )
}

export default Home