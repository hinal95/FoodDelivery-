import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { StoreContext } from '../StoreContext/StoreContext';
import axios from 'axios'

const Login = ({setShowLogin}) => {
    const {url,setToken} = useContext(StoreContext)
    const[currState,setCurrState] = useState('Login');
    const [data,setData] = useState({
      name:'',
      email:'',
      password:''
    })

    const onChangeHandler = (event)=>{
      const name = event.target.name;
      const value = event.target.value;
      setData((data)=>({...data,[name]:value}))
    }

    const onLogin = async(event)=>{
      event.preventDefault()
      let newUrl = url;
      if(currState==='Login'){
        newUrl += '/api/user/login'
      }
      else{
        newUrl += '/api/user/register'
      }

      const response = await axios.post(newUrl,data);

      if(response.data.success){
        setToken(response.data.token)
        localStorage.setItem("token",response.data.token)
        setShowLogin(false)
      }
      else{
        alert(response.data.message)
      }
    }

  return (
    <div className={`bg-black right-0 top-0 bottom-0 opacity-90 transition-all overflow-hidden 
    z-10 ${setShowLogin ? 'fixed w-full':'w-0 h-0'}`}>
   
     <form onSubmit={onLogin} className='absolute opacity-100 bg-white place-self-center-safe px-4 py-3 mt-32 rounded-2xl 
     lg:max-w-2/4 flex flex-col lg:h-auto lg:w-auto md:w-3/4  md:max-w-2/2  space-y-4'>
        <div className='flex items-center justify-between '>
           <h2 className='lg:text-xl md:text-3xl font-bold'>{currState}</h2>
           <img src={assets.cross_icon} alt="" onClick={()=>setShowLogin(false)} className='h-4'/> 
        </div>
        <div className='flex flex-col space-y-1.5 mt-3 '>
            {currState==='Login' ? <></> :<><label htmlFor="name" className='text-xl font-bold'>Your Name</label>
            <input type="text" id='name' name='name' onChange={onChangeHandler} value={data.name} placeholder='your name' required 
            className='p-2 w-3/4 border-gray-300 border text-sm font-bold'/></> }
          
          <label htmlFor='email' className='font-bold text-xl'>Your Email</label>
          <input type='email' id='email' name='email' onChange={onChangeHandler} value={data.email} placeholder='your email address' required
          className='p-2 w-3/4 border-gray-300 border text-sm font-bold'></input>
          <label htmlFor='password' className='text-xl font-bold'>Your Password</label>
          <input type='password' id='password' name='password' onChange={onChangeHandler} value={data.password} required
          className='p-2 w-3/4 border-gray-300 border text-sm font-bold'></input>
        </div>
        <button type='submit' className='text-white text-lg font-medium p-2 w-auto mt-3 bg-red-500 rounded'>{currState==='Sign Up'? 'Create Account': 'Login'}</button>
        <div className='flex gap-5 place-self-center-safe font-medium'>
            <input type="checkbox" required/>
            <p className='text-lg font-medium max-w-2/2'>By continuing, I agree to the terms of use & privacy policy</p>

        </div>
         <div className='flex justify-center gap-2 mt-2 text-gray-500 font-medium items-center cursor-pointer '>
        {currState==='Login' ?
       <><p className='text-lg font-medium'>Create a new Account?</p><span onClick={()=>setCurrState('Sign Up')}
       className='text-base font-bold underline text-red-500'>Click here</span></>
        : <><p className='text-lg'>Already Have an Account?</p><span onClick={()=>setCurrState('Login')}
        className='text-base font-bold underline text-red-500'>Login here</span></>
        }</div>
     </form>
 </div>

  )
}

export default Login