import express from 'express';
const router = express.Router();

import { registerUser, getAllUsers, getUser } from '../controllers/userController.js';

router.post('/register', registerUser);
router.get('/getAllUsers', getAllUsers);
router.get('/aboutMe',getUser);


export default router;