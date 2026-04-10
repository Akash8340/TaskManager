import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import router from './routes/taskRoutes.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use("/tasks", router);

app.get('/', (req, res) => {
    res.status(200).send({
        message: 'Welcome to the Task Manager API'
    })
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})