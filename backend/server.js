const express = require("express")
const  mongoose  = require("mongoose")
require("dotenv").config()
const cors =require("cors")
const router = require("./router/productRoute")

const app = express()
app.use(express.json())
app.use(cors());
app.use(router)
app.use("/allImage", express.static("images"));

const PORT = process.env.Port || 7000
mongoose.connect(process.env.db_url).then(()=> console.log("success connect database"))

app.listen(PORT, ()=> console.log("server is running 7000 $ {PORT}"))

