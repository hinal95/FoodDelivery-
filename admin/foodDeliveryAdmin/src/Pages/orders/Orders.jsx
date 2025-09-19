import React from 'react'
import './Orders.css';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { assets } from '../../../../../frontendProject/src/assets/assets';

const Orders = ({ url }) => {

  const [orders, setOrders] = useState([]);

  const fetchallorders = async () => {
    const response = await axios.get(url + "/api/order/list");
    setOrders(response.data.data);
    console.log(response.data.data);
  }
  
    // handle status change
  const handleStatus = async(orderId,newStatus)=>{
    const response = await axios.post(url+ "/api/order/status", {
      orderId,
      status: newStatus,
    })
    if(response.data.success){
      await fetchallorders();
    }
  }

  useEffect(() => {
    fetchallorders();
  }, [])

  return (
    <div className='order add'>
      <h3>Order-Page</h3>
      <div className='order-list'>
        {orders.map((order, index) => {
          return (
            <div key={index} className='order-item'>
              <img src={assets.parcel_icon}/>
              <div>
                <p className='order-item-food'>
                  {order.items.map((item, index) => {
                    if (index === order.items.length - 1) {
                      return item.name + " x " + item.quantity
                    }
                    else {
                      return item.name + " x " + item.quantity + " , "
                    }
                  })}
                </p>
                <p className='order-item-name'>{order.address.FirstName + ' ' + order.address.LastName}</p>
                <div className='order-item-address'>
                  <p>{order.address.Street}</p>
                  <p>{order.address.City + " , " + order.address.State + " , " + order.address.Country + " , " + order.address.ZipCode}</p>
                </div>
                <p className='order-item-phone'>{order.address.Phone}</p>
              </div>
              <p className='order-length'>Items: {order.items.length}</p>
              <p className='order-amount'>${order.amount}.00</p>
              <select onChange={(e)=>handleStatus(order._id,e.target.value)} value={order.status}>
                <option>Food Processing</option>
                <option>Out of Delivery</option>
                <option>Delivered</option>
              </select>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Orders