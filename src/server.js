import dotenv from "dotenv"
import express from "express"



dotenv.config({
    path: "./.env"
})
import { connectDB } from "./db/config.js";

const app = express()
const PORT = process.env.PORT || 8080

app.use(express.json());

import authRouter from "./routes/user.routes.js"
app.use("/api/v1/auth", authRouter)

import employeeRoutes from "./routes/employee.routes.js";
app.use("/api/v1/auth/employee", employeeRoutes)

app.get("/", (req, res) => {
    res.send("Hello from server...")
})

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on PORT: ${PORT}`)
        })
    })