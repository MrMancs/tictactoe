const express = require("express")
const app = express()
const cors = require("cors")
const port = 3333

app.use(express.json())
app.use(cors())



app.post("/api/result", (req, res) => {

})

app.get("/api/results", (req, res) => {
    res.sendStatus(200)
})

app.listen(port, ()=> {
    console.log("Szerver mükszik itt: ", port)
})