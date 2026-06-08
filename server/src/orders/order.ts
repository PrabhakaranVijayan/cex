import Router from 'express'
import prisma from '../db/dblib.js';
import {symbol, z} from 'zod'
import { ulid } from 'ulid';
import trades, { matchingengine } from '../engine/matchingengine.js';
const router= Router();

let userss="tom"
let orderschema= z.object({
    symbol:z.string(),
    side:z.enum(["BUY","SELL"]),
    order_type:z.enum(["MARKET","LIMIT"]),
    price:z.number(),
    quantity:z.number(),
    

})







//--------get market----

router.post('/orders/',async(req,res)=>{
      const orderreq= orderschema.safeParse(req.body)
      
    try{
        if(!orderreq.success){
            console.log(orderreq)
            return res.json({"msg":"enter all the details to proceed a trade"})
        }
        const orderinput= await prisma.orders.create({
           data: {
            id:ulid(),
            userid:req.user_id,
            stocksymbol:orderreq.data.symbol,
            side:orderreq.data.side,
            order_type:orderreq.data.order_type,
            price:orderreq.data.price,
            quantity:orderreq.data.quantity
           }
                
                
                
           
        })
        if(!orderinput){
            return res.send("please send the correct order details")

        }
        
    
        matchingengine.addorder({
            userid:orderinput.userid,
            symbol:orderinput.stocksymbol,
            side:orderinput.side,
            order_type:orderinput.order_type,
            price:Number(orderinput.price),
            quantity:orderinput.quantity,
            filled_qty:orderinput.filled_qty,
            createdat: orderinput.created_at
        })
        console.log("x")
        console.log(trades)
        console.log("xxxxxxxxxxxx")
        
 
        return res.send("order added in ledger")




    }
    catch(error){
        console.log(error)
        return res.send("error in your order ")

    }
})

export default router