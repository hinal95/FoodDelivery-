import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { CiSearch } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { FaBars } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { StoreContext } from '../StoreContext/StoreContext';

const Navbar = ({setShowLogin}) => {
    const [showMobileMenu, setShowMobileMenu] = useState(false)
    const [open,setOpen] = useState(false)
    const {totalCartAmount,token,setToken} = useContext(StoreContext);
    const navigate = useNavigate();
    useEffect(()=>{
        if(showMobileMenu){
            document.body.style.overflow = 'hidden'
        }else{
            document.body.style.overflow = 'auto'
        }
        return ()=>{
            document.body.style.overflow = 'auto'
        }
    },[showMobileMenu])

    const logOut = ()=>{
        localStorage.removeItem("token");
        setToken('');
        nevigate('/');
    }
    return (
        <div className='z-10 absolute flex justify-between items-center w-full px-4 md:px-12 py-10'>
            <div>
               <Link to='/'><img src={assets.logo} alt="logo" className='h-6 md:h-8'/></Link> 
            </div>
            <div className='hidden lg:flex lg:text-lg lg:font-medium '>
                <ul className='flex justify-between gap-12'>
                    <Link to='/' className='text-amber-700 hover:text-gray-500'>Home</Link>
                    <a href='#Menu' className='text-orange-600 hover:text-gray-500'>Menu</a>
                    <a href='#About' className='text-orange-600 hover:text-gray-500'>About</a>
                    <a href='#Contact' className='text-orange-600 hover:text-gray-500'>Contact</a>
                </ul>
            </div>
            <div className='flex gap-3 items-center pl-8 md:items-center md:gap-6 lg:justify-around lg:items-center lg:gap-5'>
                <CiSearch className='lg:w-9 lg:h-7 md:w-10 md:h-10 h-7 w-8 text-gray-700 font-bold ' />
                <div className='flex'>
                   <Link to='/cart'> <IoCartOutline className='lg:w-9 lg:h-7 md:w-10 md:h-10 h-7 w-8 text-gray-700' /></Link>
                    <div className={totalCartAmount()===0 ? "" :"w-2 h-2  bg-red-500 rounded-full"}></div>
                </div>
                {!token ? <button onClick={()=>setShowLogin(true)} 
                className='lg:w-20 lg:h-10 md:w-24 md:h-12 h-9 w-16 rounded text-white bg-orange-600 hover:bg-orange-500'>Sign in</button>
                : <div className='relative inline-block'>
                        <img src={assets.profile_icon} className='border-2 border-gray-600 p-0.5 rounded-full w-8 h-8'
                        onClick={()=>setOpen(!open)}/>
                        <ul className={`absolute right-0 -left-20 px-8 py-6 space-y-4 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg transition-all duration-200 
                        ${open ? 'block' : 'hidden'}`}>
                            <li className='hover:text-orange-500' onClick={()=>navigate('/myorders')}>
                                <img src={assets.bag_icon} alt="" className='h-5'/>
                                <p className='font-medium underline'>orders</p>
                            </li>
                            <li className='hover:text-orange-500'>
                                <img src={assets.logout_icon} alt="" className='h-5' />
                                <p className='font-medium underline' onClick={logOut}>log Out</p>
                            </li>
                        </ul>
                  </div>}
                
            </div>
            {/* ---------mobile-menu------------------------------- */}

                <div className={`lg:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'} justify-between right-0 
                   top-0 bottom-0 bg-black opacity-85 overflow-hidden transition-all`}>

                       <div onClick={() => { setShowMobileMenu(false) }}
                        className='flex justify-end py-3 px-3'><RxCross2 className='text-white w-10 h-10' /></div>
                    <ul className='flex flex-col items-center text-3xl text-white gap-3 underline py-36'>
                        <a onClick={()=>{setShowMobileMenu(false)}} href='/' className='inline-block'>Home</a>
                        <a onClick={()=>{setShowMobileMenu(false)}} href="#Menu" className='inline-block'>Menu</a>
                        <a onClick={()=>{setShowMobileMenu(false)}} href="#About" className='inline-block'>About</a>
                        <a onClick={()=>{setShowMobileMenu(false)}} href="#Contact" className='inline-block'>Contact</a>
                    </ul>
                </div>
            
            <div onClick={() => { setShowMobileMenu(true) }}
                className='text-black lg:hidden'><FaBars className='w-12 h-7' /></div>

                

        </div>
    )
}

export default Navbar