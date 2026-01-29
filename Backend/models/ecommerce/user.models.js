import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },
    number: {
        type: Number,
        required: true,
        min: 10,
        Max: 14
    }


}, { timestamps: true })

export const User = mongoose.model("User", userSchema);