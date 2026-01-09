import express from "express"
import Users from "../model/usersSxema.js"
let route = express.Router()

route.get("/users", async (req, res) => {

    let { title, img, categry, page, limit } = req.query

    let skip = (page - 1) * limit
    let filter = {}


    if (title) {
        filter.title = title
    }

    if (categry) {
        filter.categry = categry
    }


    if (img) {
        filter.img = img
    }

    try {
        let products = await Users.find(filter).skip(skip).populate("categry")
        res.send(products)
    } catch (err) {
        console.log(err.message);
    }
})


route.get("/users/:id", async (req, res) => {
    try {
        let producs = await Users.findById(req.params.id)
        res.send(producs)
    } catch (err) {
        console.log(err.message);
    }
})

route.post("/Users", async (req, res) => {
    try {
        let producs = new Users(req.body)
        await producs.save()
        res.send("Products created!")
    } catch (err) {
        console.log(err.message);
    }
})

route.put("/users/:id", async (req, res) => {
    try {
        let uProduct = await Users.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        res.send({ message: "Product updated", uProduct })
    } catch (err) {
        console.log(err.message);
    }
})

route.delete("/users/:id", async (req, res) => {
    try {
        let dProduct = await Users.findByIdAndDelete(
            req.params.id
        )
        res.send({ message: "Products deleted", dProduct })
    } catch (err) {
        console.log(err.message);
    }
})

export default route