
import {Routes, Route} from 'react-router-dom'
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Order from './pages/Order';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { useState } from 'react';
import Login from './components/Login';
import Verify from './pages/Verify';
import MyOrders from './pages/MyOrders';


const App = () =>{
   const [ShowLogin,setShowLogin] = useState(false)
  return(
  <div>
    {ShowLogin ? <Login setShowLogin={setShowLogin} /> :<></>}
    <div className="w-full overflow-hidden">
     <Navbar setShowLogin={setShowLogin}/>
     <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/order" element={<Order/>}/>
        <Route path='/verify' element={<Verify/>}/>
        <Route path='/myorders' element={<MyOrders/>}/>
      </Routes>
   
      <Footer/>
    </div>
  </div>
  )
}
export default App;