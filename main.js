import express from 'express';
import { bootsrab } from './src/DB/connectionDB.js';
import { port } from './src/config/config.js';
import { globalErrorHandling } from './src/middleware/error.middleware.js';
import { successResponse } from './src/common/response.js';
import { authorController } from './modules/author/index.js';
import { bookController } from './modules/book/index.js';
import { logController } from './modules/log/index.js';

const app = express()
app.use(express.json())
bootsrab(app,port)
app.all("/",(req,res)=>res.status(200).json({message:"welcome to API"}))
app.use("/book",bookController)
app.use("/author",authorController)
app.use("/log",logController)
app.use(globalErrorHandling)