import express from "express"
import mongoose from "mongoose"
import productRouter from "./router/products.js"
import countriesRoute from "./router/countries.js"
import usersRouter from "./router/users.js"
import categoriesRouter from "./router/categories.js"
import cors from "cors";
import dotenv from "dotenv"

app.use(cors());   
let app = express()
dotenv.config()
app.use(express.json())

let url =  process.env.MONGO_UPL

mongoose.connect(url).then(() => {
    console.log("MongoDB connected");
}).catch((err) => {
    console.log(err.message);
})


app.use(countriesRoute)
app.use(productRouter)
app.use(usersRouter)
app.use(categoriesRouter)



// Users
app.listen(process.env.PORT, () => {
    console.log("ok");
})