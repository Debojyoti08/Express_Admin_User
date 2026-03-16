import prisma from "../config/PrismaClient.js";
import bcrypt from "bcrypt"
import { generateToken } from "../utils/jwt.js";

export const adminSignup = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await prisma.admin.create({
            data: {
                email,
                password: hashedPassword
            }
        })

        res.status(201).json({
            message: "Admin added",
            admin
        })

    } catch (error) {
        console.error("adminSignup error:", error);
        res.status(500).json({
            message: "Some error occurred while creating admin",
            error: error.message
        })
    }
}

export const adminLogin = async (req, res) => {

    try {

        const { email, password } = req.body;

        const admin = await prisma.admin.findUnique({
            where: { email: email }
        })

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            })
        }

        const valid = await bcrypt.compare(password, admin.password)

        if (!valid) {
            return res.status(401).json({
                message: "Invalid password"
            })
        }

        const token = generateToken({
            id: admin.id,
            role: "admin"
        })

        res.json({
            message: "Admin Login Success",
            token
        })

    } catch (error) {
        res.status(500).json({
            message: "Some error occurred at admin login"
        })
    }
}