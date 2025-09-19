import userModel from "../models/userModel.js";


const addTocart =async(req,res)=>{
   
try{
const {userId,ItemId} = req.body;
 const userData = await userModel.findById(userId);
 let cartData = await userData.cartData
 if(!cartData[ItemId]){
    cartData[ItemId] = 1;
 }
 else{
    cartData[ItemId] += 1;
 }
 await userModel.findByIdAndUpdate(userId,{cartData})
 return res.json({success:true,message:'Added to cart'})
 }
 catch(error){
  console.log(error);
  return res.json({success:false,message:'error'})
 }
}

const removeFromcart= async(req,res)=>{
try{
 const {userId,ItemId} = req.body;
 const userData = await userModel.findById(userId);
 const cartData = await userData.cartData;
 if(cartData[ItemId]>0){
    cartData[ItemId] -= 1;
 }
  await userModel.findByIdAndUpdate(userId,{cartData});
  return res.json({success:true,message:'Removed item from cart'})
}
catch(error){
    console.log(error);
    return res.json({success:false,message:'error'})

}
}

const getTocart = async(req,res)=>{
   
try{
   const {userId} = req.body;
   const userData = await userModel.findById(userId);
   const cartData = await userData.cartData;
 
  return res.json({success:true,cartData})
}
catch(error){
  console.log(error);
  return res.json({success:false,message:'error'})
}
}

export {addTocart,removeFromcart,getTocart}