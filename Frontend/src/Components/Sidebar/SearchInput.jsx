import React, { useState } from 'react'
import { FaSearch } from "react-icons/fa";
import {toast} from 'react-hot-toast'
import useConversation from '../../store/useConversation';
import  useGetMessages from '../../Hooks/useGetMessages';
import { useAuthContext } from '../../Context/AuthContext';
 {/* <IoSearchSharp /> */}

function SearchInput() {
  const [search,setSearch]=useState("");
  const {chatUsers}=useAuthContext();
  const {setSelectedConversation}=useConversation();
  function handleSearch(e) {
    console.log('serch value is',search)
    e.preventDefault();

    if (!search) return;
    
    if (search.length < 3) {
      toast.error("Search term must be at least 3 characters long");
      return;
    }
     console.log("messages from search",chatUsers);
    // Perform case-insensitive search in messages.
    const conversation = chatUsers?.find((c) => {
      console.log(c.fullName.toLowerCase().includes(search.toLowerCase()))
      c.fullName.toLowerCase().includes(search.toLowerCase())
    }
    );
    console.log("conversation from search",conversation)
    // If a conversation is found, set the selected conversation and clear the search.
    if (conversation) {
      setSelectedConversation(conversation);
      setSearch(""); // Reset the search field
    } else {
      // If no conversation is found, show a toast error.
      toast.error("No such user found");
    }
  }
  return (
    <form className='flex items-center gap-2' onSubmit={handleSearch}>
        <input type="text" placeholder='Seacrch..' className='input input-bordered rounded-full' value={search} onChange={(e)=>{setSearch(e.target.value)}} />
        <button type='submit' className='btn btn-cirlce bg-sky-500 text-white rounded-full border-0'>
            <FaSearch className='w-6 h-6 outline-none'/>
        </button>
    </form>
  )
}

export default SearchInput