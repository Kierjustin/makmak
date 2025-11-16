import express from 'express';
import { getUsers } from '../controllers/userControllers.js';

const router = express.Router();
// route han pag kuha han tanan n users
router.get("/users", getUsers);

export default router;

