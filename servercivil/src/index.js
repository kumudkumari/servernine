
import dotenv from "dotenv"

dotenv.config({
  path: './.env'
})
import express from "express"

import bodyParser from "body-parser"

import cors from "cors"
import cookieParser from "cookie-parser"

import mongoose from "mongoose"
//import dotenv from "dotenv"

import connectDB from './db/db.js';

connectDB();

const app = express()

console.log(typeof(express));
console.log(typeof(app));
console.log(typeof(express()));
console.log(typeof(connectDB()));
app.use(cors())
app.use(bodyParser.json())
app.use(express.json())
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cookieParser()) 
//routes import
import router from './routes/user.routes.js';
app.use("/api", router);

//routes import

console.log(typeof(router));
//console.log(router);
app.get('/api/test', (req, res) => {
    res.send('Hello World test!')
  })
  
  console.log(typeof(app.get('/', (req, res) => {
    res.send('Hello World!')
  })));
//routes declaration
const port =4000 ;

console.log("secrete2",process.env.ACCESS_TOKEN_SECRET  )

app.listen(process.env.PORT || port, () => {
        console.log(`⚙️ Server is running at port, ${process.env.PORT}`)});
      
