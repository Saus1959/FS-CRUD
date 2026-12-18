import { Router } from "express";
import { loginService, registerService } from "../services/auth.js";

const router = Router();

router.post("/register", registerService);

router.post("/login", loginService);

export default router;
