import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

router.get("/profile", protect, (req, res) => {
  res.json({ message: "This is a protected route", user: req.user });
});

export default router;
