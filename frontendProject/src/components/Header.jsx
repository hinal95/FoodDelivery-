
import { assets } from "../assets/assets";

const Header = ()=>{
    return(
        <div className="w-full h-full md:h-full bg-gradient-to-r from-amber-400 to-amber-500 
          overflow-hidden py-8" >
       
        <div className="relative w-full">
           <img src={assets.header_img} alt="" className=" w-full h-64 md:h-80 my-20  lg:h-auto lg:max-w-11/12 lg:mx-14 " />
           <div className="absolute top-0  md:top-5 lg:bottom-12 lg:left-20 py-4 px-4 lg:px-11 md:space-y-2 lg:space-y-10">
           <h2 className=" text-white text-3xl md:text-5xl md:max-w-2/3 lg:text-7xl lg:max-w-3xl font-medium
           ">Order Your Favourite Food here.</h2>
           <p className="text-sm pt-3 md:text-lg md:max-w-3/4 lg:text-xl lg:max-w-3/4 text-neutral-100">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Itaque recusandae delectus consectetur voluptate nemo sunt vero ipsa, 
            ratione officia quidem dolore ex odit illo unde.</p>
            <button className="w-30 h-10 mt-5 md:h-10 lg:w-44 lg:h-14 bg-white rounded-4xl font-medium">join us</button>
           </div>
       </div>
    </div>
    )
}
export default Header;