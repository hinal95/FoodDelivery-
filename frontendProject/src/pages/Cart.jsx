import React, { useContext } from 'react'
import { StoreContext } from '../StoreContext/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { CartItem, foodlist, removeFromCart,totalCartAmount,url } = useContext(StoreContext)
  const navigate = useNavigate()
  return (
    <div className='mt-32 px-8 mx-4 my-3 '>
      <div className=''>
        <div className='grid grid-cols-6  text-gray-400 font-medium'>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
          
        </div>
        <hr className='mt-2 border-gray-500'></hr>
        <div className=''>
          {foodlist.map((item, index) => {
            if(CartItem[item._id] > 0) {
              return (
                <div key={index} className='space-y-3'>
                <div className=' grid grid-cols-6 gap-3 my-2'>
                  <img src={`${url}/images/${item.image}`} alt="" className='w-14 ' />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{CartItem[item._id]}</p>
                  <p>${item.price * CartItem[item._id]}</p>
                  <p className='cursor-pointer' onClick={()=>removeFromCart(item._id)}>x</p>
                  
                </div>
                <hr className='border-gray-300'></hr>
              </div>
              )
            }

          })}
        </div>
      </div>
      {/* ------------- */}
      <div className='flex flex-col md::justify-between lg:flex-row place-items-center w-full lg:gap-56 md:gap-16 gap-20'>
        <div className='w-full lg:max-w-1/2 max-w-3/4 mt-10'>
          <h2 className='text-lg font-bold'>Cart Totals</h2>
          <div className='space-y-3 mt-3 flex-1'>
            <div className='flex justify-between items-center md:text-base md:font-medium lg:text-xs lg:font-medium text-gray-500'>
              <p >SubTotal</p>
              <p>${totalCartAmount()}</p>
            </div>
            <hr className='border-gray-300'/>
            <div className='flex justify-between items-center md:text-base md:font-medium lg:text-xs lg:font-medium text-gray-500'>
              <p>Delivery Fee</p>
              <p>${totalCartAmount()===0?0:2}</p>
            </div>
            <hr className='border-gray-300'></hr>
            <div className='flex justify-between md:text-base md:font-medium items-center lg:text-xs lg:font-medium text-gray-500'>
              <p>Total</p>
              <p>${totalCartAmount()===0?0:totalCartAmount()+2}</p>
            </div>
            <hr className='border-gray-300'/>
          </div>
          <button className='bg-orange-500 mt-4 h-12 max-w-2/2 md:text-base lg:text-sm w-48 text-white rounded'
          onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>
       
          <div className=' space-y-2'>
            <p className='text-gray-500 md:text-lg font-medium lg:text-sm'>If you have promo code,Enter it here</p>
            <div className='flex items-center'>
              <input type="text" className='bg-gray-300 w-56 md:w-xl lg:w-72 h-16 lg:h-10 rounded-l-sm p-2 text-xs' placeholder='enter your coupon code' />
              <button className='bg-black text-white h-16 text-sm w-24 lg:h-10 rounded-r-sm'>Sumbit</button>
            </div>
          </div>
        </div>
     
    </div>
//  {/* </div> */}
  )
}

export default Cart;