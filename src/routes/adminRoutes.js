import express from "express"
import { adminSignup, adminLogin } from "../controllers/AdminController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/signup", adminSignup);
router.post("/login", adminLogin)

// Protected Admin Dashboard Route
router.get("/dashboard", authMiddleware(['admin']), (req, res) => {
    res.json({
        message: "Welcome to Admin Dashboard",
        admin: req.user
    })
})

export default router;