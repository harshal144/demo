import mongoose, { mongo } from "mongoose";
const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    },
    quantity: {
        type: Number,
        required: true
    }
})
const orderSchema = new mongoose.Schema({
    orderPrice: {
        type: Number,
        required: true
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    orderItem: {
        type: [orderItemSchema]
    },
    status: {
        type: String,
        enum: ["Pending", "Success", "Canceled"],
        default: "Pending"
    },
    address: {
        type: String,
        required: true,
    }

}, { timestamps })

export const order = mongoose.model("order", orderSchema)