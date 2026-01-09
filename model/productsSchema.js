import mongoose from "mongoose";

let ProductsSchema = mongoose.Schema({
    img: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    color: {
        type: String,
        required: true,
    },
    desc: String

})

let Product = mongoose.model("Products", ProductsSchema)
export default Product