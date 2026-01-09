

import mongoose from "mongoose";

let countriesSxema = mongoose.Schema({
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
    desc: String

})

let Countries = mongoose.model("Countries", countriesSxema)
export default Countries