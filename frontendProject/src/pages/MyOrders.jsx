import React, { useContext, useEffect, useState } from 'react'
import { StoreContext } from '../StoreContext/StoreContext'
import axios from 'axios';
import { assets } from '../assets/assets';


const MyOrders = () => {
    const {token,url} = useContext(StoreContext);
    let [data,setData] = useState([]);

    const fetchOrders = async()=>{
        const response = await axios.post(url+"/api/order/userOrders", {},{headers:{token}});
        setData(response.data.data)
        console.log(response.data.data)
    }

    useEffect(()=>{
        if(token){
            fetchOrders();
        }
    },[token])

  return (
    <div className='md:ml-12 m-4 mt-36'>
       <h2 className='font-bold text-2xl'>MyOrders</h2>
       <div className='pt-10 flex flex-col items-center gap-4 text-gray-500'>
        {data.map((order,index)=>{
            return(
                <div key={index} className='grid grid-cols-1 items-center md:grid-cols-6  gap-5 border border-orange-400 place-items-center max-w-3/2 p-1'>
                    <img src={assets.parcel_icon} className='h-14'/>
                    <p>{order.items.map((item,index)=>{
                        if(index === order.items.length-1){
                            return item.name+ " x " +item.quantity
                        }
                        else{
                            return item.name+ " x " +item.quantity+ " , "
                        }
                    })}</p>
                    <p>${order.amount}.00</p>
                    <p>Items: {order.items.length}</p>
                    <p><span className='text-orange-500'>&#x25cf; </span><b>{order.status}</b></p>
                    <button onClick={()=>fetchOrders} type='button' className='rounded-sm max-w-2/2 w-28 h-10 bg-orange-400 text-white cursor-pointer outline-0'>Track order</button>
                </div>
            )
        })}
       </div>
    </div>
  )
}

export default MyOrders