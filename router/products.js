import express from "express"
import Product from "../model/productsSchema.js"
let route = express.Router()


route.get("/products", async (req, res) => {

    let { title, color, img, minPrice, maxPrice } = req.query
    let filter = {}


    if (title) {
        filter.title = title
    }

    if(color){
        filter.color = color
    }

    if(img){
        filter.img = img
    }

    if(minPrice || maxPrice){
        filter.price = {};
        if(minPrice) filter.price.$gte = Number(minPrice);
        if(maxPrice) filter.price.$lte = Number(maxPrice);
    }

    try {
        let products = await Product.find(filter)
        res.send(products)
    } catch (err) {
        console.log(err.message);
    }
})



route.get("/products/:id", async (req, res) => {
    try {
        let producs = await Product.findById(req.params.id)
        res.send(producs)
    } catch (err) {
        console.log(err.message);
    }
})

route.post("/products", async (req, res) => {
    try {
        let producs = new Product(req.body)
        await producs.save()
        res.send("Products created!")
    } catch (err) {
        console.log(err.message);
    }
})

route.put("/products/:id", async (req, res) => {
    try {
        let uProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        res.send({ message: "Product updated", uProduct })
    } catch (err) {
        console.log(err.message);
    }
})

route.delete("/products/:id", async (req, res) => {
    try {
        let dProduct = await Product.findByIdAndDelete(
            req.params.id
        )
        res.send({ message: "Products deleted", dProduct })
    } catch (err) {
        console.log(err.message);
    }
})

export default route