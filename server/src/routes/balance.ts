import { Router } from "express";

import prisma from "../db/dblib.js";


const router= Router()

//-------get balance

router.get('/bal/:id',async(req,res)=>{
    const userid= req.params.id
    try{
        if(!userid){
        return res.send("userid not exists")
    }
    const checkuser= await prisma.users.findUnique({
        where:{
            id:userid as string
        }
    })
    if(!checkuser){
        return res.send("user not found")
    }
    const updatebal= await prisma.accounts.findUnique({
        where:{
            user_id:userid
        }
    })
    if(!updatebal){
        return res.send("user does not exist")
    }
    return res.json({"your balance is":updatebal.balance})

    }
    catch(error){
        console.log(error)

    }
    

  

})

//- update balance


router.put('/bal/:id',(req,res)=>{
    const userid= req.params
    try{

    }
    catch{

    }
})

export default router
https://github.com/PrabhakaranVijayan/cex.git
