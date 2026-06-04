import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import 'dotenv/config'
dotenv.config()
import connectdb from './db/dbconnect.js'
import auth from './routes/auth.js'
import home from './services/home.js'
import bal from './routes/balance.js'
import routecheck from './middleware/middleware.js'
import order from './orders/order.js'

const PORT=process.env.PORT

const app= express();
app.use(express.json())

// const startdb=async()=>
//     {
//         await connectdb();
//         app.listen(PORT,()=>console.log("server connected at",{PORT}))


//     }





// startdb();
app.get('/',(req,res)=>{
    res.send("helo")
})

app.use('/',auth)
app.use('/user',routecheck,home,bal,order)

app.listen(PORT,()=>console.log("server connected at",{PORT}))





