import express from 'express'
import {addTocart,removeFromcart,getTocart} from '../controllers/cartController.js'
import authMiddleware from '../middleware/auth.js';

const cartRouter = express.Router();

cartRouter.post('/add',authMiddleware, addTocart);
cartRouter.post('/remove',authMiddleware, removeFromcart);
cartRouter.post('/get',authMiddleware, getTocart);

export default cartRouter