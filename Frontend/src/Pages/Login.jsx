import React from 'react'
import {Link} from 'react-router-dom'
import {useForm} from 'react-hook-form'
import {toast} from 'react-hot-toast'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../Context/AuthContext';
function Login() {
  const {setAuthUser}=useAuthContext();
  const {register,handleSubmit,formState:{errors},reset}=useForm();
  const navi=useNavigate();
  async function handleLogin(userObj){
    console.log(userObj)
    try{
    const res=await axios.post("/api/auth/login",userObj,{
    headers: {
      'Content-Type': 'application/json'
    }
     } );
    console.log(res.data);
    const {message,payLoad}=res.data;
    if(message=="success"){
    toast.success("login successfull")
    setAuthUser(payLoad);
    localStorage.setItem('authUser',JSON.stringify(payLoad));

    navi('/')
    }
    else{
      console.log(message)
      toast.error(message)
    }

    }catch(err){
      console.log("error while login",err.message)
    }
    
  }
  // console.log("errors are",errors)
  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
    <div className='w-full p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0'>
      <h1 className='text-3xl font-semibold text-center text-gray-300'>
        Login
        <span className='text-blue-500'> Chatty</span>
      </h1>
         <form onSubmit={handleSubmit(handleLogin)}>
          <div>
            <label className="label p-2">
            <span className='text-base text-gray-900 label-text'>Username</span>
            </label>
            <input type="text" placeholder='enter username' {...register('username',{required:"username required"})} className='w-full input input-bordered h-11' name="username" id="username" />
            {
                errors.username?.type=='required' && <p className='text-red-500'>{errors.username?.message}</p>
              }
          
          </div>
          <div>
            <label className="label p-2">
            <span className='text-base text-gray-900 label-text'>password</span>
            </label>
            <input type="password" placeholder='enter password'
             {...register('password',
              {required:"password required",
        minLength:{
              value:6,
              message:"password must be atleast 6 characters"}})} className='w-full input input-bordered h-11' name="password" id="password" />
              {
                errors.password?.type=='required' && <p className='text-red-500'>{errors.password?.message}</p>
              }
              {
              
                  errors.password?.type=='minLength' && <p className='text-red-500'>{errors.password?.message}</p>
              }
          </div>
          <div className="link mt-3">
          <Link to='/signup' className='text-sm text-gray-900 no-underline mt-2 inline-block'>
						Don't have an account? <span className='text-blue-900'>Click here</span>
					</Link>
    
          </div>
           <div className="button">
           <button className="btn btn-block btn-md mt-3">Submit</button>
           </div>
        
         </form>
      </div>
    </div>
  )
}

export default Login