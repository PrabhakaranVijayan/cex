import { NextFunction,Request,Response,Router } from "express";
import jwt from 'jsonwebtoken'

import prisma from "../db/dblib.js";
const router= Router()

 




const routecheck=async(req:Request,res:Response,next:NextFunction)=>{
    const secret= process.env.JWT_SECRET
    const token= req.headers.authorization;
    try{
        if(token){
        if(!secret){
            return res.json({"value":"key details is missing"})
        }
        const decoded= jwt.verify(token,secret) as {
            username:string 
        }
        if(!decoded){
            res.send("invalid token")
        }
        const user= await prisma.users.findUnique({
            where:{
                username:decoded.username
            }
        })
        if(!user){
            res.send("invalid credentials")
        }
        console.log(user)
        next()
    
    }

    }
    catch(error){
        console.log(error)
        return res.send("pls chck in middleware function")

    }
    
    
    
}
export default routecheck
router.use(routecheck)
