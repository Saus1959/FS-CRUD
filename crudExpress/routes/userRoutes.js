import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.send("Successful user route!");
});

export default router;
