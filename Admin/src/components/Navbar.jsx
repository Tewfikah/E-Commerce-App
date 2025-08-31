import React from 'react'
import {assets} from '../assets/assets'

const Navbar = ({setToken}) => {
  return (
    <div className='flex items-center py-2 px-[4%] justify-between'>
        <img className='w-16' src={assets.logo} alt="" />
        <button onClick={() => setToken('')} className='bg-gray-700 text-white px-5 py-2 sm:px-7 rounded-full text-xs sm:text-sm hover:bg-gray-300 hover:transition-all duration-300 hover:text-black'>Logout</button>
    </div>
  )
}

export default Navbar
