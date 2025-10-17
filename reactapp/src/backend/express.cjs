const express = require("express")
const app = express()
const cors = require("cors")
const port = 3333

app.use(express.json())
app.use(cors())

const result = []

app.post("/api/result", (req, res) => {
    result.push(req.body.result)
    res.sendStatus(201)
})

app.get("/api/results", (req, res) => {
    res.status(200).json(result)
})

app.listen(port, ()=> {
    console.log("Szerver mükszik itt: ", port)
})