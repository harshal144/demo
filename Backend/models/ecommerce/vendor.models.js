 import mongoose from "mongoose"

 const vendorSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        lowercase:true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    number:{
        type:Number,
        required:true
    }


 },{timestamps:true});

 export const vendor = mongoose.model("vendor",vendorSchema);