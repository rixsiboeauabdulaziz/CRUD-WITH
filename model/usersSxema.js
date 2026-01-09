
import mongoose from "mongoose";

let usersSxema = mongoose.Schema({
    img: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    
    desc: String,
    categry: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Categories",
        required: true
    }


})



let Users = mongoose.model("Users", usersSxema)
export default Users