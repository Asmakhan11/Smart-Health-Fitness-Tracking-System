import express from "express";
import { signup, login } from "../controllers/authController.js"; // login bhi import karo

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login); 

export default router;
