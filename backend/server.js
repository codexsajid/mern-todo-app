require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');



const connectDB = require('./db/db');
const todoRoutes = require('./routes/todo.routes');
const userRoutes = require('./routes/user.routes');

const app = express()
// const allowCors = ["http://192.168.0.105:3000","http://localhost:3000"]
app.use(cors(
    {
        origin: "http://localhost:3000",
        credentials: true
    }
))
app.use(express.json());
app.use(cookieParser());

app.use('/api',todoRoutes)
app.use('/api',userRoutes)

const PORT = 5000;
app.listen(PORT,()=>{
    connectDB()
    console.log(`Server is running on port http://localhost:${PORT}`);
})