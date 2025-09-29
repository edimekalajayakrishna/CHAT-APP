import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {toast} from 'react-hot-toast'
import axios from 'axios'

function Signup() {
  const navi=useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
 async function handleSignUp(userObj) {
  try{
    const newuser={
      fullName:userObj.fullName,
      username:userObj.username,
      password:userObj.password,
      ConfirmPassword:userObj.ConfirmPassword,
      gender:userObj.gender,
      profilePic:""
    }
    const res=await axios.post("/api/auth/signup",newuser,{
      headers:{
        'Content-Type': 'application/json'
      }
    });
    console.log(res.data);
    const {message,payLoad}=res.data;
    if(message=="success"){
      toast.success("signup successfull")
    navi('/login')
    }else{
      console.log("from signup",message)
      toast.error(message)
    }
  }
  catch(err){
    console.log("error in signup",err.message)
    toast.error(err.message);
  }
  }
  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
      <div className='w-full p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0'>
        <h1 className='text-3xl font-semibold text-center text-gray-300'>
          SignUp
          <span className='text-blue-500'> Chatty</span>
        </h1>
        <form onSubmit={handleSubmit(handleSignUp)}>

          {/*fullname  */}
          <div>
            <label className="label p-2">
              <span className='text-base text-gray-900 label-text'>fullName</span>
            </label>
            <input type="text" placeholder='Jhon Doe' {...register('fullName', { required: "fullname required" })} className='w-full input input-bordered h-11' name="fullName" id="fullName" />
            {
              errors.fullName?.type == 'required' && <p className='text-red-500'>{errors.fullName?.message}</p>
            }

          </div>


          {/* username */}
          <div>
            <label className="label p-2">
              <span className='text-base text-gray-900 label-text'>Username</span>
            </label>
            <input type="text" placeholder='enter username' {...register('username', { required: "username required" })} className='w-full input input-bordered h-11' name="username" id="username" />
            {
              errors.username?.type == 'required' && <p className='text-red-500'>{errors.username?.message}</p>
            }

          </div>

          {/* password */}

          <div>
            <label className="label p-2">
              <span className='text-base text-gray-900 label-text'>password</span>
            </label>
            <input type="password" placeholder='enter password'
              {...register('password',
                {
                  required: "password required",
                  minLength: {
                    value: 6,
                    message: "password must be atleast 6 characters"
                  }
                })} className='w-full input input-bordered h-11' name="password" id="password" />
            {
              errors.password?.type == 'required' && <p className='text-red-500'>{errors.password?.message}</p>
            }
            {

              errors.password?.type == 'minLength' && <p className='text-red-500'>{errors.password?.message}</p>
            }
          </div>

          {/* ConfirmPassword */}
          <div>
            <label className="label p-2">
              <span className='text-base text-gray-900 label-text'>Confirm Password</span>
            </label>
            <input type="password" placeholder='confirm password'
              {...register('ConfirmPassword',
                {
                  required: "ConfirmPassword required",
                  minLength: {
                    value: 6,
                    message: "ConfirmPassword must be atleast 6 characters"
                  }
                })} className='w-full input input-bordered h-11' name="ConfirmPassword" id="ConfirmPassword" />
            {
              errors.ConfirmPassword?.type == 'required' && <p className='text-red-500'>{errors.ConfirmPassword?.message}</p>
            }
            {

              errors.ConfirmPassword?.type == 'minLength' && <p className='text-red-500'>{errors.ConfirmPassword?.message}</p>
            }
          </div>

          {/* gender */}
          <div className="gender mt-1">
            <label className="text-base label-text text-gray-900">Gender</label>
          <div className="flex">
            <div className="form-control">
              <label className='label gap-2 cursor-pointer'>
                <span className='label-text'>Male</span>
                <input type="radio" className='radio border-slate-900' value='male'   {...register('gender',{required:"gender is required"})} />
              
              </label>
            </div>

            <div className="form-control">
              <label className='label gap-2 cursor-pointer'>
                <span className='label-text'>Female</span>
                <input type="radio" className='radio border-slate-900' value='female'   {...register('gender',{required:"gender is required"})} />
              </label>
            </div>
          </div>
          {
            errors.gender?.type=='required'&& <p className="text-red-9000">{errors.gender.message}</p>
          }
          </div>


          {/* already have an account */}
          <div className="link mt-2">
            <Link to='/login' className='text-sm text-gray-900 no-underline mt-2 inline-block'>
              Already have an account? <span className='text-blue-900'>Click here</span>
            </Link>
            {/* button to submit */}
          </div>
          <div className="button">
            <button className="btn btn-block btn-md mt-3">Submit</button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default Signup