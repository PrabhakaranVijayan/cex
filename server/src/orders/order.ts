import Router from 'express'
import prisma from '../db/dblib.js';
import {symbol, z} from 'zod'
import { ulid } from 'ulid';
import  { matchingengine } from '../engine/matchingengine.js';
import getuserbal from '../engine/user_bal.js';


const router= Router();


let orderschema= z.object({
    symbol:z.string(),
    side:z.enum(["BUY","SELL"]),
    order_type:z.enum(["MARKET","LIMIT"]),
    price:z.number(),
    quantity:z.number(),
    

})

// let useracc= getuserbal()






//--------get market----

router.post('/orders/',async(req,res)=>{
      const orderreq= orderschema.safeParse(req.body)
      let orderprice= orderreq.data!.price*orderreq.data!.quantity
    try{
        if(!orderreq.success){
            console.log(orderreq)
            return res.json({"msg":"enter all the details to proceed a trade"})
        }
        
             matchingengine.addorder({
            userid:req.user_id,
            symbol:orderreq.data.symbol,
            side:orderreq.data.side,
            order_type:orderreq.data.order_type,
            price:Number(orderreq.data.price),
            quantity:Number(orderreq.data.quantity),
            filled_qty:0,
            createdat: new Date()
        })
        await prisma.orders.create({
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

        
  
        console.log("x")
        console.log(matchingengine.results)
        
 
        return res.send("order added in ledger")




    }
    catch(error){
        console.log(error)
        return res.send("error in your order ")

    }
})


router.get('/orders',async(req,res)=>{

    try{
        const getorders= await prisma.orders.findMany()
        return res.send(getorders)

    }
    catch(error){
        console.log(error)

    }
})

export default router