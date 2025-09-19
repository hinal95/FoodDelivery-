import { assets } from "../assets/assets";
import { menu_list } from "../assets/assets";
const Menu = ({category,setCategory})=>{
    return(
        <div className="mt-16"  id="Menu">
            <div className=" items-center px-10 space-y-4">
                <h2 className="text-2xl font-medium text-gray-900">Explore Our menu</h2>
                <p className="max-w-3/2 lg:max-w-2/3 text-gray-500">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Explicabo nesciunt tempore tempora dolorum, officiis cupiditate 
                    veritatis facilis pariatur labore expedita veniam dignissimos </p>
            </div>
          <div className="flex justify-center items-center overflow-scroll gap-6 overflow-x-scroll 
          overflow-y-hidden py-14 px-5">
            {
                menu_list.map((item,index)=>(
                    <div key={index} onClick={()=>setCategory(prev=>prev===item.menu_name ? 'All':item.menu_name)}>
                        <img src={item.menu_image} alt={item.menu_name} 
                        className={`w-28 border-white rounded-full p-1 cursor-pointer transition duration-75 
                            min-w-20  ${category===item.menu_name ? 'active':''}`} />
                        <p className="flex justify-center items-center py-3 font-medium text-amber-600
                        cursor-pointer">{item.menu_name}</p>
                    </div>
                ))
            }
          </div>
          <hr className="border mt-16 max-w-3/4 mx-auto border-gray-400 "></hr>
        </div>
    )
}
export default Menu;