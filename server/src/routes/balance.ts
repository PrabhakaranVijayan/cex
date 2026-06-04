import e, { Router } from "express";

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
            id:userid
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


router.post('/bal/dep/:id',async(req,res)=>{
    const useracc= req.params.id
    const {amount}= req.body
    try{
        
        const userbal= await prisma.accounts.findUnique({
            where:{
                user_id:useracc
            }
        })
        if(!userbal){
            return res.send("user doesn't exist")
        }
        if(!amount ||isNaN(Number(amount))||Number(amount)<=0){
            return res.json({"error":"invalid amount"})
        }
        
        const updated= await prisma.accounts.update({
            where:{
                user_id:useracc
            },
            data:{balance:{increment:amount}}
        })
        return res.send(`your current balance is ${updated.balance}`)
        


    }
    catch(error){
        console.log(error)
        return res.send("check update balance api")

    }
})

//-withdraw balance

router.post('/bal/wd/:id',async(req,res)=>{
    const useracc= req.params.id
    const {withdraw}= req.body
    try{
        
        const getmoney= await prisma.accounts.findUnique({
            where:{
                user_id:useracc
            }
        })
        if(!getmoney){
            return res.send("u dont have account to withdraw")
        }
        if(!withdraw ||isNaN(Number(withdraw)) || Number(withdraw)<0){
            return res.json({"error":"invalid amount"})
        }
        let balance= getmoney.balance
        if(Number(withdraw)>Number(balance)){
            return res.send("you don't have sufficient funds")
        }
        
        const updated= await prisma.accounts.update({
            where:{
                user_id:useracc
            },
            data:{balance:{decrement:withdraw}}
        })
        return res.send(`your balance is ${updated.balance}`)



    }
    catch(error){
    console.log(error)
    return res.send("check withdraw api")

    }
})


//------locked balance

router.post('/bal/lk/:id',async(req,res)=>{
    const userid= req.params.id
    const {locked}= req.body
    try{
        const getacc= await prisma.accounts.findUnique({
            where:{
                user_id:userid
            }
        })
        if(!getacc){
            return res.send("invalid account")
        }
        if(locked>getacc.balance){
            return res.send("dont have sufficient funds to lock")

        }
        await prisma.accounts.update({
            where:{
                user_id:userid
            },data:{balance:{decrement:locked},locked_balance:{increment:locked}}
        })

        return res.send(`your bal is ${getacc.balance} and locked amount is ${getacc.locked_balance}`)

    }
    catch(error){
        console.log(error)
        return res.send("invalid details")

    }

})

export default router

