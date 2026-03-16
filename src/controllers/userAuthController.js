import prisma from "../config/PrismaClient.js";
import { generateOTP } from "../services/otpService.js";
import { sendOTP } from "../services/smsService.js";
import { generateToken } from "../utils/jwt.js";
import { json } from "express";

export const sendOtp = async (req, res) => {

    try {
        const { mobile } = req.body;

        const otp = generateOTP()

        await prisma.oTP.create({
            data: {
                mobile,
                otp,
                expiresAt: new Date(Date.now() + 5 * 60 * 1000)
            }
        })

        await sendOTP(mobile, otp);

        res.json({
            message: "OTP sent (Check console)"
        })

    } catch (error) {
        res.status(500).json({
            message: "Some error occued while sending OTP"
        })
    }

}

export const verifyOTP = async (req, res) => {

    try {

        const { mobile, otp } = req.body

        const record = await prisma.oTP.findFirst({
            where: {
                mobile,
                otp
            }
        })

        if (!record) {
            return res.status(400).json({
                message: "Invalid OTP"
            })
        }

        let user = await prisma.user.findUnique({
            where: { mobile }
        })

        if (!user) {
            user = await prisma.user.create({
                data: {
                    mobile,
                    isVerified: true
                }
            })
        }

        const token = generateToken({
            id: user.id,
            role: "user"
        })

        res.json({
            message: "Login Successful"
        })

    } catch (error) {
        res.status(500),json({
            message: "Some error occured at login"
        })
    }
}