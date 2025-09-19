import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { StoreContext } from '../StoreContext/StoreContext'


const FoodItemDisplay = ({id,name,image,price,description}) => {
    
    const {CartItem,addToCart,removeFromCart,url} = useContext(StoreContext)
  
 return (
    <div className='shadow-gray-300 shadow w-60 h-80 rounded-t-xl '>
       
        <div className='relative'>
            <img src={ `${url}/images/${image}`} className='rounded-t-xl'/>
             
            {!CartItem[id] ? 
            <img src={assets.add_icon_white} className='h-8 absolute bottom-2 right-2' onClick={()=>addToCart(id)}></img>
            : <div className='flex items-center gap-2 absolute bottom-3 right-3 bg-white h-8 rounded-full p-1 '>
                <img src={assets.remove_icon_red} alt="" onClick={()=>removeFromCart(id)} className='h-6' />
                <p>{CartItem[id]}</p>
                <img src={assets.add_icon_green} alt="" onClick={()=>addToCart(id)} className='h-6' />
            </div>  
                
            }
        </div>
        <div className='flex justify-between px-3 py-3'>
            <h3 className='font-medium text-gray-600'>{name}</h3>
            <img src={assets.rating_starts} alt="rating" className='h-3' />
        </div>
        <p className='max-w-80 px-3 text-sm font-medium text-gray-600'>{description}</p>
        <p className='px-3 py-2 font-bold text-orange-500'>${price}</p>
    </div>
  )
}

export default FoodItemDisplay