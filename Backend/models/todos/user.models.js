import mongoose from "mongoose";

const userModal = new mongoose.schema({
    userName:{
        type: String,
        require: true,
        lowercase: true,
    },
    password:{
        type: String,
        require:true,
        minLength:[6,'minimum length of password must be 6'],
        maxLength:[20,'password can not be more than 20']
    },
    number:{
        type:Number,
        min:10,
        max:100,
    }
},{timestamps:true})

export const user = mongoose.model("User",userModal);
