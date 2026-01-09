import express from "express"
import  Countries from "../model/countriesSxema.js"
let route = express.Router()



route.get("/countries", async (req, res) => {

    // let { title, color, minPrice, maxPrice } = req.query
    try {
        let products = await Countries.find()
        res.send(products)
    } catch (err) {
        console.log(err.message);
    }
})


route.get("/countries/:id", async (req, res) => {
    try {
        let producs = await Countries.findById(req.params.id)
        res.send(producs)
    } catch (err) {
        console.log(err.message);
    }
})

route.post("/countries", async (req, res) => {
    try {
        let producs = new Countries(req.body)
        await producs.save()
        res.send("Products created!")
    } catch (err) {
        console.log(err.message);
    }
})

route.put("/countries/:id", async (req, res) => {
    try {
        let uProduct = await Countries.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        
        res.send({ message: "Product updated", uProduct })
    } catch (err) {
        console.log(err.message);
    }
})

route.delete("/countries/:id", async (req, res) => {
    try {
        let dProduct = await Countries.findByIdAndDelete(
            req.params.id
        )
        res.send({ message: "Products deleted", dProduct })
    } catch (err) {
        console.log(err.message);
    }
})

export default route