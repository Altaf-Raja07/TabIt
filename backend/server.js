import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3000

app.use(cors());
app.use(express.json());

app.get('/', (req,res) => {
    res.send('TabIt Api is running smoothly');
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
