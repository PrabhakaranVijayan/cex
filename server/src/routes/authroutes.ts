// import { Router } from "express";
// import{ z }  from "zod"
// import Users from "../models/User.js"

// const router=Router()

// let user=z.object({
//     number:z.int(),
//     password:z.string().min(6).trim()
// })

// router.post('/signup',async(req,res)=>{
//     const signupreq= user.safeParse(req.body)
//     if(!signupreq.success){
//         res.json({msg:"enter correct details"})
//         console.log(signupreq.data)
//         return;

//     }
//     let num = signupreq.data.number 
//     let pass= signupreq.data.password
    
//     let chckuser=await Users.findOne({mobilenumber:num})
//     if(chckuser){
//         res.send("user already exists")
//         return;
//     }
//    const newuser= new Users({
//     mobilenumber:num,
//     password:pass
//    })
//    await newuser.save()
//    res.send("user created successfully")

// })

// router.post('/login',async(req,res)=>{
//     const loginuser= user.safeParse(req.body)
//     if(!loginuser.success){
//         res.send("please enter correct details")
//         return;
//     }
//     let num= loginuser.data.number
//     let pass= loginuser.data.password

//     let chckuser= await Users.findOne({mobilenumber:num,password:pass})
//     if(chckuser){
//         res.send("logged in successfully")
//     }
//     else{
//         res.send("please enter correct number and password")
//     }
// }) 


// export default router;