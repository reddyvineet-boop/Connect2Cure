import Doctor from "../models/Doctor.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const doctorSignup = async (req, res) => {
    try {
        const { name, qualification, achievements, location, age, email, password } = req.body;

        const exists = await Doctor.findOne({ email });
        if (exists) return res.status(400).json({ message: "Doctor already exists" });

        const hashedPass = await bcrypt.hash(password, 10);

        const doctor = await Doctor.create({
            name,
            qualification,
            achievements,
            location,
            age,
            email,
            password: hashedPass
        });

        res.json({
            message: "Doctor registered successfully",
            doctor
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const doctorLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const doctor = await Doctor.findOne({ email });
        if (!doctor) return res.status(404).json({ message: "Doctor not found" });

        const isMatch = await bcrypt.compare(password, doctor.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid password" });

        const token = jwt.sign(
            { id: doctor._id, role: "doctor" },
            process.env.JWT_SECRET
        );

        res.json({
            message: "Login successful",
            token,
            doctor
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
