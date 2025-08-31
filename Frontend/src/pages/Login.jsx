import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../contexts/ShopContext';
import axios from 'axios'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { backendurl } from '../App';

  const Login = () => {
    const [currentState, setCurrentState] = useState('Login');
    const {token, setToken} = useContext(ShopContext)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate();

    

  const submitHandler =async (event) => {
    event.preventDefault();

    try {
      
      if (currentState === 'Sign Up') {
        const {data} =  await axios.post( backendurl + "/imak/user/register", {name, email, password})
        if (data.success) {
          setToken(data.token)
          localStorage.setItem('token', data.token)
          console.log(data);
          
        }else{
          toast.error(data.message)
        }
        
      } else {
        const response =  await axios.post(backendurl + "/imak/user/login", {email, password})
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        }else{
          toast.error(response.data.message)
        }
      }



    } catch (error) {
      console.log(error);
      toast.error(error.message);
      
    }

  }
   useEffect(() => {
    if (token) {
      navigate('/');
    }
   },[token])

  return (
    <div>
      <form onSubmit={submitHandler}  className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className="inline-flex items-center gap-2 mb-2 mt-2">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-400" />
      </div>
      {currentState === 'Login' ? '' : <input onChange={(e) => setName(e.target.value)} value={name} type="text" className="w-full px-3 py-2 border  border-gray-800" placeholder='Name' required/>}
      <input onChange={(e) => setEmail(e.target.value)} type="email" value={email} className="w-full px-3 py-2 border border-gray-500" placeholder='Email' required/>
      <input onChange={(e) => setPassword(e.target.value)} type="password" value={password} className="w-full px-3 py-2 border border-gray-500" placeholder='Password' required/>
      <div className="w-full flex justify-between text-sm mt-[8px]">
        <p className="cursor-pointer">Forgot password?</p>
        {
          currentState === 'Login'
           ? <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p>
           : <p onClick={() => setCurrentState('Login')} className='cursor-pointer'>Login</p>

        }
      </div>
      <button  className="bg-black text-white font-light px-8 py-2 mt-4">{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
      
    </form>
    {
      currentState && 

    <button type='submit' className='border flex  border-gray-500 items-center  '> Submit</button>
  }
    </div>
    
  )
}

export default Login
