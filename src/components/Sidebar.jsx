import React, { useState } from 'react'
import logo from '../assets/logo.png';
import icon from '../assets/dish.png';
import { Link } from 'react-router-dom';
export default function Sidebar() {

    let [isopen, setIsOpen] = useState(false);

  return (
    <>
        <div className='bg-rose-50 block md:hidden' onClick={()=>{setIsOpen(true)}}>
            <i className="fa-solid fa-bars-staggered"></i>
        </div>
        <div className={`fixed inset-0 bg-black/50 md:hidden ${isopen?"block":"hidden"}`} onClick={()=>{setIsOpen(false)}}>

        </div>
        <div className={`bg-gray-50 fixed top-0 left-0 min-h-screen md:w-2/12 md:block ${isopen?"block w-5/12":"hidden"}`}>
            <div className='p-2'>
                <img src={logo} alt="logo-img" />
                <ul>
                    <li > <Link to="" className='flex items-center gap-2 bg-orange-400 text-white font-semibold py-3 px-6 rounded-2xl shadow-md shadow-orange-500 mb-3 hover:scale-105 duration-300'> <img src={icon} className='w-6' alt="icon-img" /> Meals</Link></li>
                    <li >  <Link to="" className='flex items-center gap-2  font-semibold py-3 px-6 rounded-2xl border-2 mb-3 hover:scale-105 duration-300'> <img src={icon} className='w-6' alt="icon-img" /> Ingradients</Link></li>
                    <li >  <Link to="" className='flex items-center gap-2  font-semibold py-3 px-6 rounded-2xl border-2 mb-3 hover:scale-105 duration-300'> <img src={icon} className='w-6' alt="icon-img" /> Area</Link></li>
                 
                </ul>
            </div>
        </div>  
    </>
  )
}
