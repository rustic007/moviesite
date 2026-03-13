import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { router } from "./api/reviews.route.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/reviews", router)
app.use((req, res) =>
    res.status(404).json({error: "Not found"}))

export default app