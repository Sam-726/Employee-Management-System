import express from 'express'
import { PORT } from './config/env.js';
import authRouter from './routes/auth.routes.js'
import userRouter from './routes/user.route.js'
import employeeRouter from './routes/employee.route.js'
import connectToDatabase from './database/mongodb.js';
import errorMiddleware from './middlewares/error.middleware.js';
import cookieParser from 'cookie-parser';
import arcjetMiddleware from './middlewares/arcjet.middleware.js';
import cors from "cors"
import fileUpload from 'express-fileupload';

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true,
}));
app.use(fileUpload({

}))
// app.use(arcjetMiddleware);

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/employees", employeeRouter)
app.use("/api/v1/users", userRouter)

app.use(errorMiddleware);

app.get('/', (req, res) => {
  res.send("Welcome Sameer")
})
app.listen(PORT, async () => {
  console.log(`Server running on ${PORT}`)
  await connectToDatabase()
})
