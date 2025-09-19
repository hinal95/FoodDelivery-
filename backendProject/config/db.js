import mongoose from "mongoose";

 export const connectDb = async()=>{
    await mongoose.connect('mongodb+srv://hinalnagar95:Do3R5oy0mNLES8OJ@cluster0.vfquvyi.mongodb.net/food-delivey').then(()=>console.log('database is connected'))
}
//Do3R5oy0mNLES8OJ
//mongodb+srv://hinalnagar95:Do3R5oy0mNLES8OJ@cluster0.vfquvyi.mongodb.net/?