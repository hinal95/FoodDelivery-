import express from 'express'
import authMiddleware from '../middleware/auth.js'
import {orderlist, placeOrder, updateStatus, userOrders, verifyOrder} from '../controllers/orderController.js'

const orderRouter = express.Router();

orderRouter.post('/place', authMiddleware, placeOrder);
orderRouter.post('/verify', verifyOrder);
orderRouter.post('/userOrders',authMiddleware, userOrders);
orderRouter.get('/list', orderlist);
orderRouter.post('/status', updateStatus)

export default orderRouter;
