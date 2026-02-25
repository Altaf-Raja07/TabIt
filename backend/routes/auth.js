import express from 'express';
import { registerUser } from '../controllers/authController.js';

const router = express.Router()

// Register User
router.post('/register', registerUser);

// Login User
router.post('/login', (req,res) => {
    res.send('Login Route is working')
})

export default router;