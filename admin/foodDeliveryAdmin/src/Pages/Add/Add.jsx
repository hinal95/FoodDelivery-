import React, { useState } from 'react'
import './Add.css'
import axios from 'axios'
import { toast } from 'react-toastify';

const Add = ({url}) => {
    
    const[image,setImage] = useState(false)
    const[data,setData] = useState({
        name:'',
        description:'',
        price:'',
        category:'salad'
    })

       const onChangeHandler = (event)=>{
        const name = event.target.name;
        const value = event.target.value;
        setData(data=>({...data,[name]:value}))
        }

     const onSubmitHandler = async(event) =>{
        event.preventDefault();
        const formData = new FormData();
        formData.append("name",data.name)
        formData.append("description",data.description)
        formData.append('price',Number(data.price))
        formData.append("category", data.category)
        formData.append('image',image)
        const response = await axios.post(`${url}/api/food/add`,formData)
        if(response.data.success){
            setData({
                name:'',
                description:'',
                price:'',
                category:'salad'
            })
           setImage(false)
           toast.success(response.data.message)
        }else{
           toast.error(response.data.error)
        }
     }
        
    return (
        <div className='add'>
            <form className='flex-col' onSubmit={onSubmitHandler}>
                <div className='upload-image flex-col'>
                    <p>Upload image</p>
                    <label htmlFor='image'><img id='image' 
                    src={image ? URL.createObjectURL(image) :'https://th.bing.com/th/id/OIP.UfBg2uqjlVOP7vKuYliKnAHaHa?w=205&h=205&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'} /></label>
                    <input type='file' id='image' onChange={(e)=>setImage(e.target.files[0])}/>
                </div>
                <div className='product-name flex-col'>
                    <label htmlFor="name">Product name</label>
                    <input type='text' id='name' name='name' placeholder='type here' onChange={onChangeHandler} value={data.name} />

                </div>
                <div className='product-desc flex-col'>
                    <p>Product description</p>
                    <textarea rows={6} name='description' onChange={onChangeHandler} value={data.description} />
                </div>
                <div className='product-price'>
                    <div className='price flex-col'>
                        <p>Product category</p>
                        <select name='category' onChange={onChangeHandler}>
                            <option value='salad'>salad</option>
                            <option value='rolls'>rolls</option>
                            <option value='ice cream'>ice cream</option>
                            <option value='sandwich'>sandwich</option>
                            <option value='cake'>cake</option>
                            <option value='pure veg'>pure veg</option>
                            <option value='pasta'>pasta</option>
                            <option value='noodels'>noodels</option>
                        </select>
                    </div>
                      <div className='price-val flex-col'>
                        <p>Product price</p>
                        <input type='number' name='price' placeholder='$20' onChange={onChangeHandler} value={data.price} />
                       </div>
                </div>
               
                    <button type='submit' className='btn' >Add</button>
                
            </form>
        </div>

    )
}

export default Add