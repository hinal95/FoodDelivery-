import './Sidebar.css'
import { IoIosAddCircleOutline } from "react-icons/io";
import { TbFileUpload } from "react-icons/tb";
import { NavLink } from 'react-router-dom';

const Sidebar = () =>{
    return(
        <div className='sidebar'>
            <div className='sidebar-options'>
                <NavLink to='/add' className='sidebar-option'>
                  <IoIosAddCircleOutline />
                  <p>Add items</p>
                   </NavLink>
                  <NavLink to='/list' className='sidebar-option'> 
                  <TbFileUpload />
                  <p>List items</p>
                  </NavLink>
                  <NavLink to='/orders' className='sidebar-option'>
                  <TbFileUpload />
                  <p>Orders</p>

                </NavLink>
            </div>

        </div>
    )
}
export default Sidebar