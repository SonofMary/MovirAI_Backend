const express = require("express")
const cors = require("cors")
const Router = require("./router/router")
require("dotenv").config()

const app = express()

app.use(express.json())

app.use(cors())




app.use("/movieApp", Router)
const port = 3000

app.get("/", (req, res) => {
    res.send(`Server is running on port ${port} `)
})

app.listen(port, () => {
    console.log( ` server is running on http://localhost:${port}`)
})