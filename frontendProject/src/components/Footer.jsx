import React from 'react'
import { assets } from '../assets/assets'
import { RiArrowDropUpLine } from "react-icons/ri";


const Footer = () => {
    const scrollToTop =()=>{
        window.scrollTo({
            top:0,
            behavior:'smooth'
        })
    }
  return (
    <div className='mt-20 bg-gray-700 h-full w-full py-4' id='Contact'>
        <div className='pl-20 pt-10 '>
            <img src={assets.logo} alt="" />
        </div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pl-14 md:pl-20  pt-6'>
            <div className='space-y-3'>
                <h2 className='text-lg text-white font-medium'>Eternal</h2>
                <h3 className='text-gray-400 text-base hover:text-white'>Zomato</h3>
                <h3 className='text-gray-400 text-base hover:text-white'>Blinkit</h3>
                <h3 className='text-gray-400 text-base hover:text-white'>District</h3>
                <h3 className='text-gray-400 text-base hover:text-white'>Feeding India</h3>
            </div>
            <div className='space-y-3'>
                <h2 className='text-lg text-white font-medium'>For Restaurants</h2>
                <h3 className='text-gray-400 text-base hover:text-white'>Partner With Us</h3>
                <h3 className='text-gray-400 text-base hover:text-white'>Apps For You</h3>
            </div>
            <div className='space-y-3'>
                <h2 className='text-lg text-white font-medium'>Learn More</h2>
                <h3 className='text-gray-400 text-base hover:text-white'>Privacy</h3>
                <h3 className='text-gray-400 text-base hover:text-white'>Security</h3>
                <h3 className='text-gray-400 text-base hover:text-white'>Terms of Service</h3>
                <h3 className='text-gray-400 text-base hover:text-white'>Help & Support</h3>
            </div>
            <div className='space-y-3'>
                <h2 className='text-lg text-white font-medium'>Social Links</h2>
                <div className='flex  items-center gap-2'>
                   <img src={assets.facebook_icon} className='h-8'/>
                   <img src={assets.linkedin_icon} alt="" className='h-8' />
                   <img src={assets.twitter_icon} alt="" className='h-8' />
                </div>
                <img src={assets.play_store} alt="" className='h-14' />
                <img src={assets.app_store} alt="" className='h-14' />
            </div>
        </div>
        <hr className='mt-10 border border-gray-500 md:w-3/4   md:mx-36'></hr>
        <div className='text-xs text-gray-400 px-3 md:px-36 mt-3'>
            <p>By continuing past this page, you agree to our Terms of Service, Cookie Policy, 
            Privacy Policy and Content Policies. All trademarks are properties of their respective owners</p>
            <div className='flex justify-between items-center'>
                 <div>2008-2025 © Zomato™ Ltd. All rights reserved.</div>
              <button onClick={scrollToTop} 
             className="w-16 h-16 flex items-center justify-center bg-orange-500 rounded-full">
             <RiArrowDropUpLine className='text-5xl text-white'/>
            </button>
            </div>
     </div>
       
</div>
  )
}

export default Footer