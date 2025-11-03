import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloundinary from './config/cloudinary.js'
import dotenv from "dotenv";
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRouter.js'
import cartRoute from './routes/cartRoute.js'

dotenv.config();

// app config
const app= express()
const port = process.env.PORT || 4000
connectDB()
connectCloundinary()

//middlewares
app.use(express.json())
app.use(cors())


// api endpoints
app.use('/api/user',userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRoute);

app.get('/', (req,res)=>{
    res.send("API Working")
})

app.listen(port, ()=> console.log('Server started on PORT : ' + port))