import  dotenv from 'dotenv';
import express from 'express';
import connectDB from './config/connectDB.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRouter from './routes/authRoute.js';
import userRouter from './routes/userRoute.js';


dotenv.config();





const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
	origin: process.env.FRONTEND_URL || 'http://localhost:5173',
	 credentials: true
}))

app.use(express.json());
app.use(cookieParser());

app.use("/api/user",authRouter);
app.use("/api/user",userRouter);

app.get ('/', (req, res) => {
	res.send('Server is running');
})

connectDB()
	.then(() => {
		app.listen(port, () => {
			console.log(`Server listening on port ${port}`);
		});
	})
	.catch((error) => {
		console.error("Server startup aborted:", error.message);
		process.exit(1);
	});

