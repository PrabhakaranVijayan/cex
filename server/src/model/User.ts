import mongoose from "mongoose";
import { required } from "zod/mini";

const userschema= new mongoose.Schema({
    mobilenumber:{type:Number,unique: true,required:true},
    password: {type:String,required:true}

})
    



const Users= mongoose.model("users",userschema);

export default Users;