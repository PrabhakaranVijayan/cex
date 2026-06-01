import mongoose from "mongoose"
import { string } from "zod"

const customer=new mongoose.Schema({
    name:{type:string,required:true},
    acc_bal:{type:Number,required:true},
    

})