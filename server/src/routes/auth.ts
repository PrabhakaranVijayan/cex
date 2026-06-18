import { Router } from "express";
import{ string, z} from "zod"
import { ulid } from "ulid";
import bcrypt, { compare } from 'bcrypt'
import jwt  from "jsonwebtoken";
import prisma from "../db/dblib.js";
import getuserbal from "../engine/user_bal.js";

const router= Router()


let users= z.object({
    
    username: z.string().min(3),
    email: z.email(),
    password: z.string().min(6)

})

let logindetails= z.object({
    username:z.string(),
    password:z.string()
})

router.post('/signup',async(req,res)=>{
    
    try{
        const signreq= users.safeParse(req.body)
    
   if(!signreq.success){
    res.json({"msg":"pls enter all the details"})
    return;
   }
   let name= signreq.data.username
   
   let chckuser= await prisma.users.findFirst({
    where:{
        OR:[{username:name},{email:signreq.data.email}],
            
    }
   })
   if(chckuser){
    res.json({"msg":"user already exists"})
    return;
   }
   // password hash
   let saltrounds=10;
  const hashedpassword= await bcrypt.hash(signreq.data.password,saltrounds)
  await prisma.users.create({
    data:{
        id:ulid(),
        username:signreq.data.username,
        email:signreq.data.email,
        password:hashedpassword,
        account:{
            create:{
                id:ulid()
            }
        }
    }
  }
  )
  console.log("user created successfully")
  return res.send("user acc created")


    }
    catch(error){


    console.log(error)
    return res.send("some errors have been found")

    }
})

// login 

router.post('/login',async(req,res)=>{
    try{
         let loginuser= logindetails.safeParse(req.body)
    if(!loginuser.success){
        res.send("please enter correct details")
        return;
    }
    let loginname= loginuser.data.username
    let loginpass=loginuser.data.password
    
    const user= await prisma.users.findUnique({
        where:{
            username:loginname
        },
    })
    if(!user){
        return res.send("user not found")
    }
    console.log(user)
    const comparepass= await bcrypt.compare(loginpass,user.password)
    if(!comparepass){
        return res.send("please enter correct password")
    }
    const secret=process.env.JWT_SECRET
    if(!secret){
        return res.send("secret missing")
    }
    const token = jwt.sign({userid:user.id},secret,{expiresIn:'1h'})
    console.log(token)
    res.cookie('jwt',token,{httpOnly:true})
    // const useraccdetails= await prisma.accounts.findUnique({
    //     where:{
    //         id:req.user_id
    //     }
    // })
    // getuserbal({
    //     account_bal:Number(useraccdetails!.balance),
    //     locked:Number(useraccdetails!.locked_balance)
    // })
    
    return res.send("logged in successfully")
    }
    catch(error) {
        console.log(error);
        return res.send("enter correct details")

    }

})

router.get('/logout',(req,res)=>{
    try{
        res.clearCookie('jwt',{httpOnly:true})
        res.send("cookie cleared and logged out")
    }
    catch(error){
        res.status(400).send("internal error")
    }

})

export default router;


