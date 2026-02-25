import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';

dotenv.config();
const app = express();

connectDB();

const PORT = process.env.PORT || 3000

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes)

app.get('/', (req,res) => {
    res.send('TabIt Api is running smoothly');
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
