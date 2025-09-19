import React, { useContext, useEffect, useState } from 'react'
import { StoreContext } from '../StoreContext/StoreContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Order = () => {
  const {totalCartAmount,token,foodlist,CartItem,url} = useContext(StoreContext);
  const navigate = useNavigate();

  let [data,setData] = useState({
    FirstName:"",
    LastName:"",
    Email:"",
    Street:"",
    City:"",
    State:"",
    ZipCode:"",
    Country:"",
    Phone:""
  })

  const onChangeHandler=(event)=>{
   const name = event.target.name
   const value = event.target.value
   setData(data=>({...data,[name]:value}))
  }
 
  const placeOrder =async(event)=>{
    event.preventDefault();
    let orderItems = [];
    foodlist.map((item)=>{
      if(CartItem[item._id]>0){
        let itemInfo = item;
        itemInfo["quantity"] = CartItem[item._id]
        orderItems.push(itemInfo)
      }
    })
    
    let orderData = {
      userId: localStorage.getItem("userId"),
      address:data,
      items:orderItems,
      amount:totalCartAmount()+2,
    }
    let response = await axios.post(url+"/api/order/place", orderData,{headers:{token}})
    if(response.data.success){
      const {session_url}  = response.data;
      window.location.replace(session_url)
    
    }
    else{
      alert("error" )
    }
      console.log("response.data =", response.data);
  }

  useEffect(()=>{
    if(!token){
      navigate('/cart');
    }
    else if(totalCartAmount() === 0){
      navigate('/cart')
    }
  },[token])
  
  return (
    <form onSubmit={placeOrder} className='flex flex-col gap-y-9 lg:flex-row lg:justify-between items-center mt-36 w-full px-20 py-6'>
      <div className='flex flex-col gap-4 border-gray-500 text-gray-500'>
        <div className='flex w-full max-w-3/4 space-x-4'>
          <input required type="text" placeholder='First Name' name='FirstName' onChange={onChangeHandler} value={data.FirstName} className=' border  outline-amber-500 w-auto p-1' />
          <input required type="text" placeholder='Last Name' name='LastName' onChange={onChangeHandler} value={data.LastName} className='border outline-amber-500 w-auto p-1' />
        </div>
        <input required type="email" placeholder='Your email address' name='Email' onChange={onChangeHandler} value={data.Email} className='border p-1 w-auto outline-amber-500' />
        <input required type='text' placeholder='Street' name='Street' onChange={onChangeHandler} value={data.Street} className='border p-1 w-auto outline-amber-500' ></input>
        <div className='flex w-full max-w-3/4 space-x-4'>
          <input required type="text" placeholder='City' name='City' onChange={onChangeHandler} value={data.City} className='border outline-amber-500 w-auto p-1'/>
          <input required type="text" placeholder='State' name='State' onChange={onChangeHandler} value={data.State} className='border outline-amber-500 w-auto p-1' />
        </div>
        <div className='flex w-full max-w-3/4 space-x-4'>
          <input required type="text" placeholder='Zip Code' name='ZipCode' onChange={onChangeHandler} value={data.ZipCode} className='border outline-amber-500 w-auto p-1' />
          <input required type="text" placeholder='Country' name='Country' onChange={onChangeHandler} value={data.Country} className='border outline-amber-500 w-auto p-1' />
        </div>
        <input required type='number' placeholder='mobile number' name='Phone' onChange={onChangeHandler} value={data.Phone} className='border p-1 w-auto outline-amber-500' />
      </div>
      <div className='flex flex-col gap-2 w-full max-w-2/4'>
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
          <button type='submit' className='bg-orange-500 mt-4 h-12 max-w-3/2  w-48 text-white rounded'
        >PROCEED TO PAYMENT</button>
      </div>
    </form>
  )
}

export default Order;