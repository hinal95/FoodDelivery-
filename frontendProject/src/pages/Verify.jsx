import { useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { StoreContext } from "../StoreContext/StoreContext";
import axios from "axios";
import { useEffect } from "react";

const Verify =()=>{

    const [searchParam,setSearchParam]  = useSearchParams();
    const success = searchParam.get("success");
    const orderId = searchParam.get("orderId");
    const {url} = useContext(StoreContext);
    const navigate = useNavigate();


    const verifyPayment = async()=>{
        const response = await axios.post(url+ "/api/order/verify", {success,orderId})
        if(response.data.success){
           navigate('/myorders')
        }
        else{
            navigate('/')
        }
    }
     
    useEffect(()=>{
        verifyPayment();
       
    },[])
    
    
    return(
        <div className="mt-32 py-20 flex justify-center items-center">
            
          <div className="h-20 w-20 rounded-full  border-8 border-t-orange-500 text-gray-400 animate-spin"></div>
        </div>
    )
}
export default Verify;