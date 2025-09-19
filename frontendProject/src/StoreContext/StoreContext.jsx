import { createContext, useEffect, useState } from "react";
import axios from 'axios'



export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {
  const [CartItem, setCartItem] = useState({})
  //backend url
  const url = "http://localhost:4000";

  const [foodlist, setFoodlist] = useState([])
  const [token, setToken] = useState('');


  // add items
  const addToCart = async (ItemId) => {

    if (!CartItem[ItemId]) {
      setCartItem((prev) => ({ ...prev, [ItemId]: 1 }))
    } else {
      setCartItem((prev) => ({ ...prev, [ItemId]: prev[ItemId] + 1 }))
    }
    if (token) {
      await axios.post(url + '/api/cart/add', { ItemId }, { headers: { token } })
    }
  }
  // remove items
  const removeFromCart = async (ItemId) => {
    setCartItem((prev) => ({ ...prev, [ItemId]: prev[ItemId] - 1 }))
    if (token) {
      await axios.post(url + '/api/cart/remove', { ItemId }, { headers: { token } })
    }
  }

  //for calculate total amount 
  const totalCartAmount = () => {
    let TotalAmount = 0
    for (const item in CartItem) {
      if (CartItem[item] > 0) {
        const itemInfo = foodlist.find((product) => product._id === item);
        TotalAmount += itemInfo.price * CartItem[item]

      }
    }
    return TotalAmount;
  }

  const fetchFood = async () => {

    const response = await axios.get(url + "/api/food/list");
    const foods = response.data.data;
    setFoodlist(foods)

  }

  const loadCartData = async (token) => {
    const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } })
    setCartItem(response.data.cartData || {});

  }
  useEffect(() => {
    async function loadData() {
      await fetchFood();
      if (localStorage.getItem('token')) {
        setToken(localStorage.getItem('token'))
        await loadCartData(localStorage.getItem("token"))
      }
    }
    loadData();
  }, [])

  const ContextValue = {

    foodlist,
    setFoodlist,
    CartItem,
    setCartItem,
    addToCart,
    removeFromCart,
    totalCartAmount,
    url,
    token,
    setToken
  }
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  )
}
export default StoreContextProvider;