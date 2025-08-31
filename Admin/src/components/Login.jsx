import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';
import {backendurl} from '../App'


const Login = ({setToken}) => {

    const [email, setEmail] =useState('');
    const [password, setPassword] =useState('');

    const onSubmitHandler =async (e) =>{
       
        try {
             e.preventDefault();
             const response = await  axios.post( backendurl +"/imak/user/admin" , {email, password})
             if (response.data.success) {
                setToken(response.data.token)
             } else {
                toast.error(response.data.message)
             }
             
        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

  return (
    <div className='min-h-screen flex items-center justify-center w-full'>
        <div className="bg-white shadow-lg rounded-lg px-8 py-6 max-w-md">
            <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
            <form onSubmit={onSubmitHandler}>
                <div className="mb-3 min-72">
                    <p className="text-sm font-medium text-gray-600 mb-2">Email: </p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" required className="rounded-md w-full px-3 y-2 border border-gray-300 outline-none" placeholder='Your Email'/>
                </div>
                <div className="mb-3 min-72">
                    <p className="text-sm font-medium text-gray-600 mb-2">Password: </p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" required className="rounded-md w-full px-3 y-2 border border-gray-300 outline-none" placeholder='Your Password'/>
                </div>
                <button className="mt-2 w-full py-2 px-4 rounded-md text-white bg-black">Login</button>
            </form>
        </div>
    </div>
  )
}

export default Login
