import { useState } from "react";
import Header from "../components/Header";
import Menu from "../components/Menu";
import FoodItem from "../components/FoodItem";
import About from "../components/About";


const Home = () =>{
     const [category,setCategory] = useState('All')
    return(
        <div>
               <Header/>
               <Menu category={category} setCategory={setCategory}/>
               <FoodItem category={category}/>
              
               <About/>
        </div>
    )
}
export default Home;