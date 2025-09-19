
import { useContext } from 'react'
import FoodItemDisplay from './FoodItemDisplay'
import { StoreContext } from '../StoreContext/StoreContext'


const FoodItem = ({category}) => {
  const {foodlist} = useContext(StoreContext)
 
  return (
    
    <div className='w-full px-10 py-6 mt-6 grid place-items-center'>
        <h2 className='text-3xl text-gray-800 font-bold'>Top Dishes Near You</h2>
        
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pt-12 w-full space-y-8 cursor-pointer
      items-center px-8 md:pl-16'>
            {foodlist.map((item,index)=>{
                if(category==='All' || category===item.category){
                return <FoodItemDisplay key={index} id={item._id} name={item.name} description={item.description}
                price={item.price}  image={item.image} />
                }
           })}
        </div>
        <hr className='border-b border-gray-500 mx-12 w-4/4 mt-5'></hr>
    </div>
  )
}

export default FoodItem