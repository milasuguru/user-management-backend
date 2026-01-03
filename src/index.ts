import express from 'express';
import cors from 'cors';
// @ts-ignore
import userRouter from './routes/userRoutes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', userRouter);

app.listen(3000, '0.0.0.0', () => {
    console.log("🚀 Server is running on http://localhost:3000");
});