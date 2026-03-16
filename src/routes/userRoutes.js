import express from "express"
import { sendOtp, verifyOTP } from "../controllers/userAuthController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router();

router.post('/send-otp', sendOtp)
router.post('/verify-otp', verifyOTP)

// Protected Dashboard Route
router.get('/dashboard', authMiddleware(['user']), (req, res) => {
    res.json({
        message: "Welcome to User Dashboard",
        user: req.user
    })
})

export default router;