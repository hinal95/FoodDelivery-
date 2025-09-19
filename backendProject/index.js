import express from 'express'
import cors from 'cors'
import { connectDb } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRouter.js';
import cartRouter from './routes/cartRouter.js';
import 'dotenv/config';
import orderRouter from './routes/orderRoute.js';


const app = express();


// middleware
app.use(cors()); 

app.use("/images",express.static('uploads'))


//db connection
 connectDb();
 app.use(express.json())

 //api endpoints
 app.use('/api/food',foodRouter);
 app.use('/api/user',userRouter);
 app.use('/api/cart',cartRouter);
 app.use('/api/order', orderRouter)


 app.get('/',(req,res)=>{
    res.send("api working");
    
})
const port  = 4000;
app.listen(port,()=>{
    console.log(`server started on http://localhost:${port}`)
})

//mongodb+srv://hinalnagar95:2335565@cluster0.79pfzff.mongodb.net/?
//mongodb+srv://hinalnagar95:<db_password>@cluster0.79pfzff.mongodb.net/?