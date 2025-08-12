import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()
import noteRoutes from "./routes/noteRoutes.js"
import { connectDB } from "./config/db.js"
import rateLimiter from "./middleware/rateLimiter.js"

console.log(process.env.MONGO_URI)

const app = express()
const PORT = process.env.PORT || 5001



app.use(
    cors({
        origin: "http://localhost:5173",
    })
)
app.use(express.json())//allows to parse json bodies like req.body

app.use(rateLimiter)

//app.use((req,res,next)=>{
    // console.log(`Req method is ${req.method} & Req URL is ${req.url}`)
    // next()
// })

app.use("/api/notes", noteRoutes)

connectDB().then(() => { 
    app.listen(PORT, () => {
        console.log("Server listening on port:", PORT)
    })
})