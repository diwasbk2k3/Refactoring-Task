import express from 'express';
import userRouter from './routes/userRoutes';

const app = express();

app.use(express.json());
app.use("/api/user", userRouter)

const PORT = 4200;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
